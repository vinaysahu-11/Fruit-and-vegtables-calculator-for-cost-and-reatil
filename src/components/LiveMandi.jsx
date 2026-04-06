import React, { useState } from 'react';

const LiveMandi = ({ selectedProduct }) => {
  const [address, setAddress] = useState('');
  const [mandiData, setMandiData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchMandi = () => {
    if (!address || !selectedProduct) return;
    
    setIsLoading(true);
    
    // Simulate API fetch based on address
    setTimeout(() => {
      const basePrice = selectedProduct.avg_price;
      // Randomize slightly between 0.8x and 1.2x
      const fluctuation = 0.8 + Math.random() * 0.4;
      const todayPrice = (basePrice * fluctuation).toFixed(2);
      const yesterdayPrice = (basePrice * (fluctuation * 1.05)).toFixed(2); // Mock yesterday price

      setMandiData({
        market: `${address.split(',')[0]} Main Mandi`,
        price: todayPrice,
        yesterday: yesterdayPrice,
        trend: todayPrice > yesterdayPrice ? 'up' : 'down'
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.3s', marginBottom: '80px' }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%', display: 'inline-block', animation: 'fadeIn 1s infinite alternate' }}></span>
        Live Mandi Rates
      </h2>

      {!selectedProduct ? (
        <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Select a product above to check live rates.</p>
      ) : (
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <input 
              type="text" 
              placeholder="Enter your location/mandi..." 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ flex: 1 }}
            />
            <button 
              onClick={handleFetchMandi}
              disabled={isLoading || !address}
              style={{
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                padding: '0 16px',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: (isLoading || !address) ? 'not-allowed' : 'pointer',
                opacity: (isLoading || !address) ? 0.7 : 1
              }}
            >
              Check
            </button>
          </div>

          {isLoading && (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-muted)' }}>
              Fetching latest rates...
            </div>
          )}

          {mandiData && !isLoading && (
            <div style={{ 
              background: 'var(--bg-color)', 
              padding: '16px', 
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }} className="animate-fade-in">
              <div>
                <span style={{ display: 'block', fontSize: '14px', fontWeight: '600' }}>{selectedProduct.name}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{mandiData.market}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '18px', fontWeight: '700' }}>₹{mandiData.price}/kg</span>
                <span style={{ 
                  fontSize: '12px', 
                  color: mandiData.trend === 'down' ? 'var(--success)' : 'var(--danger)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: '4px'
                }}>
                  {mandiData.trend === 'down' ? '▼' : '▲'} vs y'day (₹{mandiData.yesterday})
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LiveMandi;
