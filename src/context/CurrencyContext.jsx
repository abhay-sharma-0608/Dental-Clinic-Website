import { createContext, useContext, useState, useMemo } from 'react';

const CurrencyContext = createContext(null);

// Approximate, clearly-labelled conversion for display purposes only.
const RATE_INR_TO_USD = 1 / 86;

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('INR');

  const value = useMemo(() => ({
    currency,
    toggleCurrency: () => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR')),
    setCurrency,
    format: (inrAmount) => {
      if (currency === 'USD') {
        const usd = Math.round(inrAmount * RATE_INR_TO_USD / 5) * 5;
        return `$${usd.toLocaleString('en-US')}`;
      }
      return `₹${inrAmount.toLocaleString('en-IN')}`;
    },
  }), [currency]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
