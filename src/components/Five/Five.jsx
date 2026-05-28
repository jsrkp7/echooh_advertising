import "./five.css";

import React from "react";

const Five = () => {
  return (
    <div className="fi">
      <div className="blog-back" id="blog">
        <div className="blog-head">Blog</div>
        <p className="blog-about">
          Notes from the field: OOH trends, society and transit insights, <br />
          and how we plan campaigns at Echooh—from site selection and creative <br />
          adaptation to measurement and what we learn after each wave.
        </p>
        <div className="cards">
          <div className="card-head">
            Hyperlocal OOH: why residential targeting works
          </div>
        </div>
        <div className="cards-2">
          <div className="card-head-2">
            Transit media—frequency, formats, and planning windows
          </div>
        </div>
        <div className="cards-3"></div>
        <div className="cards-4"></div>
        <div className="cards-5"></div>
        <div className="cards-6"></div>
      </div>
      <div className="footer" id="contact">
        <p className="digi">Plan your next outdoor campaign with us</p>
        <h1 className="get-in">Get in touch</h1>
      </div>
      <a
        href="mailto:hello@echooh.com"
        className="credit"
        rel="noopener noreferrer"
      >
        hello@echooh.com
      </a>
    </div>
  );
};

export default Five;
