import FoodCard from "./FoodCard";
import "./menu.css";

function Menu() {
  return (
    
    
    <div>

      
      <div className="nonveg-con" >
        <div  className="menu-card">
        
     



      <FoodCard className="food card"
        name="veg-Biryani"
        price="249"
        image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"
      />
      <FoodCard  className="food card"
        name="Pizza"
        price="199"
        image="https://images.unsplash.com/photo-1604382355076-af4b0eb60143"
      />

      <FoodCard  className="food card"
        name="Burger"
        price="99"
        image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
      />

      <FoodCard  className="food card"
        name="dosa"
        price="249"
        image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"

      />
      <FoodCard  className="food card"
        name="lemon-rice"
        price="249"
        image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"

      />
      </div>
      </div>

      <div className= "non-con">
        <div className="non-veg">

     
      

      
      

      <FoodCard
        name=" chiken-Burger"
        price="99"
        image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
      />

      <FoodCard
        name="Chicken Biryani"
        price="249"
        image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"
      />
      <FoodCard
        name="chickenPizza"
        price="199"
        image="https://images.unsplash.com/photo-1604382355076-af4b0eb60143"
      />

      <FoodCard
        name=" chicken-Burger"
        price="99"
        image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
      />

      <FoodCard
        name="mutton Biryani"
        price="249"
        image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"

      />
      </div>
      </div>



    </div>
  );
}

export default Menu;