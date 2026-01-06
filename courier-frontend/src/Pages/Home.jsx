import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      
      <div className="hero-content">
        <h1 className="home-title">Welcome to the Courier Service</h1>
        <p className="home-subtitle">Fast, reliable, and secure delivery for your parcels.</p>
        <div style={{ marginTop: "2rem" }}>
          <Link to="/customer/book" className="home-cta-button" style={{ textDecoration: 'none', display: 'inline-block' }}>Book a Parcel Now</Link>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-heading">Our Premium Services</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Express Delivery</h3>
            <p>Get your parcels delivered within 24 hours across major cities.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Secure Handling</h3>
            <p>We treat your packages with the utmost care and security.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Real-Time Tracking</h3>
            <p>Monitor your shipment's journey from pickup to delivery.</p>
          </div>
        </div>
      </div>

      <div className="how-it-works-section">
        <h2 className="section-heading">How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Book Online</h3>
            <p>Enter parcel details and schedule a pickup.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>We Collect</h3>
            <p>Our agent picks up the parcel from your doorstep.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>We Deliver</h3>
            <p>Safe and timely delivery to the destination.</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-item">
          <h3>10k+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-item">
          <h3>50k+</h3>
          <p>Parcels Delivered</p>
        </div>
        <div className="stat-item">
          <h3>100+</h3>
          <p>Cities Covered</p>
        </div>
      </div>
    </div>
  );
};

export default Home;