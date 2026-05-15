import React from "react";

function Contact() {
  return (
    <div className="contact-page">

      <h1>Contact Me</h1>

      <p className="contact-text">
        If you have any project or collaboration idea, feel free to contact me.
      </p>

      <div className="contact-container">

        <div className="contact-box">
          <h3>Email</h3>
          <p>jacobaiden@gmail.com</p>
        </div>
        <div className="contact-box">
          <h3>Location</h3>
          <p>Rajkot, Gujarat, India</p>
        </div>

        <div className="contact-box">
          <h3>LinkedIn</h3>
          <p>linkedin.com/in/jacobaiden</p>
        </div>

      </div>

    </div>
  );
}

export default Contact;