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

  const [occasionSelections, setOccasionSelections] = useState({
    all: true,
    casual: false,
    formal: false
  });

  const [workSelections, setWorkSelections] = useState({
    all: true
  });

  const [fabricSelections, setFabricSelections] = useState({
    cotton: false,
    polyester: false,
    wool: false
  });

  const [segmentSelections, setSegmentSelections] = useState({
    all: true
  });

  const [suitableForSelections, setSuitableForSelections] = useState({
    all: true
  });

  const [rawMaterialsSelections, setRawMaterialsSelections] = useState({
    all: true
  });

  const [patternSelections, setPatternSelections] = useState({
    all: true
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

  const handleOccasionChange = (option) => {
    if (option === 'all') {
      setOccasionSelections({ all: true, casual: false, formal: false });
    } else {
      setOccasionSelections(prev => ({
        all: false,
        ...prev,
        [option]: !prev[option]
      }));
    }
  };

  const handleWorkChange = (option) => {
    setWorkSelections(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleFabricChange = (option) => {
    setFabricSelections(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleSegmentChange = (option) => {
    if (option === 'all') {
      setSegmentSelections({ all: true });
    } else {
      setSegmentSelections(prev => ({
        all: false,
        ...prev,
        [option]: !prev[option]
      }));
    }
  };

  const handleSuitableForChange = (option) => {
    if (option === 'all') {
      setSuitableForSelections({ all: true });
    } else {
      setSuitableForSelections(prev => ({
        all: false,
        ...prev,
        [option]: !prev[option]
      }));
    }
  };

  const handleRawMaterialsChange = (option) => {
    if (option === 'all') {
      setRawMaterialsSelections({ all: true });
    } else {
      setRawMaterialsSelections(prev => ({
        all: false,
        ...prev,
        [option]: !prev[option]
      }));
    }
  };

  const handlePatternChange = (option) => {
    if (option === 'all') {
      setPatternSelections({ all: true });
    } else {
      setPatternSelections(prev => ({
        all: false,
        ...prev,
        [option]: !prev[option]
      }));
    }
  };

  const handleUnselectAll = (e, section) => {
    e.preventDefault();
    e.stopPropagation();
    switch(section) {
      case 'idealFor':
        setIdealForSelections({ men: false, women: false, babyKids: false });
        break;
      case 'occasion':
        setOccasionSelections({ all: true, casual: false, formal: false });
        break;
      case 'work':
        setWorkSelections({ all: true });
        break;
      case 'fabric':
        setFabricSelections({ cotton: false, polyester: false, wool: false });
        break;
      case 'segment':
        setSegmentSelections({ all: true });
        break;
      case 'suitableFor':
        setSuitableForSelections({ all: true });
        break;
      case 'rawMaterials':
        setRawMaterialsSelections({ all: true });
        break;
      case 'pattern':
        setPatternSelections({ all: true });
        break;
      default:
        break;
    }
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
              onClick={(e) => handleUnselectAll(e, 'idealFor')}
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'occasion')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={occasionSelections.all}
                  onChange={() => handleOccasionChange('all')}
                />
                <span>All</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={occasionSelections.casual}
                  onChange={() => handleOccasionChange('casual')}
                />
                <span>Casual</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={occasionSelections.formal}
                  onChange={() => handleOccasionChange('formal')}
                />
                <span>Formal</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'work')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={workSelections.all}
                  onChange={() => handleWorkChange('all')}
                />
                <span>All</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'fabric')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={fabricSelections.cotton}
                  onChange={() => handleFabricChange('cotton')}
                />
                <span>Cotton</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={fabricSelections.polyester}
                  onChange={() => handleFabricChange('polyester')}
                />
                <span>Polyester</span>
              </label>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={fabricSelections.wool}
                  onChange={() => handleFabricChange('wool')}
                />
                <span>Wool</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'segment')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={segmentSelections.all}
                  onChange={() => handleSegmentChange('all')}
                />
                <span>All</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'suitableFor')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={suitableForSelections.all}
                  onChange={() => handleSuitableForChange('all')}
                />
                <span>All</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'rawMaterials')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={rawMaterialsSelections.all}
                  onChange={() => handleRawMaterialsChange('all')}
                />
                <span>All</span>
              </label>
            </div>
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
          <div className={styles.idealForOptions}>
            <button 
              className={styles.unselectAll}
              onClick={(e) => handleUnselectAll(e, 'pattern')}
            >
              Unselect all
            </button>
            <div className={styles.filterOptions}>
              <label className={styles.filterCheckbox}>
                <input 
                  type="checkbox" 
                  checked={patternSelections.all}
                  onChange={() => handlePatternChange('all')}
                />
                <span>All</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
