const CallToAction = () => {
  return (
    <section
      id="cta"
      className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] py-[72px] text-center text-white lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className="text-[32px] leading-tight font-extrabold capitalize sm:text-[40px]">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-base leading-6 font-normal text-balance opacity-90">
            Join thousands of professionals who are already using Digitools to work smarter. Start
            your free trial today.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#products"
              className="inline-flex h-[52px] min-w-[163px] items-center justify-center rounded-full bg-white px-6 text-base font-semibold transition hover:-translate-y-0.5"
            >
              <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
                Explore Products
              </span>
            </a>
            <a
              href="#pricing"
              className="inline-flex h-[52px] min-w-[163px] items-center justify-center rounded-full border border-white px-6 text-base font-semibold text-white transition hover:bg-white/10"
            >
              View Pricing
            </a>
          </div>
          <p className="text-base leading-5 font-normal opacity-85">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
