import styles from "../coffeeShop.module.css";

export function Hero() {
  return (
    <section className={styles.heroSection}>
      <div>
        <p className={styles.heroBadge}>Freshly Brewed Daily</p>
        <h1 className={styles.heroTitle}>
          Your Cozy Corner
          <span className={styles.heroTitleAccent}>For Perfect Coffee</span>
        </h1>
        <p className={styles.heroLead}>
          Crafted with premium beans, poured with care, and served in a modern
          warm space where every cup feels like home.
        </p>
        <div className={styles.heroActions}>
          <a href="#menu" className={styles.heroBtnPrimary}>
            Explore Menu
          </a>
          <a href="#about" className={styles.heroBtnSecondary}>
            Our Story
          </a>
        </div>
      </div>
      <div className={`${styles.heroMedia} group`}>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
          alt="A cup of hot coffee on wooden table"
          className={styles.heroImage}
        />
        <div className={styles.heroImageOverlay} />
      </div>
    </section>
  );
}
