import "./Home.css";

function Home() {
  return (
    <div>

      {/* HERO */}
     <section className="hero">

  <div className="hero-container">

    {/* LEFT CONTENT */}
    <div className="hero-text">

      <span className="badge">Trusted Electronics Engineering Company</span>

      <h1>
        Advanced Electronics <br />
        Repair & Industrial Solutions
      </h1>

      {/* IMPROVED DESCRIPTION */}
      <p>
        We specialize in professional repair of PCB boards, industrial electronics,
        and advanced systems. Our team delivers reliable, efficient, and cost-effective
        engineering solutions tailored for both businesses and individuals.
      </p>

      {/* EXTRA LINE (adds depth but same layout) */}
      <p>
        From fault diagnostics to complete system restoration and component supply,
        we ensure quality service backed by technical expertise and experience.
      </p>

      {/* TRUST STRIP (unchanged structure) */}
      <div className="trust-row">

        <div className="trust-item">
          <h3>500+</h3>
          <span>Repairs Completed</span>
        </div>

        <div className="trust-item">
          <h3>100+</h3>
          <span>Satisfied Clients</span>
        </div>

        <div className="trust-item">
          <h3>24/7</h3>
          <span>Technical Support</span>
        </div>

      </div>

    </div>

    {/* RIGHT VISUAL (same grid, just better text) */}
    <div className="hero-visual">

      <div className="mini-grid">

        <div className="mini-card">⚡ Fast Repair Service</div>
        <div className="mini-card">🔧 Skilled Engineers</div>
        <div className="mini-card">📦 Quality Components</div>
        <div className="mini-card">🏭 Industrial Solutions</div>

      </div>

    </div>

  </div>

</section>

      {/* SERVICES */}
     <section className="services">

  <div className="services-header">
    <h2>Our Services</h2>
    <p>Reliable electronics solutions tailored for your needs</p>
  </div>

  <div className="services-grid">

    <div className="service-card">
      <img src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png" />
      <h3>Repair Services</h3>
      <p>Expert repair of industrial electronics and PCB boards.</p>
    </div>

    <div className="service-card">
      <img src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png" />
      <h3>Product Supply</h3>
      <p>High-quality electronic components and machines available.</p>
    </div>

    <div className="service-card">
      <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
      <h3>Consultation</h3>
      <p>Professional guidance for your engineering projects.</p>
    </div>

    <div className="service-card">
      <img src="https://cdn-icons-png.flaticon.com/512/1087/1087927.png" />
      <h3>Maintenance</h3>
      <p>Regular system checks and performance optimization.</p>
    </div>

  </div>

</section>

      {/* CATEGORIES */}
    <section className="categories">

  <div className="categories-header">
    <h2>Our Categories</h2>
    <p>Explore electronics solutions by type</p>
  </div>

  <div className="category-grid">

    <div className="category-card">
      <h3>Components</h3>
      <p>Resistors, ICs, boards & more</p>
    </div>

    <div className="category-card">
      <h3>Machines</h3>
      <p>Industrial electronic systems</p>
    </div>

    <div className="category-card">
      <h3>Tools</h3>
      <p>Repair & engineering tools</p>
    </div>

    <div className="category-card">
      <h3>Sensors</h3>
      <p>Smart detection systems</p>
    </div>

  </div>

</section>

    </div>
  );
}

export default Home;