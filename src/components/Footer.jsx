import logoWhite from '../assets/svg/logo-white.svg';
import instagramIcon from '../assets/svg/icon-instagram.svg';
import facebookIcon from '../assets/svg/icon-facebook.svg';
import xIcon from '../assets/svg/icon-x.svg';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#steps' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Templates', href: '#products' },
      { label: 'Integrations', href: '#products' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#cta' },
      { label: 'Blog', href: '#cta' },
      { label: 'Careers', href: '#cta' },
      { label: 'Press', href: '#cta' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#steps' },
      { label: 'Help Center', href: '#steps' },
      { label: 'Community', href: '#cta' },
      { label: 'Contact', href: '#footer' },
    ],
  },
];

const socials = [
  { label: 'Instagram', icon: instagramIcon },
  { label: 'Facebook', icon: facebookIcon },
  { label: 'X', icon: xIcon },
];

const legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookies'];

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#101727] pt-[72px] pb-[30px] text-white lg:pt-[120px]">
      <div className="mx-auto w-full max-w-[1248px] px-6">
        <div className="mb-12 grid grid-cols-1 justify-between gap-10 md:grid-cols-2 lg:mb-20 lg:grid-cols-[350px_repeat(3,minmax(110px,1fr))_auto]">
          <div className="flex flex-col gap-4">
            <img src={logoWhite} alt="DigiTools" className="h-10 w-[180px] object-contain" />
            <p className="text-base leading-6 opacity-80">
              Premium digital tools for creators, professionals, and businesses. Work smarter with
              our suite of powerful tools.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-xl leading-7 font-bold">{column.title}</h4>
              <ul className="flex flex-col gap-4 text-base leading-6">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="opacity-80 transition hover:opacity-100">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 text-xl leading-7 font-bold">Social Links</h4>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href="#footer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:-translate-y-0.5"
                >
                  <img src={social.icon} alt="" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-[30px] text-base leading-6 text-[#FAFAFA]/50">
          <p>© 2026 Digitools. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-8">
            {legalLinks.map((label) => (
              <a key={label} href="#footer" className="transition hover:text-[#FAFAFA]/85">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
