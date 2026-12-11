import getIcon from '../utils/getIcon';
import Button from './Button';
import CartItem from './CartItem';

const Cart = ({ items, onRemove, onCheckout, onBrowse }) => {
  // The total is calculated from the items, so it doesn't need its own state.
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mt-10 flex flex-col gap-6 rounded-2xl border-2 border-[#F2F2F2] bg-white p-5 sm:p-10">
      <h3 className="text-2xl leading-snug font-bold text-[#101727]">Your Cart</h3>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3.5 rounded-2xl bg-[#F9FAFC] px-5 py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F2F2F2] bg-white">
            <img src={getIcon('shopping-cart.svg')} alt="" className="h-6 w-6 opacity-70" />
          </div>
          <h4 className="text-xl font-bold text-[#101727]">Your cart is empty</h4>
          <p className="max-w-[380px] text-[15px] text-[#627382]">
            Explore our curated collection of digital tools and add items to your cart.
          </p>
          <Button className="mt-1.5 cursor-pointer" onClick={onBrowse}>
            Browse Products
          </Button>
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} onRemove={onRemove} />
            ))}
          </ul>

          <div className="flex items-center justify-between gap-6 pt-1">
            <span className="text-base font-normal text-[#627382]">Total:</span>
            <span className="text-2xl font-bold text-[#101727]">${total}</span>
          </div>

          <Button className="w-full cursor-pointer" onClick={onCheckout}>
            Proceed To Checkout
          </Button>
        </>
      )}
    </div>
  );
};

export default Cart;
