import "./home.css";
import A from "../img/bg.mp4";
import React from "react";

const Home = () => {
  const current = new Date();
  const date = `${current.getDate()}/${
    current.getMonth() + 1
  }/${current.getFullYear()}`;
  return (
    <div className="h" id="top">
      <div className="h-main">
        <a href="#top" className="logo" aria-label="Echooh Advertising home">
          <img
            src={`${process.env.PUBLIC_URL}/echooh-logo.png`}
            alt="Echooh Advertising"
            className="header-logo"
          />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#cases" className="Button">
            Cases
          </a>
          <a href="#blog" className="Button">
            Blog
          </a>
          <a href="#people" className="Button">
            People
          </a>
          <a href="#jobs" className="Button">
            Jobs
          </a>
          <a href="#contact" className="Button">
            Contact
          </a>
        </nav>
        <nav className="langu" aria-label="Language">
          <span className="Button Button--lang" aria-current="true">
            EN
          </span>
        </nav>
        <div className="heading">
          360° outdoor &amp; hyperlocal media.
          <br />
          <span className="heading-tagline">
            Societies, transit, billboards &amp; activations—planning, creative,
            and on-ground execution.
          </span>
        </div>
        <div className="view">
          <a href="#manifesto" className="Button-view">
            How we work
          </a>
        </div>
        <div className="date">{date}</div>
        {/* <div className="company">
          <img
            src={`${process.env.PUBLIC_URL}/echooh-logo.png`}
            alt=""
            className="ck"
          />
        </div> */}
        <video loop muted autoPlay className="backdrop" playsInline>
          <source src={A} type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default Home;
