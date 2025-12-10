// Script to drop the id_1 index from the products collection
// Run this once to fix the duplicate key error
// Usage: node scripts/drop-id-index.js

import mongoose from 'mongoose';
import { DB_URI } from '../config/env.js';

const dropIndex = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log('Connected to database');

        const db = mongoose.connection.db;
        const collection = db.collection('products');

        // Check if index exists
        const indexes = await collection.indexes();
        console.log('Current indexes:', indexes.map(idx => idx.name));

        // Drop the id_1 index if it exists
        try {
            await collection.dropIndex('id_1');
            console.log('Successfully dropped id_1 index');
        } catch (error) {
            if (error.codeName === 'IndexNotFound') {
                console.log('Index id_1 does not exist (already removed)');
            } else {
                throw error;
            }
        }

        // Show updated indexes
        const updatedIndexes = await collection.indexes();
        console.log('Updated indexes:', updatedIndexes.map(idx => idx.name));

        await mongoose.connection.close();
        console.log('Connection closed');
        process.exit(0);
    } catch (error) {
        console.error('Error dropping index:', error);
        process.exit(1);
    }
};

dropIndex();

