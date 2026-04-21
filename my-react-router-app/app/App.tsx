import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Menu";
import { Navbar } from "./components/Navbar";
import styles from "./coffeeShop.module.css";

export default function App() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
      </main>
      <Footer />
    </div>
  );
}
