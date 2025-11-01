// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section with Animation */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">🏠 Home Cooked with Love</div>
          <h1 className="hero-title">
            From One Home <br/>
            <span className="gradient-text">To Another</span>
          </h1>
          <p className="hero-subtitle">
            Discover authentic homemade dishes crafted by talented local chefs. 
            Experience the warmth of home cooking, delivered to your doorstep.
          </p>
          <div className="hero-buttons">
            <Link to="/chefs">
              <button className="btn-primary">
                🍽️ Explore Dishes
                <span className="btn-arrow">→</span>
              </button>
            </Link>
            <Link to="/register-cook">
              <button className="btn-secondary">
                👨‍🍳 Become a Chef
              </button>
            </Link>
          </div>
          
          {/* Stats Section */}
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Home Chefs</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Dishes Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose The Homely Spoon?</h2>
        <p className="section-subtitle">Experience the magic of home-cooked meals</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👨‍🍳</div>
            <h3>Talented Home Chefs</h3>
            <p>Connect with skilled home cooks who pour their heart into every dish</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🥘</div>
            <h3>Authentic Recipes</h3>
            <p>Traditional family recipes passed down through generations</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Quick Delivery</h3>
            <p>Fresh, hot meals delivered right to your doorstep</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Fair Pricing</h3>
            <p>Support local chefs while enjoying affordable homemade food</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Quality Assured</h3>
            <p>Every chef is verified and rated by our community</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Local & Fresh</h3>
            <p>Supporting local communities with fresh ingredients</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Three simple steps to delicious homemade food</p>
        
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Browse Dishes</h3>
              <p>Explore our collection of delicious homemade dishes and their specialties</p>
            </div>
          </div>
          
          <div className="step-connector"></div>
          
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Place Order</h3>
              <p>Select your favorite dishes and add them to your cart</p>
            </div>
          </div>
          
          <div className="step-connector"></div>
          
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Enjoy!</h3>
              <p>Receive fresh, homemade food delivered with love</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The best homemade food I've had! Reminds me of my grandmother's cooking."</p>
            <div className="testimonial-author">
              <strong>Sarah Johnson</strong>
              <span>Food Lover</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Supporting local chefs while getting amazing food. Win-win!"</p>
            <div className="testimonial-author">
              <strong>Michael Chen</strong>
              <span>Regular Customer</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"As a chef on this platform, I love sharing my passion for cooking!"</p>
            <div className="testimonial-author">
              <strong>Priya Sharma</strong>
              <span>Home Chef</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Experience Home Cooking?</h2>
          <p>Join thousands of happy customers today</p>
          <Link to="/chefs">
            <button className="btn-primary btn-large">
              Get Started Now →
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>The Homely Spoon</h3>
            <p>Connecting home chefs with food lovers since 2025</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/chefs">Browse Dishes</Link></li>
              <li><Link to="/register-cook">Become a Chef</Link></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 info@homelyspoon.com</p>
            <p>📱 +91 12345 67890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 The Homely Spoon — Made with ❤️ and tradition.</p>
        </div>
      </footer>
    </div>
  );
}