import Button from './Button';

// Vite turns every SVG in this folder into a URL we can look up by file name.
// (The JSON only stores the file name, e.g. "product-ai-writing.svg".)
const icons = import.meta.glob('../assets/svg/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});
const getIcon = (fileName) => icons[`../assets/svg/${fileName}`];

const TAG_STYLES = {
  'best-seller': 'bg-[#FEF3C6] text-[#BB4D00]',
  popular: 'bg-[#E1E7FF]',
  new: 'bg-[#DBFCE7] text-[#0A883E]',
};

const PERIOD_LABELS = {
  monthly: '/mo',
  yearly: '/yr',
  'one-time': '/one-time',
};

const ProductCard = ({ product, onBuy }) => {
  const { name, description, price, period, tag, tagType, features, icon } = product;

  return (
    <article className="relative flex flex-col gap-4 rounded-2xl border-2 border-[#F2F2F2] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#E4E0FF] hover:shadow-xl hover:shadow-[#101727]/5">
      <TagBadge type={tagType}>{tag}</TagBadge>

      <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-[#F2F2F2] bg-white">
        <img src={getIcon(icon)} alt={`${name} icon`} className="h-8 w-8 object-contain" />
      </div>

      <h3 className="text-2xl leading-snug font-bold text-[#101727]">{name}</h3>
      <p className="min-h-[40px] text-base leading-5 font-normal text-[#627382]">{description}</p>

      <p className="text-2xl leading-[33px] font-bold text-[#101727]">
        ${price}
        <span className="text-base font-normal text-[#627382]">{PERIOD_LABELS[period]}</span>
      </p>

      <ul className="flex flex-1 flex-col gap-2">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-base leading-5 font-medium text-[#627382]"
          >
            <img src={getIcon('check-green.svg')} alt="" className="h-5 w-5 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <Button className="mt-auto w-full cursor-pointer" onClick={() => onBuy?.(product)}>
        Buy Now
      </Button>
    </article>
  );
};

const TagBadge = ({ type, children }) => {
  // The "popular" style paints the text with a gradient, so the pill and the text
  // need different classes.
  const isPopular = type === 'popular';

  return (
    <span
      className={`absolute top-2.5 right-2.5 inline-flex h-[31px] items-center justify-center rounded-full px-3 text-sm font-medium ${
        TAG_STYLES[type]
      }`}
    >
      {isPopular ? (
        <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
          {children}
        </span>
      ) : (
        children
      )}
    </span>
  );
};

export default ProductCard;
