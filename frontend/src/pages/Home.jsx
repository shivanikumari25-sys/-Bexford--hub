import { Link } from "react-router-dom";
import "./Home.css";
function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>Bexford Business Hub</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Manage Your Business Smarter</h1>

        <p>
          One platform to manage customers, employees,
          products, orders, payments and business activities.
        </p>

        <Link to="/login" className="primary-btn">
          Get Started
        </Link>
      </section>
    </div>
  );
}

export default Home;
