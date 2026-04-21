import styles from "../coffeeShop.module.css";

export function Footer() {
  return (
    <footer id="visit" className={styles.footerRoot}>
      <div className={styles.footerInner}>
        <p>© {new Date().getFullYear()} Brew Haven. All rights reserved.</p>
        <p>123 Bean Street, Downtown | Open Daily 7:00 AM - 8:00 PM</p>
      </div>
    </footer>
  );
}
