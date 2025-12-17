import styles from './TopBar.module.css';

export default function TopBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.topBarContent}>
        <div className={styles.topBarItem}>
          <div className={styles.topBarIcon}>
            <img src="/top-banner-icon.svg" alt="Top banner icon" width="16" height="16" />
          </div>
          <span className={styles.topBarText}>Lorem ipsum dolor</span>
        </div>
        <div className={styles.topBarItem}>
          <div className={styles.topBarIcon}>
            <img src="/top-banner-icon.svg" alt="Top banner icon" width="16" height="16" />
          </div>
          <span className={styles.topBarText}>Lorem ipsum dolor</span>
        </div>
        <div className={styles.topBarItem}>
          <div className={styles.topBarIcon}>
            <img src="/top-banner-icon.svg" alt="Top banner icon" width="16" height="16" />
          </div>
          <span className={styles.topBarText}>Lorem ipsum dolor</span>
        </div>
      </div>
    </div>
  );
}




