import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Body from './components/Body/Body.jsx';
import ProductDetails from './pages/Product_details/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import OrderDetails from './pages/OrderDetails/OrderDetails.jsx';
import CheckOut from './pages/Checkout.jsx';
import Register from './pages/Register/Register.jsx';
import Login from './pages/Login/Login.jsx';
import Profile from './pages/Profile/Profile.jsx';
import TrackOrder from './pages/TrackOrder/TrackOrder.jsx';
import About from './pages/About/About.jsx';
import Contact from './pages/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import './index.css';
function App() {
  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Body title="Electric appliances" category="electric appliances" />
            <Body title='Kitchen appliances' category="Kitchen"/>
            <Body title="Gadgets and Electronics" category="Gadgets & Electronics" />
          </>
        } />
        <Route path="/products/id/:id" element={<ProductDetails />} />
        <Route path="/cart" element = {<Cart />} />
        <Route path="/orders" element = {<OrderDetails />} />
        <Route path="/order" element = {<CheckOut />} />
        <Route path="/register" element = {<Register />} />
        <Route path="/login" element = {<Login />} />
        <Route path="/users/:id" element = {<Profile />} />
        <Route path = "/order/:id" element = {<TrackOrder />} />
        <Route path="/about" element = {<About />} />
        <Route path="/contact" element = {<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;
