export default function Navbar() {
  return (
    <header className="fixed top-6 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC801] text-black font-bold">
            AI
          </div>

          <div>
            <h1 className="text-lg font-semibold">DataAuto</h1>
          </div>
        </div>

        {/* Navigation */}

        <ul className="hidden gap-10 text-sm text-[#D9E8E2] md:flex">
          <li className="cursor-pointer transition hover:text-white">
            Features
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Pricing
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Resources
          </li>

          <li className="cursor-pointer transition hover:text-white">
            About
          </li>
        </ul>

        {/* Buttons */}

        <div className="hidden items-center gap-4 md:flex">
          <button className="text-sm text-[#D9E8E2] transition hover:text-white">
            Sign In
          </button>

          <button className="rounded-full bg-[#FFC801] px-6 py-3 font-medium text-black transition duration-300 hover:scale-105">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}