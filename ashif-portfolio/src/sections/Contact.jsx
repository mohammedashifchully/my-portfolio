
import { useLayoutEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaFacebookF,
  FaEnvelope,
} from "react-icons/fa";

import { contactAnimation } from "../animations/contactAnimation";
import "./Contact.css";

const contacts = [
  {
    name: "WhatsApp",
    detail: "Let's have a conversation",
    link: "https://wa.me/7592072184",
    icon: <FaWhatsapp />,
  },
  {
    name: "LinkedIn",
    detail: "Connect professionally",
    link: "https://www.linkedin.com/in/mohammed-ashif-chully-4966292b2",
    icon: <FaLinkedinIn />,
  },
  {
    name: "Facebook",
    detail: "Find me on Facebook",
    link: "https://www.facebook.com/YOUR_PROFILE",
    icon: <FaFacebookF />,
  },
  {
    name: "Email",
    detail: "Send me an email",
    link: "mailto:mohammedashifc101@gmail.com",
    icon: <FaEnvelope />,
  },
];

function Contact() {
  const contactRef = useRef(null);

  useLayoutEffect(() => {
    return contactAnimation(contactRef.current);
  }, []);

  return (
    <section className="contact" id="contact" ref={contactRef}>
      <div className="contact-glow" />

      <div className="contact-main">
        <div className="contact-heading">
          <p className="contact-label">HAVE A PROJECT IN MIND?</p>

          <h2>
            <span className="heading-line">
              <span className="contact-word">Let's</span>{" "}
              <span className="contact-word">make</span>
            </span>

            <span className="heading-line">
              <span className="contact-word">something</span>
            </span>

            <span className="heading-line gold-line">
              <span className="contact-word">happen.</span>
            </span>
          </h2>

          <p className="contact-description">
            Great ideas begin with a conversation.
            Have an opportunity or an idea? Let's connect
            and create something meaningful.
          </p>

          <div className="freelance-status">
  
  <span className="freelance-text">
    AVAILABLE FOR
    <strong>FREELANCE</strong>
  </span>
</div>
        </div>

        <div className="contact-links">
          <p className="contact-links-label">FIND ME HERE</p>

          {contacts.map((item, index) => (
            <a
              href={item.link}
              key={item.name}
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              

              <span className="contact-link-icon">
                {item.icon}
              </span>

              <span className="contact-link-info">
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
              </span>

              <span className="contact-link-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>

      <footer className="contact-footer">
        <span>© 2026 Mohammed Ashif Chully</span>
        <span>DESIGNED WITH PURPOSE.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </section>
  );
}

export default Contact;
