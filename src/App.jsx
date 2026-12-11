import './App.css';
import { Suspense, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Products from './components/Products';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  // The cart lives here because both the Navbar and the Products section need it.
  const [cart, setCart] = useState([]);
  // Which tab is open. It lives here so the Navbar's cart icon can switch it too.
  const [activeTab, setActiveTab] = useState('products');

  const addToCart = (product) => {
    if (cart.some((item) => item.id === product.id)) {
      toast.info(`${product.name} is already in your cart`);
      return;
    }
    setCart((items) => [...items, product]);
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (id) => {
    const removed = cart.find((item) => item.id === id);
    setCart((items) => items.filter((item) => item.id !== id));
    toast.error(`${removed?.name ?? 'Item'} removed from cart`);
  };

  const checkout = () => {
    setCart([]);
    toast.success('Checkout complete!');
  };

  return (
    <div className="bg-white text-[#101727]">
      <Navbar cartCount={cart.length} onCartClick={() => setActiveTab('cart')} />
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
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onBuy={addToCart}
              onRemove={removeFromCart}
              onCheckout={checkout}
            />
          </Suspense>
        </ErrorBoundary>
        <Steps />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default App;
