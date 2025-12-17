import styles from './Header.module.css';
import Image from 'next/image';

export default function Header() {
  return (
    <header className={styles.mainHeader}>
        <div className={styles.headerContainer}>
          <div className={styles.leftIcon}>
            <button className={styles.hamburgerButton} aria-label="Menu">
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className={styles.hamburgerIcon}
              >
                <path d="M2.5 5H17.5" stroke="#000000" strokeWidth="2" strokeLinecap="round"/>
                <path d="M2.5 10H17.5" stroke="#000000" strokeWidth="2" strokeLinecap="round"/>
                <path d="M2.5 15H17.5" stroke="#000000" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <Image 
              src="/Logo.svg" 
              alt="Logo" 
              width={36} 
              height={36}
              className={styles.logoIcon}
            />
          </div>
          
          <div className={styles.logoSection}>
            <h1 className={styles.logo}>LOGO</h1>
          </div>

          <div className={styles.utilityIcons}>
            <button className={styles.iconButton} aria-label="Search">
              <Image 
                src="/search-normal.svg" 
                alt="Search" 
                width={24} 
                height={24}
              />
            </button>
            <button className={styles.iconButton} aria-label="Wishlist">
              <Image 
                src="/heart.svg" 
                alt="Wishlist" 
                width={24} 
                height={24}
              />
            </button>
            <button className={styles.iconButton} aria-label="Shopping Cart">
              <Image 
                src="/shopping-bag.svg" 
                alt="Shopping Cart" 
                width={24} 
                height={24}
              />
            </button>
            <button className={`${styles.iconButton} ${styles.profileButton}`} aria-label="Account">
              <Image 
                src="/profile.svg" 
                alt="Account" 
                width={24} 
                height={24}
              />
            </button>
            <div className={styles.languageSelector}>
              <span className={styles.languageText}>ENG</span>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 16 16" 
                fill="none" 
                stroke="#000000" 
                strokeWidth="1"
                style={{ width: '16px', height: '16px', display: 'block' }}
              >
                <polyline points="4 6 8 10 12 6"/>
              </svg>
            </div>
          </div>
        </div>

        <nav className={styles.navigation}>
          <a href="/shop" className={styles.navLink}>SHOP</a>
          <a href="/skills" className={styles.navLink}>SKILLS</a>
          <a href="/stories" className={`${styles.navLink} ${styles.navLinkActive}`}>STORIES</a>
          <a href="/about" className={styles.navLink}>ABOUT</a>
          <a href="/contact" className={styles.navLink}>CONTACT US</a>
        </nav>
    </header>
  );
}

