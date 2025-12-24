import Link from "next/link";
import styles from "./Banner.module.css";

function Banner() {
  return (
    <div className={styles.container}>
      <div className={styles.intro}>
        <h2>NovinFood</h2>
        <span>Food Delivery and Takeout!</span>
        <p>
          BotoFood is an online food ordering and delivery platform launched by
          Uber in 2014. Meals are delivered by couriers using cars, scooters,
          bikes, or on foot.
        </p>
        <Link href="/menu">See All</Link>
      </div>
      <div className={styles.image}>
        <img src="/images/banner.png" alt="Food image"/>
      </div>
    </div>
  );
}

export default Banner;
