import './App.css';
import { Suspense, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Products from './components/Products';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  // The cart lives here because both the Navbar and the Products section need it.
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((items) =>
      items.some((item) => item.id === product.id) ? items : [...items, product],
    );
  };
  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));
  const checkout = () => setCart([]);

  return (
    <div className="bg-white text-[#101727]">
      <Navbar cartCount={cart.length} />
      <main>
        <Hero />
        <Stats />
        <ErrorBoundary
          fallback={
            <p className="py-20 text-center text-red-600">
              Could not load products. Please try again.
            </p>
          }
        >
          <Suspense
            fallback={
              <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            }
          >
            <Products
              cart={cart}
              onBuy={addToCart}
              onRemove={removeFromCart}
              onCheckout={checkout}
            />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;
