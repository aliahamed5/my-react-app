import styles from "../coffeeShop.module.css";

const menuItems = [
  {
    name: "Classic Cappuccino",
    desc: "Rich espresso, silky steamed milk, and smooth foam.",
    price: "$4.50",
  },
  {
    name: "Vanilla Latte",
    desc: "Balanced espresso with creamy milk and vanilla notes.",
    price: "$5.25",
  },
  {
    name: "Cold Brew",
    desc: "Slow-steeped for 18 hours with a crisp chocolate finish.",
    price: "$4.95",
  },
];

export function Menu() {
  return (
    <section id="menu" className={styles.menuSection}>
      <div className={styles.menuInner}>
        <h2 className={styles.menuHeading}>Popular Menu</h2>
        <p className={styles.menuSubtitle}>
          Three customer favorites, brewed to perfection.
        </p>
        <div className={styles.menuGrid}>
          {menuItems.map((item) => (
            <article key={item.name} className={`${styles.menuCard} group`}>
              <h3 className={styles.menuCardTitle}>{item.name}</h3>
              <p className={styles.menuCardDesc}>{item.desc}</p>
              <p className={styles.menuPrice}>{item.price}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
