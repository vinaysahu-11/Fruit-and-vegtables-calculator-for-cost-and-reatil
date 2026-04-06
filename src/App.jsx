import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import ProductSelect from './components/ProductSelect';
import PriceInputs from './components/PriceInputs';
import ResultCard from './components/ResultCard';
import LiveMandi from './components/LiveMandi';
import { calculateSmartPrice } from './components/SmartPriceEngine';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [inputs, setInputs] = useState({
    costPrice: '',
    retailPrice: '',
    transportCost: '',
    handlingCost: ''
  });

  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Debounced input calculation
  useEffect(() => {
    setIsCalculating(true);
    const timeoutId = setTimeout(() => {
      if (inputs.costPrice || inputs.retailPrice) {
        const calculated = calculateSmartPrice(inputs);
        setResults(calculated);
      } else {
        setResults(null);
      }
      setIsCalculating(false);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [inputs]);

  // When a product is selected, we can prefill cost/retail if we wanted to
  // For now, we just clear/reset or keep inputs
  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  const handleFinalize = () => {
    if (!results || results.totalCost == 0) {
      alert("Please enter valid prices to calculate first.");
      return;
    }
    alert(`Price finalized for ${selectedProduct ? selectedProduct.name : 'Unknown Product'}: ₹${results.suggestedPrice}/kg`);
  };

  return (
    <>
      <Header />
      
      <main style={{ padding: '0 20px', paddingBottom: '20px' }}>
        <ProductSelect onSelect={handleProductSelect} />
        
        <PriceInputs inputs={inputs} setInputs={setInputs} />
        
        {isCalculating ? (
           <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>
             Calculating...
           </div>
        ) : (
           <ResultCard results={results} />
        )}

        <LiveMandi selectedProduct={selectedProduct} />
      </main>

      <div className="sticky-bottom" style={{ boxShadow: '0 -4px 6px -1px rgba(0,0,0,0.05)' }}>
        <button 
          className="btn-primary" 
          onClick={handleFinalize}
        >
          Finalize Price
        </button>
      </div>
    </>
  );
}

export default App;
