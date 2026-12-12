import Link from "next/link";
import styles from "../styles/navbar.module.scss";
import { profile } from "../data/profile";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        <Link href="/" className={styles.brand} aria-label="Home">
          nz<span className={styles.dot}>.</span>
        </Link>
        <div className={styles.links}>
          <Link href="/#work" className={styles.link}>
            Work
          </Link>
          <Link href="/#experience" className={styles.link}>
            Experience
          </Link>
          <Link href="/#about" className={styles.link}>
            About
          </Link>
          <Link href="/#contact" className={`${styles.link} ${styles.hideSm}`}>
            Contact
          </Link>
          <a href={`mailto:${profile.email}`} className={styles.cta}>
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
