import React, { useState } from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 md:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3 text-text-primary"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              stroke="currentColor"
              strokeWidth="1.5"
            />

            <path
              d="M9 26.5V10.5C9 7.73858 11.2386 5.5 14 5.5C16.7614 5.5 19 7.73858 19 10.5V26.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>

          <span className="font-heading text-xl font-medium tracking-tight sm:text-2xl">
            Havenly Spaces
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `border-b pb-1 text-sm font-medium transition-colors duration-200 lg:text-base ${
                  isActive
                    ? "border-primary text-text-primary"
                    : "border-transparent text-text-secondary hover:text-text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="hidden items-center justify-center border border-primary bg-primary px-5 py-3 text-sm font-medium text-text-white transition-colors duration-200 hover:border-text-secondary hover:bg-text-secondary sm:inline-flex"
        >
          Book a Consultation
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-outline-variant bg-surface-container-lowest text-text-primary transition-colors hover:bg-surface-container md:hidden"
        >
          <span className="material-symbols-outlined text-2xl">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-outline-variant bg-surface transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-2 flex items-center justify-center border border-primary bg-primary px-5 py-3 text-sm font-medium text-text-white transition-colors hover:bg-text-secondary"
          >
            Book a Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
