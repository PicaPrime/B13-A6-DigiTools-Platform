
import logoGradient from '../assets/svg/logo-gradient.svg';
import { GiHamburgerMenu } from 'react-icons/gi';
import { useState } from 'react';
import { CgShoppingCart } from 'react-icons/cg';

const Navbar = ({ cartCount = 0, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F2F2F2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-full max-w-[1248px] items-center justify-between gap-6 px-6 md:h-[92px]">
        <a href="/" aria-label="DigiTools Home" className="shrink-0">
          <img
            src={logoGradient}
            alt="DigiTools"
            className="h-8 w-[145px] object-contain md:h-10 md:w-[180px]"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-base font-semibold text-[#101727]/90">
            <li>
              <a href="#products" className="transition hover:text-[#4F39F6]">
                Products
              </a>
            </li>
            <li>
              <a href="#steps" className="transition hover:text-[#4F39F6]">
                Features
              </a>
            </li>
            <li>
              <a href="#pricing" className="transition hover:text-[#4F39F6]">
                Pricing
              </a>
            </li>
            <li>
              <a href="#cta" className="transition hover:text-[#4F39F6]">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#footer" className="transition hover:text-[#4F39F6]">
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#products"
            onClick={onCartClick}
            aria-label="View Cart"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#101727] transition hover:bg-gray-100"
          >
            <CgShoppingCart size={22}/>
            {/* <CgShoppingBag /> */}
            <span
              id="nav-cart-badge"
              className="absolute top-0 -right-0.5 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] px-1 text-[10px] leading-none font-bold text-white"
            >
              {cartCount}
            </span>
          </a>
          <a
            href="#pricing"
            className="px-1 py-2 text-base font-semibold text-[#101727]/90 transition hover:text-[#4F39F6]"
          >
            Login
          </a>
          <a
            href="#products"
            className="font-inter inline-flex h-11 min-w-[122px] items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] px-4.5 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#4F39F6]/25"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          id="mobile-menu-btn"
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#F2F2F2] text-[#101727] lg:hidden"
        >
          
          <GiHamburgerMenu />
        </button>
      </div>

      <div
        id="mobile-drawer"
        className={`${isOpen ? 'block' : 'hidden' } border-t border-[#F2F2F2] bg-white px-6 pt-4 pb-6 lg:hidden`}
        onClick={(e) => e.target.closest('a') && setIsOpen(false)}
      >
        <ul className="mb-4 flex flex-col gap-3.5 text-base font-semibold text-[#101727]">
          <li>
            <a href="#products" className="block">
              Products
            </a>
          </li>
          <li>
            <a href="#steps" className="block">
              Features
            </a>
          </li>
          <li>
            <a href="#pricing" className="block">
              Pricing
            </a>
          </li>
          <li>
            <a href="#cta" className="block">
              Testimonials
            </a>
          </li>
          <li>
            <a href="#footer" className="block">
              FAQ
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#products"
            onClick={onCartClick}
            className="inline-flex rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] p-[1.5px]"
          >
            <span className="inline-flex h-[41px] min-w-[108px] items-center justify-center rounded-full bg-white px-4 text-sm font-bold">
              <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
                Cart (<span id="mobile-cart-count">{cartCount}</span>)
              </span>
            </span>
          </a>
          <a
            href="#products"
            className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] px-4 text-base font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
