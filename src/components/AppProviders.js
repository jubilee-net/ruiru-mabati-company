'use client';

import { CartProvider } from './CartContext';
import CartDrawer from './CartDrawer';
import { NumbersProvider } from './NumbersContext';

export default function AppProviders({ children, whatsappNumbers = [], callNumbers = [], siteUrl }) {
  return (
    <NumbersProvider whatsapp={whatsappNumbers} call={callNumbers}>
      <CartProvider>
        {children}
        <CartDrawer whatsappNumbers={whatsappNumbers} siteUrl={siteUrl} />
      </CartProvider>
    </NumbersProvider>
  );
}
