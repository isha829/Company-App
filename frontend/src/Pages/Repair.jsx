import "./Repair.css";

function Repair() {
  return (
    <section className="repair">

      <div className="repair-container">

        {/* LEFT SIDE - SERVICES */}
        <div className="repair-left">

          <h2>Repair & Maintenance Services</h2>

          <p className="desc">
            We provide professional repair services for industrial electronics,
            PCB boards, and advanced devices. Our expert team ensures fast,
            reliable, and cost-effective solutions.
          </p>

          <div className="services-list">
            <div>✔ PCB Repair</div>
            <div>✔ Industrial Equipment Fix</div>
            <div>✔ Circuit Troubleshooting</div>
            <div>✔ Maintenance Services</div>
          </div>

        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="repair-right">

          <h3>Describe Your Problem</h3>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
            <textarea placeholder="Describe your issue..."></textarea>

            <button type="submit">Submit Request</button>
          </form>

        </div>

      </div>

    </section>
  );
}

export default Repair;