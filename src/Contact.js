import "./contact.css";
function Contact() {
  return (
    <div className="contact" style={{padding:"20px"}}>
      <h1>Contact Us</h1>
      <div className="details-con">
      <div className="details">

      <span className="bold"><p>Mainbranch</p></span>
      <p>charankumar T ,ceo of foodcourt</p>
      <p>Email: fooddelivery@gmail.com</p>
      <p>Phone: +91 9876543210</p>
      <p>Address:kuvemounagar,mysore</p>
      </div>
      </div> 
      <div className="details">

      <span className="bold"><p>#sub-branch</p></span>
      <p>Takur ,Manager of foodcourt</p>
      <p>Email: fooddelivery@gmail.com</p>
      <p>Phone: +91 9876543210</p>
      <p>Address:solapur,mp</p>
      
      </div> 
      <div className="details">

      <span className="bold"><p>#sub-branch</p></span>
      <p>Kumar ,Manager of foodcourt</p>
      <p>Email:foodcourt@gmail.com </p>
      <p>Phone: +91 9876543210</p>
      <p>Address:benagluru,Karnataka</p>
      
      </div> 
      <div className="details">

      <span className="bold"><p>#sub-branch</p></span>
      <p>Rakesh,manager of foodcourt</p>
      <p>Email:foodcourt@gmail.com</p>
      <p>Phone: +91 9876543210</p>
      <p>Address: london,England</p>
      
      </div> 
      <div className="message">
      <h3>Send Message</h3>

      <input type="text" placeholder="Your Name"/><br/><br/>
      <input type="email" placeholder="Your Email"/><br/><br/>
      <textarea placeholder="Your Message"></textarea><br/><br/>

      <button className="btn btn-outline-success">Send</button>
      </div>
    </div>
  );
}

export default Contact;