import { use } from 'react';
import Cart from './Cart';
import ProductCard from './ProductCard';

const TAB_BASE =
  'inline-flex h-[50px] flex-1 cursor-pointer items-center justify-center rounded-full text-base transition';
const TAB_ACTIVE =
  'bg-gradient-to-r from-[#4F39F6] to-[#9514FA] font-bold text-white shadow-[0_3px_8px_rgba(97,7,236,0.3)]';
const TAB_INACTIVE = 'font-medium text-[#25065D] hover:bg-[#F7F8FC]';

// The promise must live OUTSIDE the component. If it were created inside, every
// render would start a new fetch, and `use` would suspend forever.
const productsPromise = fetch('/products.json').then((response) => {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
});

// `use(promise)` pauses this component until the promise resolves.
// While it waits, the nearest <Suspense> above it (in App.jsx) shows its fallback.
const Products = ({ cart, activeTab, onTabChange, onBuy, onRemove, onCheckout }) => {
  const products = use(productsPromise);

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
              aria-selected={activeTab === 'products'}
              onClick={() => onTabChange('products')}
              className={`${TAB_BASE} ${activeTab === 'products' ? TAB_ACTIVE : TAB_INACTIVE}`}
            >
              Products
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cart'}
              onClick={() => onTabChange('cart')}
              className={`${TAB_BASE} ${activeTab === 'cart' ? TAB_ACTIVE : TAB_INACTIVE}`}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {activeTab === 'products' ? (
          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isInCart={cart.some((item) => item.id === product.id)}
                onBuy={onBuy}
              />
            ))}
          </div>
        ) : (
          <Cart
            items={cart}
            onRemove={onRemove}
            onCheckout={onCheckout}
            onBrowse={() => onTabChange('products')}
          />
        )}
      </div>
    </section>
  );
};

export default Products;
