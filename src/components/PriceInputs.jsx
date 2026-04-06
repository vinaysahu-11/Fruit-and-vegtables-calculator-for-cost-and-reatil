import React from 'react';

const PriceInputs = ({ inputs, setInputs }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSuggestTransport = () => {
    setInputs(prev => ({ ...prev, transportCost: "3" }));
  };

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Price Details</h2>
      
      <div style={{ display: 'grid', gap: '16px' }}>
        <div>
          <label>Cost Price (₹ per kg) *</label>
          <input 
            type="number" 
            name="costPrice" 
            value={inputs.costPrice} 
            onChange={handleChange} 
            placeholder="e.g. 20"
            min="0"
          />
        </div>

        <div>
          <label>Retail Price (₹ per kg) *</label>
          <input 
            type="number" 
            name="retailPrice" 
            value={inputs.retailPrice} 
            onChange={handleChange} 
            placeholder="e.g. 30"
            min="0"
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ marginBottom: '0' }}>Transport Cost (₹ per kg)</label>
            <button 
              onClick={handleSuggestTransport}
              style={{
                background: 'var(--primary-light)',
                color: 'var(--primary-dark)',
                border: 'none',
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Suggest ₹3
            </button>
          </div>
          <input 
            type="number" 
            name="transportCost" 
            value={inputs.transportCost} 
            onChange={handleChange} 
            placeholder="Optional"
            min="0"
            style={{ marginTop: '6px' }}
          />
        </div>

        <div>
          <label>Handling Charges (₹ per kg)</label>
          <input 
            type="number" 
            name="handlingCost" 
            value={inputs.handlingCost} 
            onChange={handleChange} 
            placeholder="Optional"
            min="0"
          />
        </div>
      </div>
    </div>
  );
};

export default PriceInputs;
