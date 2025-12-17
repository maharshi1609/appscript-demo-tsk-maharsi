import Head from 'next/head';
import { useEffect, useRef, useState } from 'react';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import FilterSidebar from '../components/FilterSidebar';
import ProductList from '../components/ProductList';
import Footer from '../components/Footer';
import styles from '../styles/plp.module.css';

export default function ProductListingPage({ products }) {
  const [showFilter, setShowFilter] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const sortOptions = [
    { value: 'recommended', label: 'RECOMMENDED' },
    { value: 'newest', label: 'NEWEST FIRST' },
    { value: 'popular', label: 'POPULAR' },
    { value: 'price-high', label: 'PRICE : HIGH TO LOW' },
    { value: 'price-low', label: 'PRICE : LOW TO HIGH' }
  ];
  const [selectedSort, setSelectedSort] = useState(sortOptions[0]);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortDropdownRef = useRef(null);
  const justToggledRef = useRef(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Ignore clicks immediately after toggling
      if (justToggledRef.current) {
        return;
      }
      
      // Don't close if clicking on the toggle button or its children
      const target = event.target;
      const toggleButton = target.closest(`.${styles.sortDropdownToggle}`);
      if (toggleButton) {
        return;
      }
      
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target)
      ) {
        setIsSortOpen(false);
      }
    };

    if (isSortOpen) {
      // Use click event in bubble phase so it fires after the toggle button's onClick
      // The justToggledRef flag will prevent closing when clicking the toggle button
      document.addEventListener('click', handleClickOutside);
      document.addEventListener('touchend', handleClickOutside);
      
      return () => {
        document.removeEventListener('click', handleClickOutside);
        document.removeEventListener('touchend', handleClickOutside);
      };
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('touchend', handleClickOutside);
    };
  }, [isSortOpen]);

  // JSON-LD Schema for SEO
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Discover Our Products',
    description: 'Browse our wide selection of high-quality products',
    url: typeof window !== 'undefined' ? window.location.href : '',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        '@type': 'Product',
        position: index + 1,
        name: product.name,
        description: product.description,
        image: product.image,
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'USD',
          availability: product.isOutOfStock 
            ? 'https://schema.org/OutOfStock' 
            : 'https://schema.org/InStock'
        }
      }))
    }
  };

  return (
    <>
      <Head>
        <title>Discover Our Products | LOOD</title>
        <meta 
          name="description" 
          content="Discover our wide selection of high-quality products. Browse through our collection of customizable items for men, women, and kids. Find the perfect product for any occasion." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Discover Our Products | LOOD" />
        <meta property="og:description" content="Browse our wide selection of high-quality products" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://lood.com/products" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <div className={styles.pageWrapper}>
        <TopBar />
        <Header />
        
        <main className={styles.mainContent}>
          <nav className={styles.breadcrumb}>
            <a href="/" className={styles.breadcrumbLink}>HOME</a>
            <span className={styles.breadcrumbSeparator}>|</span>
            <span className={styles.breadcrumbCurrent}>SHOP</span>
          </nav>
          <section className={styles.heroSection}>
            <h1 className={styles.pageTitle}>DISCOVER OUR PRODUCTS</h1>
            <p className={styles.pageDescription}>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
            </p>
          </section>

          <div className={styles.contentWrapper}>
            <div className={styles.filterBar}>
              {/* Mobile Layout */}
              <div className={styles.filterBarTop}>
                <span className={styles.itemsCount}>{products.length} ITEMS</span>
                <button
                  className={styles.filterToggleButton}
                  type="button"
                  onClick={() => setShowFilter(prev => !prev)}
                  aria-label={showFilter ? 'Hide filters' : 'Show filters'}
                >
                  <span className={styles.filterToggleIcon}>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 16 16" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ transform: showFilter ? 'rotate(0deg)' : 'rotate(180deg)' }}
                    >
                      <path 
                        d="M9.99986 2.72125L5.65319 7.06792C5.13986 7.58125 5.13986 8.42125 5.65319 8.93458L9.99986 13.2812" 
                        stroke="#292D32" 
                        strokeMiterlimit="10" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{showFilter ? 'HIDE FILTER' : 'SHOW FILTER'}</span>
                </button>
              </div>
              <div className={styles.filterBarBottom}>
                <button
                  className={styles.filterButton}
                  type="button"
                  onClick={() => setMobileFilterOpen(prev => !prev)}
                  aria-label="Toggle filters"
                >
                  FILTER
                </button>
                <div className={styles.filterBarDivider}></div>
                <div
                  className={styles.sortDropdown}
                  ref={sortDropdownRef}
                >
                  <button
                    type="button"
                    className={styles.sortDropdownToggle}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      justToggledRef.current = true;
                      setIsSortOpen((prev) => !prev);
                      // Reset flag after a short delay to allow outside click handler to check it
                      setTimeout(() => {
                        justToggledRef.current = false;
                      }, 50);
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={isSortOpen}
                  >
                    <span className={styles.sortDropdownLabel}>
                      {selectedSort.label}
                    </span>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 12 8" 
                      fill="none"
                      className={`${styles.sortDropdownIcon} ${
                        isSortOpen ? styles.sortDropdownIconOpen : ''
                      }`}
                      aria-hidden="true"
                    >
                      <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {isSortOpen && (
                    <div
                      className={styles.sortDropdownMenu}
                      role="listbox"
                    >
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className={`${styles.sortDropdownOption} ${
                            selectedSort.value === option.value
                              ? styles.sortDropdownOptionActive
                              : ''
                          }`}
                          onClick={() => {
                            setSelectedSort(option);
                            setIsSortOpen(false);
                            // Sorting behavior can be implemented here later
                          }}
                          role="option"
                          aria-selected={selectedSort.value === option.value}
                        >
                          <span className={styles.sortOptionCheck}>
                            {selectedSort.value === option.value ? '✓' : ''}
                          </span>
                          <span
                            className={
                              option.value === 'recommended'
                                ? styles.sortOptionPrimary
                                : styles.sortOptionSecondary
                            }
                          >
                            {option.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Desktop Layout */}
              <div className={styles.filterBarLeft}>
                <span className={styles.itemsCount}>{products.length} ITEMS</span>
                <button
                  className={styles.filterToggleButton}
                  type="button"
                  onClick={() => setShowFilter(prev => !prev)}
                  aria-label={showFilter ? 'Hide filters' : 'Show filters'}
                >
                  <span className={styles.filterToggleIcon}>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 16 16" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ transform: showFilter ? 'rotate(0deg)' : 'rotate(180deg)' }}
                    >
                      <path 
                        d="M9.99986 2.72125L5.65319 7.06792C5.13986 7.58125 5.13986 8.42125 5.65319 8.93458L9.99986 13.2812" 
                        stroke="#292D32" 
                        strokeMiterlimit="10" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{showFilter ? 'HIDE FILTER' : 'SHOW FILTER'}</span>
                </button>
              </div>
              <div className={styles.filterBarRight}>
                <div
                  className={styles.sortDropdown}
                  ref={sortDropdownRef}
                >
                  <button
                    type="button"
                    className={styles.sortDropdownToggle}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      justToggledRef.current = true;
                      setIsSortOpen((prev) => !prev);
                      // Reset flag after a short delay to allow outside click handler to check it
                      setTimeout(() => {
                        justToggledRef.current = false;
                      }, 50);
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={isSortOpen}
                  >
                    <span className={styles.sortDropdownLabel}>
                      {selectedSort.label}
                    </span>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 12 8" 
                      fill="none"
                      className={`${styles.sortDropdownIcon} ${
                        isSortOpen ? styles.sortDropdownIconOpen : ''
                      }`}
                      aria-hidden="true"
                    >
                      <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {isSortOpen && (
                    <div
                      className={styles.sortDropdownMenu}
                      role="listbox"
                    >
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className={`${styles.sortDropdownOption} ${
                            selectedSort.value === option.value
                              ? styles.sortDropdownOptionActive
                              : ''
                          }`}
                          onClick={() => {
                            setSelectedSort(option);
                            setIsSortOpen(false);
                            // Sorting behavior can be implemented here later
                          }}
                          role="option"
                          aria-selected={selectedSort.value === option.value}
                        >
                          <span className={styles.sortOptionCheck}>
                            {selectedSort.value === option.value ? '✓' : ''}
                          </span>
                          <span
                            className={
                              option.value === 'recommended'
                                ? styles.sortOptionPrimary
                                : styles.sortOptionSecondary
                            }
                          >
                            {option.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.productsLayout}>
              {/* Backdrop blur overlay for tablet */}
              <div 
                className={`${styles.filterBackdrop} ${mobileFilterOpen ? styles.active : ''}`}
                onClick={() => setMobileFilterOpen(false)}
                aria-hidden="true"
              />
              {showFilter && (
                <FilterSidebar 
                  mobileOpen={mobileFilterOpen} 
                  onClose={() => setMobileFilterOpen(false)}
                />
              )}
              <div className={`${styles.productsContainer} ${mobileFilterOpen ? styles.filterOpen : ''}`}>
                <ProductList products={products} showFilter={showFilter} />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

// Server-Side Rendering
export async function getServerSideProps(context) {
  // In a real application, you would fetch data from an API or database
  // For now, we'll use mock data
  const mockProducts = [
    {
      id: 1,
      name: 'Premium Backpack',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 120.00,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      alt: 'Dark grey textured backpack with top handle',
      isNew: true,
      isOutOfStock: false
    },
    {
      id: 2,
      name: 'Plush Toy Dinosaur',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=400&fit=crop',
      alt: 'Yellow plush toy dinosaur with blue spikes',
      isNew: false,
      isOutOfStock: true
    },
    {
      id: 3,
      name: 'Leather Keychain',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 25.00,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
      alt: 'Brown leather key chain with metal ring',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 4,
      name: 'Baseball Cap',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 35.00,
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop',
      alt: 'White baseball cap',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 5,
      name: 'Black Backpack',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 110.00,
      image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop',
      alt: 'Black backpack with modern design',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 6,
      name: 'Yellow Plush Toy',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 42.00,
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=400&fit=crop',
      alt: 'Yellow plush toy with blue spikes',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 7,
      name: 'Woven Clutch',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 55.00,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      alt: 'Brown woven clutch bag',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 8,
      name: 'Fabric Scarf',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 30.00,
      image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop',
      alt: 'Dark grey fabric scarf with logo',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 9,
      name: 'Textured Backpack',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 125.00,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      alt: 'Dark grey textured backpack',
      isNew: true,
      isOutOfStock: false
    },
    {
      id: 10,
      name: 'Striped Pouch',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 20.00,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      alt: 'Black and white striped pouch',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 11,
      name: 'Patterned Pouch',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 22.00,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      alt: 'Blue and white patterned pouch',
      isNew: false,
      isOutOfStock: false
    },
    {
      id: 12,
      name: 'Straw Bag',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 65.00,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      alt: 'Woven straw bag with shoulder strap',
      isNew: false,
      isOutOfStock: false
    }
  ];

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));

  return {
    props: {
      products: mockProducts
    }
  };
}

