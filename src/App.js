import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Menu from "./menu";
import FoodDetails from "./FoodDetails";
import Order from "./Order";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">
        <div className="logo"> FoodCour<span class="lastletter">t</span></div>
      
       <Link   to="/" className="btn btn-outline-success">Home</Link>
        <Link to="/menu"className="btn btn-outline-success">Menu</Link>
        <Link to="/food"className="btn btn-outline-success">Food Details</Link>
        <Link to="/order"className="btn btn-outline-success">Order</Link>
        <Link to="/contact"className="btn btn-outline-success">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/food" element={<FoodDetails />} />
        <Route path="/order" element={<Order />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;