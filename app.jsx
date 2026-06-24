import React, { useState, useEffect } from 'react';

// Expanded Production Mock Dataset (20 Distinct Properties)
const mockProperties = [
  // --- BEACHFRONT ---
  { id: 1, category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", location: "Malibu, California", distance: "60 miles away", dates: "Jun 4 – 9", price: "$450", rating: "4.92" },
  { id: 2, category: "Beach", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80", location: "Santorini, Greece", distance: "Overlooking Caldera", dates: "Jul 2 – 7", price: "$380", rating: "4.95" },
  { id: 3, category: "Beach", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600&q=80", location: "Oahu, Hawaii", distance: "Steps from North Shore", dates: "Aug 12 – 18", price: "$510", rating: "4.89" },
  { id: 4, category: "Beach", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80", location: "Bora Bora, French Polynesia", distance: "Overwater Bungalow", dates: "Sep 1 – 6", price: "$720", rating: "4.97" },

  // --- CABINS ---
  { id: 5, category: "Cabins", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80", location: "Aspen, Colorado", distance: "In the Rocky Mountains", dates: "Jan 12 – 17", price: "$290", rating: "4.88" },
  { id: 6, category: "Cabins", image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=600&q=80", location: "Chamonix, France", distance: "Alpine Ski Resort", dates: "Dec 15 – 20", price: "$310", rating: "4.76" },
  { id: 7, category: "Cabins", image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=600&q=80", location: "Banff, Canada", distance: "Lakefront A-Frame", dates: "Oct 11 – 16", price: "$260", rating: "4.91" },
  { id: 8, category: "Cabins", image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=600&q=80", location: "Gatlinburg, Tennessee", distance: "Smoky Mountains View", dates: "Nov 3 – 8", price: "$215", rating: "4.83" },

  // --- MANSIONS ---
  { id: 9, category: "Mansions", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80", location: "Beverly Hills, California", distance: "Private Gated Drive", dates: "Sep 10 – 15", price: "$1,250", rating: "4.99" },
  { id: 10, category: "Mansions", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80", location: "Miami, Florida", distance: "Biscayne Bay view", dates: "Nov 3 – 8", price: "$980", rating: "4.91" },
  { id: 11, category: "Mansions", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80", location: "Bel Air, California", distance: "Mega luxury compound", dates: "Jul 18 – 25", price: "$2,100", rating: "4.96" },
  { id: 12, category: "Mansions", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", location: "Hamptons, New York", distance: "Classic coastal estate", dates: "Jun 20 – 27", price: "$1,550", rating: "4.94" },

  // --- AMAZING POOLS ---
  { id: 13, category: "Pools", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80", location: "Bali, Indonesia", distance: "Canopy pool views", dates: "Oct 5 – 10", price: "$220", rating: "4.85" },
  { id: 14, category: "Pools", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80", location: "Phuket, Thailand", distance: "Oceanfront Resort Pool", dates: "May 18 – 23", price: "$340", rating: "4.89" },
  { id: 15, category: "Pools", image: "https://images.unsplash.com/photo-1519449556851-5720b33024e7?auto=format&fit=crop&w=600&q=80", location: "Amalfi, Italy", distance: "Cliffside infinity pool", dates: "Aug 4 – 9", price: "$490", rating: "4.93" },
  { id: 16, category: "Pools", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80", location: "Cancun, Mexico", distance: "Private swim-up villa", dates: "Apr 12 – 17", price: "$295", rating: "4.81" },

  // --- COUNTRYSIDE ---
  { id: 17, category: "Country", image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=600&q=80", location: "Tuscany, Italy", distance: "Val d'Orcia region", dates: "Aug 22 – 29", price: "$195", rating: "4.94" },
  { id: 18, category: "Country", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", location: "Cotswolds, England", distance: "Classic English village", dates: "Jun 14 – 19", price: "$175", rating: "4.79" },
  { id: 19, category: "Country", image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=600&q=80", location: "Kyoto, Japan", distance: "Rural bamboo forest edge", dates: "Apr 5 – 10", price: "$210", rating: "4.92" },
  { id: 20, category: "Country", image: "https://images.unsplash.com/photo-1533577116850-9ac660899974?auto=format&fit=crop&w=600&q=80", location: "Provence, France", distance: "Lavender field cottage", dates: "Jul 1 – 6", price: "$185", rating: "4.87" }
];

const categoryTabs = [
  { id: "All", label: "All homes", icon: "🏠" },
  { id: "Beach", label: "Beachfront", icon: "🏖️" },
  { id: "Cabins", label: "Cabins", icon: "🪵" },
  { id: "Mansions", label: "Mansions", icon: "🏰" },
  { id: "Pools", label: "Amazing pools", icon: "🏊" },
  { id: "Country", label: "Countryside", icon: "🚜" }
];

const styles = {
  navbar: {
    position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#ffffff',
    borderBottom: '1px solid #efefef', padding: '0 40px', height: '80px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    fontFamily: 'system-ui, sans-serif'
  },
  logo: { color: '#FF385C', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  searchBar: {
    display: 'flex', alignItems: 'center', border: '1px solid #e0e0e0',
    borderRadius: '40px', padding: '7px 8px 7px 24px', boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
    cursor: 'pointer', background: '#ffffff', transition: 'box-shadow 0.15s ease'
  },
  searchBtn: { background: 'transparent', border: 'none', fontSize: '14px', fontWeight: 600, padding: '0 16px', cursor: 'pointer' },
  searchIconBox: { backgroundColor: '#FF385C', color: '#ffffff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '8px' },
  userMenu: { display: 'flex', alignItems: 'center', gap: '16px', fontSize: '14px', fontWeight: 600, position: 'relative' },
  profileBtn: { display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid #dddddd', borderRadius: '24px', padding: '6px 6px 6px 14px', cursor: 'pointer', background: '#ffffff' },
  avatar: { width: '32px', height: '32px', backgroundColor: '#717171', color: '#ffffff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  menuDropdown: {
    position: 'absolute', top: '55px', right: '0', backgroundColor: '#ffffff',
    boxShadow: '0 2px 16px rgba(0,0,0,0.12)', borderRadius: '12px', width: '240px',
    padding: '8px 0', display: 'flex', flexDirection: 'column', zIndex: 100, border: '1px solid #f0f0f0'
  },
  dropdownItem: { padding: '12px 20px', cursor: 'pointer', fontSize: '14px', color: '#222222', textAlign: 'left', background: 'none', border: 'none', width: '100%', fontWeight: 400 },
  searchModalOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.25)', zIndex: 200, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' },
  searchModalContainer: { backgroundColor: '#ffffff', width: '100%', maxWidth: '700px', borderRadius: '32px', marginTop: '40px', padding: '24px', boxShadow: '0 8px 28px rgba(0,0,0,0.28)', fontFamily: 'system-ui, sans-serif' },
  modalInputRow: { display: 'flex', border: '1px solid #dddddd', borderRadius: '100px', overflow: 'hidden', padding: '8px' },
  modalInputBlock: { display: 'flex', flexDirection: 'column', flex: 1, padding: '4px 24px', justifyContent: 'center' },
  modalInput: { border: 'none', outline: 'none', fontSize: '14px', marginTop: '4px', color: '#222222' },
  categoryStrip: { display: 'flex', alignItems: 'center', gap: '32px', padding: '20px 40px 0 40px', borderBottom: '1px solid #efefef', overflowX: 'auto' },
  mainContent: { padding: '32px 40px' },
  card: { display: 'flex', flexDirection: 'column', cursor: 'pointer', position: 'relative' },
  imageWrapper: { width: '100%', aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden', position: 'relative', backgroundColor: '#f3f3f3' },
  cardImg: { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.2s ease' },
  heartBtn: { position: 'absolute', top: '12px', right: '12px', background: 'transparent', border: 'none', cursor: 'pointer' }
};

function Navbar({ onOpenSearch, onToggleMenu, isMenuOpen, onSelectDestination }) {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo} onClick={() => onSelectDestination("")}>
        <svg width="102" height="32" fill="currentColor" viewBox="0 0 32 32">
          <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533.981c.195.374.385.764.572 1.169l.044.1c2.518 5.482 5.759 12.534 8.711 19.006.353.774.453 1.488.291 2.115-.224.869-.877 1.492-1.768 1.687-.406.089-.882.08-1.4-.042l-.178-.046c-.75-.222-1.464-.474-2.126-.749l-.4-.17c-2.464-1.077-5.59-2.455-8.56-3.766-.341-.15-.71-.23-1.092-.23s-.751.08-1.092.23c-2.97 1.311-6.096 2.689-8.56 3.766l-.4.17c-.662.275-1.376.527-2.126.749l-.178.046c-.518.122-.994.131-1.4.042-.891-.195-1.544-.818-1.768-1.687-.162-.627-.062-1.341.291-2.115 2.952-6.472 6.193-13.524 8.711-19.006l.044-.1c.187-.405.377-.795.572-1.169l.533-.981C12.537 1.963 13.992 1 16 1zm0 2c-1.238 0-2.13.568-3.04 2.193l-.508.935c-.198.38-.393.778-.586 1.194-2.51 5.465-5.733 12.485-8.693 18.974-.185.405-.205.683-.16.858.05.193.203.351.458.407.135.03.344.015.642-.066l.135-.04c.643-.193 1.258-.411 1.83-.65l.338-.145c2.453-1.071 5.568-2.445 8.524-3.754a3.99 3.99 0 0 1 3.12 0c2.956 1.309 6.071 2.683 8.524 3.754l.338.145c.572.239 1.187.457 1.83.65l.135.04c.298.081.507.096.642.066.255-.056.408-.214.458-.407.045-.175.025-.453-.16-.858-2.96-6.489-6.183-13.509-8.693-18.974-.193-.416-.388-.814-.586-1.194l-.508-.935C18.13 3.568 17.238 3 16 3zm0 8.5c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm0 2c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
        </svg>
      </div>

      <div style={styles.searchBar} onClick={onOpenSearch}>
        <button style={{ ...styles.searchBtn, borderRight: '1px solid #efefef' }}>Anywhere</button>
        <button style={{ ...styles.searchBtn, borderRight: '1px solid #efefef' }}>Any week</button>
        <button style={{ ...styles.searchBtn, color: '#717171', fontWeight: 400 }}>Add guests</button>
        <div style={styles.searchIconBox}>
          <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" style={{ width: '12px', height: '12px' }}>
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>

      <div style={styles.userMenu}>
        <span style={{ cursor: 'pointer', padding: '10px 14px' }}>Airbnb your home</span>
        <div style={styles.profileBtn} onClick={onToggleMenu}>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}>
            <path d="M4 8h24M4 16h24M4 24h24" />
          </svg>
          <div style={styles.avatar}>
            <svg viewBox="0 0 32 32" fill="currentColor" style={{ width: '100%', height: '100%', position: 'relative', top: '2px' }}>
              <path d="M16 14c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6zm0 2c-5.33 0-16 2.67-16 8v4h32v-4c0-5.33-10.67-8-16-8z"/>
            </svg>
          </div>
        </div>

        {isMenuOpen && (
          <div style={styles.menuDropdown}>
            <button style={{ ...styles.dropdownItem, fontWeight: 'bold' }}>Sign up</button>
            <button style={styles.dropdownItem}>Log in</button>
            <hr style={{ border: 'none', borderTop: '1px solid #efefef', margin: '4px 0' }} />
            <button style={styles.dropdownItem}>Airbnb your home</button>
            <button style={styles.dropdownItem}>Help Center</button>
          </div>
        )}
      </div>
    </nav>
  );
}

function SearchModal({ onClose, onSearchSubmit }) {
  const [inputVal, setInputVal] = useState("");

  const handleApply = () => {
    onSearchSubmit(inputVal);
    onClose();
  };

  return (
    <div style={styles.searchModalOverlay} onClick={onClose}>
      <div style={styles.searchModalContainer} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '20px' }}>Where to?</h3>
          <button onClick={onClose} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
        </div>
        <div style={styles.modalInputRow}>
          <div style={styles.modalInputBlock}>
            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Where</span>
            <input 
              style={styles.modalInput} 
              type="text" 
              placeholder="Search destinations (e.g., Malibu, Bali)"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              autoFocus
            />
          </div>
          <button 
            onClick={handleApply}
            style={{ backgroundColor: '#FF385C', color: 'white', border: 'none', padding: '0 32px', borderRadius: '100px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div 
      style={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.imageWrapper}>
        <img 
          src={property.image} 
          alt={property.location} 
          style={{ ...styles.cardImg, transform: hovered ? 'scale(1.04)' : 'scale(1)' }} 
          loading="lazy" 
        />
        <button 
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
          style={styles.heartBtn}
        >
          <svg viewBox="0 0 32 32" style={{ width: '24px', height: '24px', fill: liked ? '#FF385C' : 'rgba(0,0,0,0.5)', stroke: liked ? '#FF385C' : '#ffffff', strokeWidth: '2px', transition: 'fill 0.2s' }}>
            <path d="M16 29c-.74 0-1.48-.26-2.06-.78L4.31 19.32C1.3 16.51 1 11.91 3.59 8.75 5.86 5.98 9.8 5.4 12.69 7.42L16 9.73l3.31-2.31c2.89-2.02 6.83-1.44 9.1 1.33 2.59 3.16 2.29 7.76-.72 10.56l-9.63 8.9c-.58.52-1.32.78-2.06.78z" />
          </svg>
        </button>
      </div>

      <div style={{ marginTop: '12px', fontSize: '15px', lineHeight: '19px', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
          <h4 style={{ margin: 0 }}>{property.location}</h4>
          <span style={{ fontWeight: 400, fontSize: '14px' }}>★ {property.rating}</span>
        </div>
        <p style={{ color: '#717171', marginTop: '2px', marginBottom: 0 }}>{property.distance}</p>
        <p style={{ color: '#717171', margin: 0 }}>{property.dates}</p>
        <p style={{ margin: '6px 0 0 0' }}><strong>{property.price}</strong> night</p>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 550) setColumns(1);
      else if (width < 744) setColumns(2);
      else if (width < 1128) setColumns(3);
      else if (width < 1640) setColumns(4);
      else setColumns(5);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredProperties = mockProperties.filter(prop => {
    const matchesCategory = activeCategory === "All" || prop.category === activeCategory;
    const matchesSearch = searchQuery === "" || prop.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }} onClick={() => setIsMenuOpen(false)}>
      <Navbar 
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleMenu={(e) => { e.stopPropagation(); setIsMenuOpen(!isMenuOpen); }}
        isMenuOpen={isMenuOpen}
        onSelectDestination={setSearchQuery}
      />
      
      <div style={styles.categoryStrip}>
        {categoryTabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button 
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              style={{
                background: 'transparent', border: 'none', display: 'flex',
                flexDirection: 'column', alignItems: 'center', gap: '8px',
                paddingBottom: '12px', borderBottom: isActive ? '2px solid #222222' : '2px solid transparent',
                fontSize: '12px', fontWeight: 600, color: isActive ? '#222222' : '#717171',
                cursor: 'pointer', opacity: isActive ? 1 : 0.7, transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: '20px' }}>{tab.icon}</span>
              <span style={{ whiteSpace: 'nowrap' }}>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <main style={styles.mainContent}>
        {searchQuery && (
          <div style={{ fontFamily: 'system-ui, sans-serif', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span>Showing results for "{searchQuery}"</span>
            <button 
              onClick={() => setSearchQuery("")}
              style={{ border: '1px solid #dddddd', borderRadius: '20px', padding: '4px 12px', cursor: 'pointer', background: 'none' }}
            >
              Clear filter
            </button>
          </div>
        )}

        {filteredProperties.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, columnGap: '24px', rowGap: '40px' }}>
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', color: '#717171', padding: '80px 0' }}>
            <h3>No results matching your query found.</h3>
            <p>Try searching another region or change filters.</p>
          </div>
        )}
      </main>

      {isSearchOpen && (
        <SearchModal 
          onClose={() => setIsSearchOpen(false)} 
          onSearchSubmit={(val) => setSearchQuery(val)}
        />
      )}
    </div>
  );
}