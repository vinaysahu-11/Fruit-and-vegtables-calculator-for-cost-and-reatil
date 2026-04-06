import React from 'react';

const ResultCard = ({ results }) => {
  if (!results || results.totalCost == 0) return null;

  return (
    <div className="card animate-slide-up" style={{ 
      animationDelay: '0.2s', 
      background: results.isLoss ? 'var(--danger-light)' : (results.isBestPrice ? 'var(--primary-light)' : 'var(--card-bg)'),
      border: results.isLoss ? '1px solid var(--danger)' : (results.isBestPrice ? '1px solid var(--primary)' : 'none')
    }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', color: results.isLoss ? 'var(--danger)' : 'var(--text-main)' }}>
        Calculation Result
      </h2>

      {results.warning && (
        <div style={{
          background: results.isLoss ? 'var(--danger)' : 'var(--warning)',
          color: results.isLoss ? 'white' : 'white',
          padding: '10px 14px',
          borderRadius: '8px',
          fontSize: '13px',
          fontWeight: '500',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '8px'
        }}>
          <span>⚠</span>
          <span>{results.warning}</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div style={{ background: 'white', padding: '12px', borderRadius: '12px', boxShadow: 'var(--shadow-soft)' }}>
          <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Total Cost</span>
          <span style={{ fontSize: '20px', fontWeight: '700' }}>₹{results.totalCost}</span>
        </div>
        <div style={{ background: 'white', padding: '12px', borderRadius: '12px', boxShadow: 'var(--shadow-soft)' }}>
          <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Expected Profit</span>
          <span style={{ fontSize: '20px', fontWeight: '700', color: results.isLoss ? 'var(--danger)' : 'var(--success)' }}>
            ₹{results.expectedProfit}
          </span>
        </div>
      </div>

      <div style={{ 
        background: results.isLoss ? 'rgba(239, 68, 68, 0.1)' : 'var(--primary)', 
        color: results.isLoss ? 'var(--danger)' : 'white',
        padding: '20px', 
        borderRadius: '12px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {results.isBestPrice && (
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            background: 'white',
            color: 'var(--primary)',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: '700',
            textTransform: 'uppercase'
          }}>
            Best Price
          </div>
        )}
        <span style={{ display: 'block', fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>
          Suggested Selling Price
        </span>
        <span style={{ fontSize: '36px', fontWeight: '800' }}>
          ₹{results.suggestedPrice}
        </span>
        <span style={{ display: 'block', fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>
          Profit Margin: {results.profitMargin}%
        </span>
      </div>
    </div>
  );
};

export default ResultCard;
