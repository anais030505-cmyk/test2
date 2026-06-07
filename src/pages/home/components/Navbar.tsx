import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '브랜드', href: '#brand' },
    { label: '제품', href: '#product' },
    { label: '특장점', href: '#features' },
    { label: '사용법', href: '#usage' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background-50/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#"
            className={`text-xl md:text-2xl font-heading font-semibold tracking-wider transition-colors duration-300 ${
              scrolled ? 'text-foreground-900' : 'text-white'
            }`}
          >
            SLOWÉL
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
                  scrolled
                    ? 'text-foreground-700 hover:text-primary-500'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#cta"
              className={`inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-300 ${
                scrolled
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'border border-white/40 text-white hover:bg-white/10'
              }`}
            >
              경험하기
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-300 ${
              scrolled ? 'text-foreground-900' : 'text-white'
            }`}
            aria-label="메뉴 열기"
          >
            <i className={`ri-${mobileOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background-50 border-t border-background-200">
          <div className="section-container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-foreground-700 text-base font-medium py-3 hover:text-primary-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 text-center text-base"
            >
              경험하기
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}