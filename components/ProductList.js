import styles from './ProductList.module.css';
import ProductCard from './ProductCard';

export default function ProductList({ products, showFilter }) {
  if (!products || products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <section className={`${styles.productList} ${!showFilter ? styles.filterHidden : ''}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}




