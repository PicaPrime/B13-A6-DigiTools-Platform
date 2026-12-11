import userIcon from '../assets/svg/step-user.svg';
import packageIcon from '../assets/svg/step-package.svg';
import rocketIcon from '../assets/svg/step-rocket.svg';

// Same idea as Stats.jsx: keep the content in an array and let .map() build the cards.
const steps = [
  {
    number: '01',
    icon: userIcon,
    title: 'Create Account',
    description: 'Sign up for free in seconds. No credit card required to get started.',
  },
  {
    number: '02',
    icon: packageIcon,
    title: 'Choose Products',
    description: 'Browse our catalog and select the tools that fit your needs.',
  },
  {
    number: '03',
    icon: rocketIcon,
    title: 'Start Creating',
    description: 'Download and start using your premium tools immediately.',
  },
];

const Steps = () => {
  return (
    <section id="steps" className="bg-[#F9FAFC] py-[72px] lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1248px] px-6">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
          <h2 className="text-[34px] leading-tight font-extrabold text-[#101727] capitalize sm:text-5xl">
            Get Started in 3 Steps
          </h2>
          <p className="text-base leading-[22px] font-normal text-[#627382]">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="relative flex min-h-[380px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-[#F1F1F1] bg-white p-6 text-center"
            >
              <span className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-sm font-bold text-white">
                {step.number}
              </span>
              <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6]/10 to-[#9514FA]/10">
                <img src={step.icon} alt="" className="h-[60px] w-[60px]" />
              </div>
              <h3 className="text-2xl font-bold text-[#101727]">{step.title}</h3>
              <p className="max-w-[300px] text-base leading-5 font-normal text-balance text-[#627382]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
