import React from "react";
import { Link } from "react-router-dom";
import backgroundImage from "../../assets/images/10001.jpg";
import Appointment from "../components/Appointment/Appointment";

const Contact = () => {
  return (
    <>
      <section
        className="page-title"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="auto-container">
          <h2>Contact</h2>
          <ul className="page-breadcrumb">
            <li>
              <Link to="/">home</Link>
            </li>
            <li>Contact</li>
          </ul>
        </div>
        <h1 data-parallax='{"x": 200}'>Car Repairing</h1>
      </section>
      <section className="contact-section">
        <div className="auto-container">
          <div className="row clearfix">
            {/* Map Column */}
            <div className="map-column col-lg-7">
              <div className="inner-column">
                <div className="contact-map" style={{ height: "470px" }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3108.341771535157!2d-77.13066478910412!3d38.824632971621696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b3b82de9e01b%3A0xa13d9284bc915677!2s5412%20A%20Bradford%20Ct%2C%20Alexandria%2C%20VA%2022311!5e0!3m2!1sen!2sus!4v1795829287895!5m2!1sen!2sus"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                  ></iframe>
                </div>
              </div>
            </div>
            {/* Info Column */}
            <div className="info-column col-lg-5">
              <div className="inner-column">
                <h4>Our Address</h4>
                <div className="text">
                  Completely synergize resource taxing relationships via premier
                  niche markets. Professionally cultivate one-to-one customer
                  service.
                </div>
                <ul>
                  <li>
                    <i className="flaticon-pin" />
                    <span>Address:</span> Alexandria,virginia, United States of
                    America
                  </li>
                  <li>
                    <i className="flaticon-email" />
                    <span>Email:</span> ttddww1977@yahoo.com
                  </li>
                  <li>
                    <i className="flaticon-phone" />
                    <span>Phone:</span> +17033989915
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Contact Section */}
      <Appointment />
    </>
  );
};

export default Contact;
