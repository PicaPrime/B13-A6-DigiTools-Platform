import { Fragment } from 'react';

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '200+', label: 'Premium Tools' },
  { value: '4.9', label: 'Rating' },
];

const Stats = () => {
  return (
    <section
      aria-label="Platform Statistics"
      className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] py-[60px] text-white"
    >
      <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-7 px-6 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-6">
        {stats.map((stat, index) => (
          <Fragment key={stat.label}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="mx-auto h-px w-20 bg-white/25 sm:h-20 sm:w-px"
              ></div>
            )}
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-5xl leading-none font-extrabold sm:text-[60px]">{stat.value}</p>
              <p className="text-xl font-medium opacity-85 sm:text-2xl">{stat.label}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
};

export default Stats;
