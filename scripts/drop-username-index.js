
import mongoose from "mongoose";
import { DB_URI } from "../config/env.js";

const dropIndex = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log("Connected to database");

        const db = mongoose.connection.db;
        const collection = db.collection("users");

        // Show existing indexes
        const indexes = await collection.indexes();
        console.log("Current indexes:", indexes.map(i => i.name));

        try {
            await collection.dropIndex("username_1");
            console.log("Successfully dropped username_1 index");
        } catch (err) {
            if (err.codeName === "IndexNotFound") {
                console.log("Index username_1 does not exist already");
            } else {
                throw err;
            }
        }

        const updatedIndexes = await collection.indexes();
        console.log("Updated indexes:", updatedIndexes.map(i => i.name));

        await mongoose.disconnect();
        console.log("Disconnected");
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
};

dropIndex();
