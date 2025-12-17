import { useState } from 'react';
import styles from './FilterSidebar.module.css';

export default function FilterSidebar({ mobileOpen = false, onClose }) {
  const [expandedSections, setExpandedSections] = useState({
    idealFor: true,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false
  });

  const [idealForSelections, setIdealForSelections] = useState({
    men: false,
    women: false,
    babyKids: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleIdealForChange = (option) => {
    setIdealForSelections(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleUnselectAll = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIdealForSelections({
      men: false,
      women: false,
      babyKids: false
    });
  };

  return (
    <aside className={`${styles.filterSidebar} ${mobileOpen ? styles.mobileOpen : ''}`}>
      {mobileOpen && onClose && (
        <div className={styles.mobileHeader}>
          <h2 className={styles.mobileHeaderTitle}>Filters</h2>
          <button 
            className={styles.mobileCloseButton}
            onClick={onClose}
            aria-label="Close filters"
          >
            ×
          </button>
        </div>
      )}
      <div className={styles.filterSection}>
        <label className={styles.filterCheckbox}>
          <input type="checkbox" />
          <span className={styles.customizableLabel}>CUSTOMIZBLE</span>
        </label>
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('idealFor')}
          aria-expanded={expandedSections.idealFor}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>IDEAL FOR</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.idealFor ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.idealFor && (
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={handleUnselectAll}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={idealForSelections.men}
                  onChange={() => handleIdealForChange('men')}
                />
                <span>Men</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={idealForSelections.women}
                  onChange={() => handleIdealForChange('women')}
                />
                <span>Women</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={idealForSelections.babyKids}
                  onChange={() => handleIdealForChange('babyKids')}
                />
                <span>Baby & Kids</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('occasion')}
          aria-expanded={expandedSections.occasion}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>OCCASION</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.occasion ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.occasion && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="occasion" defaultChecked />
              <span>All</span>
            </label>
            <label className={styles.filterRadio}>
              <input type="radio" name="occasion" />
              <span>CASUAL</span>
            </label>
            <label className={styles.filterRadio}>
              <input type="radio" name="occasion" />
              <span>FORMAL</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('work')}
          aria-expanded={expandedSections.work}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>WORK</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.work ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.work && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="work" defaultChecked />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('fabric')}
          aria-expanded={expandedSections.fabric}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>FABRIC</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.fabric ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.fabric && (
          <div className={styles.filterOptions}>
            <label className={styles.filterCheckbox}>
              <input type="checkbox" />
              <span>Cotton</span>
            </label>
            <label className={styles.filterCheckbox}>
              <input type="checkbox" />
              <span>Polyester</span>
            </label>
            <label className={styles.filterCheckbox}>
              <input type="checkbox" />
              <span>Wool</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('segment')}
          aria-expanded={expandedSections.segment}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>SEGMENT</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.segment ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.segment && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="segment" defaultChecked />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('suitableFor')}
          aria-expanded={expandedSections.suitableFor}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>SUITABLE FOR</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.suitableFor ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.suitableFor && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="suitableFor" defaultChecked />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('rawMaterials')}
          aria-expanded={expandedSections.rawMaterials}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>RAW MATERIALS</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.rawMaterials ? styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.rawMaterials && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="rawMaterials" defaultChecked />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <button 
          className={styles.filterHeader}
          onClick={() => toggleSection('pattern')}
          aria-expanded={expandedSections.pattern}
        >
          <div className={styles.filterHeaderContent}>
            <div className={styles.filterHeaderLeft}>
              <span className={styles.filterHeaderTitle}>PATTERN</span>
              <span className={styles.filterHeaderSelected}>All</span>
            </div>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 12 8" 
              fill="none"
              className={expandedSections.pattern ?  styles.chevron : styles.chevronOpen}
            >
              <path d="M1 1L6 6L11 1" stroke="#292D32" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
        {expandedSections.pattern && (
          <div className={styles.filterOptions}>
            <label className={styles.filterRadio}>
              <input type="radio" name="pattern" defaultChecked />
              <span>All</span>
            </label>
          </div>
        )}
      </div>
    </aside>
  );
}
