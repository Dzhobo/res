import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Banquet from './components/Banquet';
import Bar from './components/Bar';
import Menu, { type MenuItem } from './components/Menu';
import Footer from './components/Footer';
import Cart from './components/Cart';

interface CartItem extends MenuItem {
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  const handleAddToCart = (item: MenuItem) => {
    setAddedIds((prev) => new Set(prev).add(item.id));
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleIncrease = (id: number) => {
    setCartItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, quantity: i.quantity + 1 } : i)
    );
  };

  const handleDecrease = (id: number) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      if (item.quantity === 1) {
        setAddedIds((ids) => {
          const next = new Set(ids);
          next.delete(id);
          return next;
        });
        return prev.filter((i) => i.id !== id);
      }
      return prev.map((i) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  const handleRemove = (id: number) => {
    setAddedIds((ids) => {
      const next = new Set(ids);
      next.delete(id);
      return next;
    });
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <Hero />
      <Menu onAddToCart={handleAddToCart} addedIds={addedIds} />
      <Banquet />
      <Bar />
      <Footer />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
      />
    </div>
  );
}
