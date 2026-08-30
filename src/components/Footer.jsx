import React from "react";

export default function Footer() {
  return (
    <div className="footer">
      <div className="whole-ftr">
        <div className="footer-ctn">
          <h3>Vetri IT Solutions</h3>
          <p>
            Delivering innovative web, mobile,and software solutions for
            modern bussiness worldwide.
          </p>
          <div className="icons">
            <a href="#">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-square-twitter"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
        <div className="footer-ctn">
          <h3>Quick Links</h3>
          <a href="#">About Us</a>
          <a href="#">Our Process</a>
          <a href="#">Portfolio</a>
          <a href="#">Testimonials</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer-ctn">
          <h3>Services</h3>
          <ul>
            <li>Website Development</li>
            <li>Mobile App Development</li>
            <li>Software Solutions</li>
            <li>Cloud &amp; DevOps</li>
            <li>UI/UX Design</li>
          </ul>
        </div>
        <div className="footer-ctn">
          <h3>Legal</h3>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
            <li>Security</li>
          </ul>
        </div>
      </div>
      <div className="rights">
        &copy; 2026 Vetri IT Solutions. All Rights Reserved.
      </div>
    </div>
  );
}