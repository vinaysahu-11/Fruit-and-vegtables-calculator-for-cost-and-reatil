import React from 'react';

const Header = () => {
  return (
    <div style={{
      background: 'var(--primary)',
      padding: '20px',
      color: 'white',
      borderBottomLeftRadius: '24px',
      borderBottomRightRadius: '24px',
      marginBottom: '20px',
      boxShadow: 'var(--shadow-soft)',
      position: 'relative'
    }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>Kisan Sahayk</h1>
      <p style={{ fontSize: '14px', color: 'var(--primary-light)', fontWeight: '500' }}>
        Retail & Cost Price Calculator
      </p>
    </div>
  );
};

export default Header;
