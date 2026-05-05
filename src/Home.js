import FoodCard from "./FoodCard";
import "./Home.css";
function Home() {
  return (
    <div  className=" body"style={{padding:"20px"}}>

      <h1>wecome</h1>
      <p></p>

      <h2 className="h2">Your favorite food without leaving home</h2>
      
      
      <div class="train-food">
        <h1 className="h1">Delicious meals delivered rigth to your train seat....</h1>
        <ul className="ul">
       <li className="li"> <lable className="lable"><span className="span1">TRAIN NUMBER :</span></lable>
        <input className="input" style={{color:"blue",border:"solid pink", backgroundColor:"yellow"}} type="number" id="number" placeholder="ENTER YOUR TRAIN NUMBER"/>
        </li>
        <li><lable className="lable"><span className="span1">FLATFORM NUMBER :</span></lable>
        <input className="input1" style={{color:"blue",border:"solid pink", backgroundColor:"yellow"}} type="number" id="number" placeholder="ENTER YOUR FLATORMNUMBER"/>
        
          
        </li>
        </ul>
        
      </div>
      <div className="busstand">
        <h1 className="h1">From kitchen to your  Bus seat....</h1>
         <ul className="ul">
           <li className="li"> <lable className="lable"><span className="span1">BUS NUMBER :</span></lable>
        <input className="input" style={{color:"blue",border:"solid pink", backgroundColor:"yellow"}} type="number" id="number" placeholder="ENTER YOUR BUS NUMBER"/>
        </li>
        <li><lable className="lable"><span className="span1">NEXT STOP :</span></lable>
        <input className="input" style={{color:"blue",border:"solid pink", backgroundColor:"yellow"}} type="text" id="number" placeholder=" ENTER TOUR NEXTSTOP"/>
        
          
        </li>

         </ul>

      </div>
      <div className="hotel">

      <div  style={{display:"flex", gap:"20px",marginLeft:"50px" ,marginTop:"50px"}}>
        
        

        <FoodCard
          name="Foodcourt"
          price="199"
          image="https://images.unsplash.com/photo-1604382355076-af4b0eb60143"
        />

        <FoodCard
          name="Foodcourt"
          price="199"
          image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
        />

        <FoodCard
          name="Foodcourt"
          price="299"
          image="https://images.unsplash.com/photo-1604908176997-4313f5f0f60c"
        />


      </div>
      </div>

    </div>
  );
}

export default Home;