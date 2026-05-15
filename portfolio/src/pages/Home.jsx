import React from "react";

function Home() {
  return (
    <div className="home">

      <div className="home-left">

        <h1>Hi, I'm Jacob Aiden</h1>

        <h2>Frontend Developer</h2>

        <p>
          I build responsive and modern websites using React,
          HTML, CSS and JavaScript.
        </p>

        <div className="buttons">
          <button className="btn">Hire Me</button>
          <button className="btn-outline">Let's Talk</button>
        </div>

      </div>

      <div className="home-right">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
          alt="profile"
        />
      </div>

    </div>
  );
}

export default Home;