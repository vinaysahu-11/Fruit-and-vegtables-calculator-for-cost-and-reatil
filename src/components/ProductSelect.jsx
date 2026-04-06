import React, { useState } from 'react';
import productsData from '../data/products.json';

const ProductSelect = ({ onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = productsData.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (product) => {
    setSelectedProduct(product);
    setSearchTerm('');
    setIsOpen(false);
    onSelect(product);
  };

  return (
    <div className="card animate-fade-in" style={{ position: 'relative', zIndex: 10 }}>
      <label>Select Product</label>
      <div 
        style={{
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          padding: '12px 14px',
          background: 'var(--card-bg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ fontWeight: selectedProduct ? '600' : '400', color: selectedProduct ? 'var(--text-main)' : 'var(--text-muted)' }}>
          {selectedProduct ? selectedProduct.name : 'Search Vegetables & Fruits...'}
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '8px',
          background: 'var(--card-bg)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-float)',
          border: '1px solid var(--border-color)',
          maxHeight: '200px',
          overflowY: 'auto',
          zIndex: 20
        }}>
          <div style={{ padding: '10px' }}>
            <input 
              type="text" 
              placeholder="Type to search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ marginBottom: '10px' }}
              onClick={(e) => e.stopPropagation()} // prevent closing
            />
            {filteredProducts.length === 0 ? (
               <p style={{textAlign: 'center', color: 'var(--text-muted)', padding:'10px'}}>No products found.</p>
            ) : (
                filteredProducts.map(p => (
                <div 
                  key={p.id}
                  onClick={() => handleSelect(p)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '4px',
                    background: selectedProduct?.id === p.id ? 'var(--primary-light)' : 'transparent'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'var(--primary-light)'}
                  onMouseOut={(e) => e.currentTarget.style.background = selectedProduct?.id === p.id ? 'var(--primary-light)' : 'transparent'}
                >
                  <div>
                    <span style={{ fontWeight: '600', display: 'block' }}>{p.name}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{p.category}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: 'var(--primary)' }}>₹{p.avg_price}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Avg. Mandi</span>
                  </div>
                </div>
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSelect;
