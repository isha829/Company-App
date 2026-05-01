import { useState } from "react";
import "./Services.css";

function Services() {

  // =====================
  // STATES
  // =====================
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState("idle"); 
  // idle | loading | success | error

  // =====================
  // SUBMIT FUNCTION
  // =====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("loading");

    try {
      // 📧 ONLY EMAIL REQUEST (BACKEND)
      await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          subject: "Service Request",
        }),
      });

      // reset form
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");

      // ✅ SUCCESS STATE
      setStatus("success");

      setTimeout(() => {
        setStatus("idle");
      }, 4000);

    } catch (err) {
      console.log(err);

      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
      }, 2000);
    }
  };

  return (
    <div className="services-page">

      {/* HEADER */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Complete electronics engineering & repair solutions</p>
      </div>

      {/* INFO CARDS */}
      <div className="service-info-grid">

        <div className="info-card green">
          <h2>Free Consultation</h2>
          <p>Call us to discuss your issue free of cost.</p>
        </div>

        <div className="info-card blue">
          <h2>Workshop Repair</h2>
          <p>Send your device to our office for repair service.</p>
        </div>

      </div>

      {/* SERVICES */}
      <div className="services-grid">

        <div className="service-card">
          <h2>Repair Services</h2>
          <p>Industrial electronics & PCB repair solutions.</p>
        </div>

        <div className="service-card">
          <h2>Product Supply</h2>
          <p>High quality electronic components supply.</p>
        </div>

        <div className="service-card">
          <h2>Industrial Solutions</h2>
          <p>Automation and engineering systems.</p>
        </div>

        <div className="service-card">
          <h2>Technical Support</h2>
          <p>24/7 technical assistance for clients.</p>
        </div>

      </div>

      {/* FORM */}
      <section className="problem-section">

        <h2>Submit Your Problem</h2>
        <p className="sub-text">
          Our team will contact you after reviewing your request
        </p>

        <form className="problem-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <textarea
            placeholder="Describe your problem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          {/* BUTTON */}
          <button
            type="submit"
            className={`submit-btn ${status}`}
            disabled={status === "loading"}
          >
            {status === "loading" && "Sending..."}
            {status === "success" && "✔ Request Sent Successfully"}
            {status === "error" && "Error ❌"}
            {status === "idle" && "Submit Request"}
          </button>

        </form>

      </section>

    </div>
  );
}

export default Services;