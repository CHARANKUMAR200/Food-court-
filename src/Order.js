 import "./order.css";
 function Order() {
  return (
    <div  className=" body" style={{padding:"20px" }}>
      <h1>Order Food</h1>

      <form  className="form">

        <label className="lable" >Name</label><br/>
        <input className="input" type="text" placeholder="Enter your name"/><br/><br/>

        <label>Address</label><br/>
        <input type="text"  className="input" placeholder="Enter your address"/><br/><br/>

        <label>Phone</label><br/>
        <input type="number"  className="input" placeholder="Enter phone number"/><br/><br/>

        <button className="btn btn-outline-success" type="submit">Place Order</button>

      </form>

    </div>
  );
}

export default Order;