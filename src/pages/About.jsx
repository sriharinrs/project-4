import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="cointainer">
      {/* navbar section */}
      <div className="header">
        <Navbar />

        <div className="abt-sec">
          <h2 className="abt-content">
            About Vetri IT Solutions</h2>
          <p className="abt-para">
            We are a team of passionate technologists dedicated to driving
            <br />
            Innovation and ampowering bussinesses through cutting-edge digital
            <br />
            Solutions
          </p>
        </div>
      </div>

      {/* main content */}
      <div className="main">
        <div>
          <img src="src/assets/main.png" className="main-img" alt="About Vetri IT" />
        </div>

        <div className="main-cnt">
          <h2>
            Your Trusted Technology
            <br />
            Partner
          </h2>
          <p className="main-para-1">
            Founded with a vision to revolutionize the digital
            landscape.Vetri IT solutions has been at the forefront of
            technological innovation. We help startups and enterprises
            accelerate their growth by delivering scalable, secure, and
            user-centric web,and software solutions.
          </p>
          <p className="main-para-2">
            Our commitment to excellence, transparent communication, and
            agile methodologies ensures that every projrct we undertake is
            executed flawlessly, on time, and within budget.
          </p>
          <div className="main-box">
            <h3>
              <i className="fa-regular fa-user"></i>Experienced Team
            </h3>
            <h3>
              <i className="fa-solid fa-gear"></i>Custom Solutions
            </h3>
            <h3>
              <i className="fa-regular fa-clock"></i>On-Time Delivery
            </h3>
            <h3>
              <i className="fa-regular fa-dollar-sign"></i>Affordable Pricing
            </h3>
          </div>
        </div>
      </div>

      {/* known */}
      <div className="known">
        <div className="box">
          <h2>100+</h2>
          <p>Project Completed</p>
        </div>
        <div className="box">
          <h2>120+</h2>
          <p>Happy CLients</p>
        </div>
        <div className="box">
          <h2>10+</h2>
          <p>Years Experience</p>
        </div>
        <div className="box">
          <h2>24/7</h2>
          <p>Technical Support</p>
        </div>
      </div>

      {/* Our goal */}
      <div className="goal-section">
        <div className="goal">
          <div className="goal-1">
            <i className="fa-regular fa-circle-dot"></i>
            <h3>Our Mission</h3>
            <p>
              To empower bussinesses globally by delivering innovative,
              high-quality, and robust technology solutions that solve
              complex challenges, optimize operations, and drive sustainable
              growth in a rapidly envolving digital world.
            </p>
          </div>
          <div className="goal-1">
            <i className="fa-regular fa-circle-dot"></i>
            <h3>Our Vision</h3>
            <p>
              To be the globally recognized leading technology Partner of
              choice, known for our uncompromising commitment to quality,
              transformative digital product, and creating long-term value
              for our clients and communities.
            </p>
          </div>
        </div>

        <div className="goals">
          <div className="goal-cnt">
            <h3>Industries We Transform</h3>
            <p>
              Our scalable digital solutions are tailored to meet the unique
              operational challenges and strict compliance requirements of
              diverse industry verticals.
            </p>
          </div>

          <div className="cardsheet">
            <div className="card">
              <i className="fa-solid fa-heart-pulse"></i>
              <h3>Healthcare</h3>
              <p>
                Secure telemedicine platforms,electronic health records
                (EHR) integration, and patient management systems built for
                compllance.
              </p>
            </div>
            <div className="card">
              <i className="fa-solid fa-chart-pie"></i>
              <h3>Finance &amp; Banking</h3>
              <p>
                Advanced FinTech applications,secure payment gateways,
                blockchain integration, and fraud detection software.
              </p>
            </div>
            <div className="card">
              <i className="fa-solid fa-bag-shopping"></i>
              <h3>Retail &amp; E-Commerce</h3>
              <p>
                Omnichannel retail platforms, dynamic POS systems,and
                intelligent inventory management solutions for modern
                brands.
              </p>
            </div>
            <div className="card">
              <i className="fa-solid fa-industry"></i>
              <h3>Manufacturing</h3>
              <p>
                Industry 4.0 IoT solutions, productions line automation, and
                maintenance dashboards for smart factories.
              </p>
            </div>
            <div className="card">
              <i className="fa-solid fa-graduation-cap"></i>
              <h3>Education</h3>
              <p>
                Interactive E-learning platforms, comprehensive campus
                management system,and virtual classroom technologies.
              </p>
            </div>
            <div className="card">
              <i className="fa-solid fa-truck-field"></i>
              <h3>Logistics &amp; Supply</h3>
              <p>
                Real-time fleet tracking, dynamic route optimization, and
                automated warehouse management software.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* leaders */}
      <div className="leader">
        <div className="text">
          <h2>Meet Our Leadership</h2>
          <p>
            The visionaries and technology experts guiding Vetri IT
            Solutions
            <br />
            towards excellence
          </p>
        </div>
        <div className="mentors">
          <div className="image">
            <img src="src/assets/pic1.jpg" alt="Rajesh Vetri" />
            <h4>Rajesh Vetri</h4>
            <p>Founder &amp; CEO</p>
          </div>
          <div className="image">
            <img src="src/assets/pic2.jpg" alt="Priya Sharma" />
            <h4>Priya Sharma</h4>
            <p>Chief Technology Officer</p>
          </div>
          <div className="image">
            <img src="src/assets/pic3.jpg" alt="Banu" />
            <h4>Banu</h4>
            <p>Chief Operations Officer</p>
          </div>
          <div className="image">
            <img src="src/assets/pic4.jpg" alt="Sarah Jenkins" />
            <h4>Sarah Jenkins</h4>
            <p>Head of Design</p>
          </div>
        </div>
      </div>

      {/* forms */}
      <div className="forms">
        <div className="form">
          <h1>Ready to Transform Your Bussiness ?</h1>
          <p>
            Partner with vetri IT Solutions to build innovative, scalable,
            and secure digital products. Let's discuss your product and
            discover how we can help you achieve your goals today.
          </p>
          <div className="form-btn">
            <button className="btn-1">Get Free Consultation</button>
            <button className="btn-2">Contact Our Experts</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}