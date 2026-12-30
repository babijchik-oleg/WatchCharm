import styles from "./Home.module.css";
import Image from "next/image";

export default function AboutUs() {
  return (
    <div className={styles.home}>
      <section className={styles.container + " " + styles.heroContainer}>
        <h1 className={styles.heroTitle}>
          Welcome to our <span className={styles.spanTitle}>collection</span> of
          premium watches
        </h1>
        <p className={styles.heroText}>
          Our watches are not just timepieces, but also an expression of your
          personality and lifestyle. From classic designs to modern ones, we
          have a watch to suit every taste and occasion.
        </p>
        <div className={styles.users}>
          <ul className={styles.usersList}>
            <li className={styles.usersItem}>
              <Image
                src="/images/User1.jpg"
                alt="Victoria Romashenko"
                width={60}
                height={60}
              />
            </li>
            <li className={styles.usersItem}>
              <Image
                src="/images/User2.jpg"
                alt="John Wax"
                width={60}
                height={60}
              />
            </li>
            <li className={styles.usersItem}>
              <Image
                src="/images/User3.jpg"
                alt="Anastasia Trachuk"
                width={60}
                height={60}
              />
            </li>
          </ul>
          <a className={styles.scrollLink} href="">
            Scroll down
          </a>
        </div>

        <Image
          className={styles.heroImg}
          src="/images/Hero.jpg"
          alt="watch"
          width={335}
          height={366}
        />
      </section>
    </div>
  );
}
