import { useState } from "react";
import Navbar from "./components/Navbar";
import SideNav from "./components/SideNav";
import Search from "./components/Search";   
import Product from "./components/Product";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./style.css";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />
      <SideNav /> {/* optional but recommended */}
      <Search setSearch={setSearch} />
      <Product search={search} />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;