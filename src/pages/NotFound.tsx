import { Link } from "react-router";
import { useDocumentMeta } from "@/lib/use-document-meta";
import styles from "../styles/index.module.css";

export function NotFound() {
  useDocumentMeta("Page Not Found - OpenBand");

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>404</h1>
          <h2 className={styles.subtitle}>Page Not Found</h2>
          <p className={styles.description}>
            The page you are looking for does not exist.
          </p>
        </div>
        <div>
          <Link to="/" className={styles.ctaButton}>
            Back to OpenBand
          </Link>
        </div>
      </div>
    </div>
  );
}
