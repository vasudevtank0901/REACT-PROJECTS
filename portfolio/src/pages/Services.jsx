import React from "react";

function Services() {

  return (
    <div className="page">
      <h1>My Services</h1>
      <div className="services">

        <div className="card ">
          <h3>Web Design</h3>
          <p>Modern responsive website design.</p>   
        </div>
        <div className="card">
          <h3>React Development</h3>
          <p>Fast dynamic web apps with React.</p>
        </div>

        <div className="card">
          <h3>UI / UX</h3>
          <p>Clean and user friendly interface design.</p>
        </div>
       
      </div>

    </div>
  );
}

export default Services;