import logo from "../images/logo.png";

function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-content">

        <img src={logo} alt="logo" className="logo-img" />

        <div className="text">
          <h1>Sweet Treats</h1>
          <p>Fresh Cakes • Made with Love 💕</p>
        </div>

      </div>
    </div>
  );
}

export default Navbar;