'use client';

import { createContext, useContext } from 'react';

const NumbersContext = createContext({ whatsapp: [], call: [] });

export function NumbersProvider({ whatsapp = [], call = [], children }) {
  return <NumbersContext.Provider value={{ whatsapp, call }}>{children}</NumbersContext.Provider>;
}

export function useNumbers() {
  return useContext(NumbersContext);
}
