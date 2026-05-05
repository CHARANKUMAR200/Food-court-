import "./FoodCard.css";

function FoodCard(props) {
  return (
    
    <div className="food-card">
      <img src={props.image} alt={props.name} className="food-img"/>

      <h3>{props.name}</h3>

      <p className="price">₹{props.price}</p>

      <button className="btn">Add to Cart</button>
    </div>
  );
}

export default FoodCard;