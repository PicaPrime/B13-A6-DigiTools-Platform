import playIcon from '../assets/svg/play.svg';
import bannerImage from '../../assets/banner.png';
import AnnouncementBadge from './AnnouncementBadge';
import Button from './Button';

const Hero = () => {
  return (
    <section className="bg-white py-10 sm:py-16 lg:pt-[72px] lg:pb-[88px]">
      <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_500px] xl:gap-[60px]">
        <div>
          <AnnouncementBadge>New: AI-Powered Tools Available</AnnouncementBadge>

          <h1 className="mb-4 text-[42px] leading-12.5 font-extrabold tracking-[-0.02em] text-[#101727]/90 sm:text-[56px] sm:leading-16.5 xl:text-[72px] xl:leading-[84px]">
            Supercharge Your
            <br />
            Digital Workflow
          </h1>

          <p className="mb-8 max-w-[600px] text-base leading-relaxed font-normal text-[#627382] sm:text-lg sm:leading-[26px]">
            Access premium AI tools, design assets, templates, and productivity software—all in
            one place. Start creating faster today.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button href="#products" width="165px">
              Explore Products
            </Button>
            <Button
              href="#steps"
              variant="outline"
              width="157px"
              icon={<img src={playIcon} alt="" className="h-5 w-5" />}
            >
              Watch Demo
            </Button>
          </div>
        </div>

        <div className="mx-auto h-[360px] w-full max-w-[500px] overflow-hidden rounded-lg bg-gradient-to-b from-[#969696]/20 to-[#666666]/0 sm:h-[440px] lg:h-[540px] xl:h-[590px]">
          <img
            src={bannerImage}
            alt="Digital workflow interactive interface"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
