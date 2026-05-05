import React from "react";
import WikiSearch from "./WikiSearch";

function FoodDetails() {
  return (
    
    <div style={{padding:"20px" ,backgroundColor:" rgb(231, 168, 179);"}}>
      <h1>Food Details</h1>
      <div>
        <WikiSearch />
      </div>

      

      <h2>Pizza</h2>

      <p>
        Delicious cheese pizza with fresh toppings. 
        Made with soft dough, tomato sauce, and mozzarella cheese.
      </p>

      <h3>Price: ₹199</h3>

      <button>Order Now</button>
      <div>
        
      </div>
    </div>
    
  );
}

export default FoodDetails;