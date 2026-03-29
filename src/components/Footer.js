function Footer() {
  return (
    <div className="footer">
      <h2>🍰 Sweet Treats</h2>

      <p>Fresh Cakes • Baked with Love 💕</p>

      <div className="footer-links">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Home
        </button>

        <button onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>
          Our Story
        </button>

        <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
          Contact
        </button>
      </div>

      <p className="copyright">
        © 2026 Sweet Treats Bakery | All Rights Reserved
      </p>
    </div>
  );
}

export default Footer;