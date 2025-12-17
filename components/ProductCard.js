import styles from './ProductCard.module.css';
import Image from 'next/image';

export default function ProductCard({ product }) {
  return (
    <article className={styles.productCard}>
      <div className={styles.productImageWrapper}>
        {product.isNew && (
          <span className={styles.badge} aria-label="New Product">NEW PRODUCT</span>
        )}
        {product.isOutOfStock && (
          <span className={`${styles.badge} ${styles.badgeOutOfStock}`} aria-label="Out of Stock">
            OUT OF STOCK
          </span>
        )}
        <div className={styles.imageContainer}>
          <Image
            src={product.image}
            alt={product.alt || product.name}
            width={300}
            height={399}
            className={styles.productImage}
            loading="lazy"
          />
        </div>
      </div>
      <div className={styles.productInfo}>
        <div className={styles.productInfoContent}>
          <div className={styles.productTextWrapper}>
            <h3 className={styles.productName}>{product.name}</h3>
            <p className={styles.pricingText}>
              <a href="#" className={styles.pricingLinkSignIn}>Sign in</a> or <a href="#" className={styles.pricingLink}>Create an account</a> to see pricing
            </p>
          </div>
          <button className={styles.wishlistButton} aria-label={`Add ${product.name} to wishlist`}>
               <Image 
                src="/heart.svg" 
                alt="Wishlist" 
                width={24} 
                height={24}
              />
          </button>
        </div>
      </div>
    </article>
  );
}




