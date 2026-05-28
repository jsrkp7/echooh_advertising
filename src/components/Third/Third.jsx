import "./third.css";
import C from "../img/volvo.jpg";
import D from "../img/cup.jpg";
import E from "../img/drink.jpg";
import F from "../img/man.jpg";
import React from "react";

const Third = () => {
  return (
    <div className="t" id="cases">
      <div className="rec">
        Recent <br /> Cases
      </div>
      <div className="rec-1">
        <h1 className="title-1">Metro domination</h1>
        <p className="des-1">
          Transit media across key corridors for daily visibility
        </p>
        <div className="sub-rec-1">
          <img src={C} alt="" className="picdrop" />
        </div>
      </div>
      <div className="rec-2">
        <h1 className="title-1">Society hyperlocal</h1>
        <p className="des-1">
          Residential touchpoints for neighbourhood-level reach
        </p>
        <div className="sub-rec-1">
          <img src={D} alt="" className="picdrop" />
        </div>
      </div>
      <div className="rec-3">
        <h1 className="title-1">Large-format launch</h1>
        <p className="des-1">
          High-impact billboards timed with product and retail pushes
        </p>
        <div className="sub-rec-1">
          <img src={E} alt="" className="picdrop" />
        </div>
      </div>
      <div className="rec-4">
        <h1 className="title-1">Street activation</h1>
        <p className="des-1">
          On-ground experiences that turn visibility into engagement
        </p>
        <div className="sub-rec-1">
          <img src={F} alt="" className="picdrop" />
        </div>
      </div>
      {/* <div className="oval-2">
        <lottie-player
          autoplay
          loop
          mode="normal"
          src="https://assets2.lottiefiles.com/packages/lf20_avndu8kw.json"
        />
      </div> */}
    </div>
  );
};

export default Third;
