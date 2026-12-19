import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#EADAE5] bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-[#6E5A79] sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 {PORTFOLIO_PROFILE.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#about" className="transition-colors hover:text-[#3B174D]">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-[#3B174D]">
            Skills
          </a>
          <a href="#work" className="transition-colors hover:text-[#3B174D]">
            Work
          </a>
          <a href="#booking" className="transition-colors hover:text-[#3B174D]">
            Book
          </a>
          <a href="#contact" className="transition-colors hover:text-[#3B174D]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
