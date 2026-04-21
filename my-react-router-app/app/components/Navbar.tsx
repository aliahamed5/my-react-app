import styles from "../coffeeShop.module.css";

export function Navbar() {
  return (
    <header className={styles.navHeader}>
      <nav className={styles.navBar}>
        <a href="#" className={styles.navLogo}>
          Brew Haven
        </a>
        <div className={styles.navLinks}>
          <a href="#menu" className={styles.navLink}>
            Menu
          </a>
          <a href="#about" className={styles.navLink}>
            About
          </a>
          <a href="#visit" className={styles.navCta}>
            Visit Us
          </a>
        </div>
      </nav>
    </header>
  );
}
