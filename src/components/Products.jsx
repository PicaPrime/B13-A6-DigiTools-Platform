import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

const Products = ({ cartCount = 0, onBuy }) => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'

  // Runs once, after the first render: loads the JSON from the public folder.
  useEffect(() => {
    fetch('/products.json')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <section id="products" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1248px] px-6">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
          <h2 className="text-[34px] leading-tight font-extrabold text-[#101727] capitalize sm:text-5xl">
            Premium Digital Tools
          </h2>
          <p className="text-base leading-[22px] font-normal text-[#627382]">
            Choose from our curated collection of premium digital products designed
            <br className="hidden sm:inline" />
            to boost your productivity and creativity.
          </p>

          <div
            role="tablist"
            aria-label="Products and Cart Toggle"
            className="mt-2 inline-flex h-[58px] w-[248px] items-center rounded-full border border-[#F5F5F5] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="inline-flex h-[50px] flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-base font-bold text-white shadow-[0_3px_8px_rgba(97,7,236,0.3)] transition"
            >
              Products
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="inline-flex h-[50px] flex-1 items-center justify-center rounded-full text-base font-medium text-[#25065D] transition hover:bg-[#F7F8FC]"
            >
              Cart ({cartCount})
            </button>
          </div>
        </div>

        {status === 'loading' && (
          <p className="mt-10 text-center text-[#627382]">Loading products…</p>
        )}
        {status === 'error' && (
          <p className="mt-10 text-center text-red-600">Could not load products. Please try again.</p>
        )}
        {status === 'ready' && (
          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onBuy={onBuy} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
