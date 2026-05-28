import "./four.css";
import Z from "../img/agency.mp4";
import React from "react";

const Four = () => {
  return (
    <div className="f" id="people">
      <h2 className="about-agency">
        We work with brands at eye level, clarifying goals, mapping audiences, <br />
        and choosing the right outdoor and BTL mix. Strategy and creative sit <br />
        together so campaigns don&apos;t just look bold; they land in the places <br />
        that matter for your category and geography.
        <br />
        <br />
        From societies and transit to large format and activations, we shape <br />
        visibility and engagement as one story—so communication in the real <br />
        world drives recall, visits, and action.
        <br />
        <br />
        ECHOOH ADVERTISING
      </h2>
      <div className="agency">Agency</div>
      <div className="agen">
        <video loop muted autoPlay className="agency-vid" playsInline>
          <source src={Z} type="video/mp4" />
        </video>
      </div>
      <div className="texxt-area" id="jobs">
        <a href="#contact" className="Button-pos">
          See open positions
        </a>
        <p className="about-text">
          Open, collaborative, and hands-on. We bring planners, creatives, and <br />
          on-ground teams together so every rollout is accountable from brief <br />
          to impact—across cities, communities, and commutes.
          <br />
          <br />
          We value diverse perspectives and clear ownership: the best OOH work <br />
          comes from people who care about both the idea and the execution.
        </p>
      </div>
    </div>
  );
};

export default Four;
