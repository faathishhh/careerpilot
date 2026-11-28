import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import About from "../components/home/About";
import Footer from "../components/home/Footer";
import NavBar from "../components/home/NavBar";

const Home = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <Features />
      <About />
      <Footer />
    </div>
  );
};

export default Home;