import checkGreen from '../assets/svg/check-green.svg';
import checkWhite from '../assets/svg/check-white.svg';
import Button from './Button';

const plans = [
  {
    name: 'Starter',
    tagline: 'Perfect for getting started',
    price: 0,
    features: [
      'Access to 10 free tools',
      'Basic templates',
      'Community support',
      '1 project per month',
    ],
    cta: 'Get Started Free',
    href: '#products',
  },
  {
    name: 'Pro',
    tagline: 'Best for professionals',
    price: 29,
    features: [
      'Access to all premium tools',
      'Unlimited templates',
      'Priority support',
      'Unlimited projects',
      'Cloud sync',
      'Advanced analytics',
    ],
    cta: 'Start Pro Trial',
    href: '#products',
    popular: true,
  },
  {
    name: 'Enterprise',
    tagline: 'For teams and businesses',
    price: 99,
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Custom branding',
    ],
    cta: 'Contact Sales',
    href: '#footer',
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1248px] px-6">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
          <h2 className="text-[34px] leading-tight font-extrabold text-[#101727] capitalize sm:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base leading-[22px] font-normal text-[#627382]">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

// The "popular" plan has the same layout as the others, only the colours differ.
const PlanCard = ({ plan }) => {
  const { name, tagline, price, features, cta, href, popular } = plan;
  const strong = popular ? 'text-white' : 'text-[#101727]';
  const muted = popular ? 'text-white' : 'text-[#627382]';

  return (
    <article
      className={`relative flex min-h-[448px] flex-col gap-6 rounded-2xl p-6 ${
        popular
          ? 'bg-gradient-to-r from-[#4F39F6] to-[#9514FA]'
          : 'border-2 border-[#F2F2F2] bg-[#F9FAFC]'
      }`}
    >
      {popular && (
        <span className="absolute -top-4 left-1/2 inline-flex h-[31px] -translate-x-1/2 items-center justify-center rounded-full bg-[#FEF3C6] px-3.5 text-sm font-medium whitespace-nowrap text-[#BB4D00]">
          Most Popular
        </span>
      )}

      <div className="flex flex-col gap-2">
        <h3 className={`text-2xl font-bold ${strong}`}>{name}</h3>
        <p className={`text-base leading-5 font-normal ${muted}`}>{tagline}</p>
      </div>

      <p className={`text-[40px] leading-[55px] font-bold ${strong}`}>
        ${price}
        <span className={`text-xl font-normal ${muted}`}>/month</span>
      </p>

      <ul className="flex flex-1 flex-col gap-2">
        {features.map((feature) => (
          <li key={feature} className={`flex items-center gap-2 text-base leading-5 font-medium ${muted}`}>
            <img src={popular ? checkWhite : checkGreen} alt="" className="h-5 w-5 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {popular ? (
        <a
          href={href}
          className="mt-auto inline-flex h-[52px] w-full items-center justify-center rounded-full bg-white text-base font-bold transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#101727]/20"
        >
          <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
            {cta}
          </span>
        </a>
      ) : (
        <Button href={href} className="mt-auto w-full">
          {cta}
        </Button>
      )}
    </article>
  );
};

export default Pricing;
