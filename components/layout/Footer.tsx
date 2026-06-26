export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#114C5A]">

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-10 py-10">

        <div>

          <h2 className="text-2xl font-bold text-white">
            DataAuto
          </h2>

          <p className="mt-3 text-[#D9E8E2]">
            Enterprise AI Automation Platform
          </p>

        </div>

        <div className="flex gap-10 text-[#D9E8E2]">

          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Resources</a>
          <a href="#">About</a>

        </div>

      </div>

    </footer>
  );
}