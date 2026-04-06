/**
 * Calculate the totals, recommended selling price, profit, and warnings.
 * Rules:
 * Step 1: Total Cost = Cost Price + Transport + Handling
 * Step 2: Dynamic Margin based on Retail Price & Total Cost.
 * Step 3: No loss mode enforcer. Returns minimum required pricing.
 */

export const calculateSmartPrice = (inputs) => {
  const cost = parseFloat(inputs.costPrice) || 0;
  const retail = parseFloat(inputs.retailPrice) || 0;
  const transport = parseFloat(inputs.transportCost) || 0;
  const handling = parseFloat(inputs.handlingCost) || 0;

  const totalCost = cost + transport + handling;
  
  if (totalCost === 0) {
    return {
      totalCost: 0,
      suggestedPrice: 0,
      expectedProfit: 0,
      profitMargin: 0,
      isLoss: false,
      warning: '',
      isBestPrice: false
    };
  }

  // Find a dynamic margin based on retail price and total cost.
  // Generally, if retail looks high vs total cost, apply a competitive margin (5% - 15%) drop from Retail to win customers.
  
  let suggestedPrice = retail;
  let isLoss = false;
  let warning = '';
  let isBestPrice = false;

  // Let's determine suggested price based on competitive margin
  const potentialProfit = retail - totalCost;
  
  if (potentialProfit > 0) {
    const profitPercent = (potentialProfit / totalCost) * 100;
    
    // If the retail gives a huge margin (> 20%), let's suggest a 10% lower price for faster selling.
    if (profitPercent > 20) {
      suggestedPrice = retail * 0.90; // Drop by 10%
      isBestPrice = true;
    } else if (profitPercent > 10) {
       // Reasonable margin
      suggestedPrice = retail;
    } else {
       // Margin between 0 and 10, keep retail
      suggestedPrice = retail;
    }
  }

  // STEP 3: Ensure minimum profit threshold or no-loss mode.
  // For retail, minimum profit expected is 5% over total cost.
  const minimumPrice = totalCost * 1.05;

  if (suggestedPrice < minimumPrice) {
    if (retail < totalCost) {
      // User typed a retail price that is a LOSS!
      suggestedPrice = totalCost; // No loss mode
      isLoss = true;
      warning = "Retail price is below total cost. Suggested price set to break-even.";
    } else {
      suggestedPrice = minimumPrice;
      warning = "Adjusted suggested price to ensure minimum 5% margin.";
    }
    isBestPrice = false;
  }

  // Final formatting
  const expectedProfit = suggestedPrice - totalCost;
  const profitMargin = totalCost > 0 ? (expectedProfit / totalCost) * 100 : 0;

  return {
    totalCost: totalCost.toFixed(2),
    suggestedPrice: suggestedPrice.toFixed(2),
    expectedProfit: expectedProfit.toFixed(2),
    profitMargin: profitMargin.toFixed(2),
    isLoss,
    warning,
    isBestPrice
  };
};
