import "./second.css";
import React from "react";

const Second = () => {
  return (
    <div className="s" id="manifesto">
      <div className="oval" aria-hidden="true">
        <lottie-player
          autoplay
          loop
          mode="normal"
          src="https://assets2.lottiefiles.com/packages/lf20_avndu8kw.json"
        />
      </div>
      <div className="s-inner">
        <div className="s-copy">
          <p className="about">
            Echooh Advertising is a full-service outdoor agency. We help brands{" "}
            <br />
            connect with people in the real world—where they live, work, and
            travel— <br />
            through high-impact, strategically placed campaigns.
          </p>
          <p className="about-2">
            From billboards and transit to residential societies and on-ground{" "}
            <br />
            activations, we cover planning, creative, execution, and measurement.{" "}
            <br />
            Our data-driven approach targets the right audiences for visibility,
            recall, <br />
            and engagement.
            <br />
            <br />
            OOH and BTL, end to end: idea to execution—built to lift footfall,{" "}
            <br />
            brand recall, and conversions.
          </p>
        </div>
        <h2 className="mani">
          What
          <br />
          we
          <br />
          do
        </h2>
      </div>
    </div>
  );
};

export default Second;
