import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Products from './components/Products';

const App = () => {
  return (
    <div className="bg-white text-[#101727]">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Products />
      </main>
    </div>
  );
};

export default App;
