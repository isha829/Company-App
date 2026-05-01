import { useState } from "react";
import "./Contact.css";

function Contact() {
  // 🔥 STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // 🔥 BUTTON STATUS
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  // 🔥 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("loading");

    try {
      const res = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      await res.json();

      setStatus("success");

      // reset form
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      // 🔄 back to normal after 2 sec
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (err) {
      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
      }, 2000);
    }
  };

  return (
    <div className="contact-page">
      {/* HEADER */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We are always ready to help you</p>
      </div>

      {/* GRID */}
      <div className="contact-grid">
        {/* LEFT */}
        <div className="contact-info">
          <h3>Semicon Pak Technologies</h3>
          <p>Electronics Engineering & Repair Services</p>

          <div className="info-box">📞 +92 300 8406205</div>
          <div className="info-box">📧 info@semiconpk.com</div>

          <div className="social-buttons">
            <a
              href="https://wa.me/923008406205"
              target="_blank"
              rel="noreferrer"
              className="whatsapp"
            >
              WhatsApp
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="facebook"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <textarea
            placeholder="Your Message..."
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {/* 🔥 BUTTON */}
          <button
            type="submit"
            className={`submit-btn ${status}`}
            disabled={status === "loading"}
          >
            {status === "loading" && "Sending..."}
            {status === "success" && "✔ Sent Successfully"}
            {status === "error" && "Error ❌"}
            {status === "idle" && "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
