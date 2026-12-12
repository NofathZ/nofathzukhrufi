import styles from "../styles/footer.module.scss";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>
          <span className={styles.mark}>
            nz<span className={styles.dot}>.</span>
          </span>{" "}
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Based in {profile.location}</span>
      </div>
    </footer>
  );
}
