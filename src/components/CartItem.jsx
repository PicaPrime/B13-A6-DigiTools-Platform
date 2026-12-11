import getIcon from '../utils/getIcon';

const CartItem = ({ item, onRemove }) => {
  

  return (
    <li className="flex min-h-[100px] items-center gap-3 rounded-2xl bg-[#F9FAFC] p-4 sm:gap-4 sm:p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F2F2F2] bg-white sm:h-[60px] sm:w-[60px]">
        <img
          src={getIcon(item.icon)}
          alt={`${item.name} icon`}
          className="h-[26px] w-[26px] object-contain sm:h-8 sm:w-8"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h4 className="text-[17px] leading-snug font-semibold text-[#101727] sm:text-xl">
          {item.name}
        </h4>
        <p className="text-base leading-5 font-medium text-[#627382]">${item.price}</p>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="cursor-pointer rounded-lg px-3 py-2 text-base font-bold text-[#FF3980] transition hover:bg-[#FF3980]/10"
      >
        Remove
      </button>
    </li>
  );
};

export default CartItem;
