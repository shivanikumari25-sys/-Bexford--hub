import "./About.css";
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Bexford Business Hub</h1>
        <p>
          A smart platform to manage your business operations
          in one place.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Bexford Business Hub is a business management
            platform designed to simplify daily business tasks.
          </p>
          <p>
            It helps businesses manage customers, employees,
            products, orders and payments efficiently.
          </p>
        </div>

        <div className="about-image">
          Business Management
        </div>
      </section>

      <section className="features-section">
        <h2>Our Features</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Customer Management</h3>
            <p>Manage customer information and enquiries.</p>
          </div>

          <div className="feature-card">
            <h3>Employee Management</h3>
            <p>Manage employees and their responsibilities.</p>
          </div>

          <div className="feature-card">
            <h3>Product Management</h3>
            <p>Track products, prices and stock.</p>
          </div>

          <div className="feature-card">
            <h3>Order Management</h3>
            <p>Manage and track customer orders.</p>
          </div>

          <div className="feature-card">
            <h3>Payment Management</h3>
            <p>Track payments and transactions.</p>
          </div>

          <div className="feature-card">
            <h3>Task Management</h3>
            <p>Assign and track business tasks.</p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to make business management easier,
          faster and more organized through technology.
        </p>
      </section>

    </div>
  );
}

export default About;
