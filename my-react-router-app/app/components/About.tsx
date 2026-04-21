import styles from "../coffeeShop.module.css";

export function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.aboutGrid}>
        <div className={styles.aboutPanelPrimary}>
          <h2 className={styles.aboutHeading}>About Us</h2>
          <p className={styles.aboutLead}>
            At Brew Haven, we believe great coffee starts with ethical sourcing,
            careful roasting, and genuine hospitality. From your first sip to
            your last, we focus on flavor, quality, and comfort.
          </p>
        </div>
        <div className={styles.aboutPanelSecondary}>
          <p>
            Whether you are grabbing a quick morning espresso or staying for a
            quiet afternoon, our baristas are here to craft a drink that suits
            your taste.
          </p>
          <p className={styles.aboutParagraphSpaced}>
            Every cup is prepared fresh, using seasonal beans and precise
            brewing methods to bring out the best in every blend.
          </p>
        </div>
      </div>
    </section>
  );
}
