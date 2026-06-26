type Props = {
  title: string;
  price: string;
  highlight?: boolean;
};

export default function PricingCard({
  title,
  price,
  highlight = false,
}: Props) {
  return (
    <div
      className={`
      relative rounded-[30px]
      border
      p-10
      transition-all
      duration-300
      hover:-translate-y-2

      ${
        highlight
          ? "border-[#FFC801] bg-[#114C5A] shadow-[0_0_40px_rgba(255,200,1,.15)]"
          : "border-white/10 bg-[#114C5A]"
      }
    `}
    >
      {highlight && (
        <span className="absolute right-8 top-8 rounded-full bg-[#FFC801] px-4 py-1 text-xs font-semibold text-black">
          Most Popular
        </span>
      )}

      <h3 className="text-3xl font-bold text-[#F1F6F4]">{title}</h3>

      <div className="mt-8">

        <span className="text-6xl font-bold text-[#FFC801]">
          {price}
        </span>

        <span className="ml-2 text-[#D9E8E2]">/month</span>

      </div>

      <ul className="mt-10 space-y-5 text-[#D9E8E2]">
        <li>✔ Unlimited Automation</li>
        <li>✔ Enterprise Analytics</li>
        <li>✔ API Integrations</li>
        <li>✔ AI Decision Engine</li>
        <li>✔ 24×7 Support</li>
      </ul>

      <button
        className={`
        mt-12 w-full rounded-full py-4 font-semibold transition

        ${
          highlight
            ? "bg-[#FFC801] text-black hover:scale-105"
            : "border border-white/10 hover:bg-white/5"
        }
      `}
      >
        Get Started
      </button>
    </div>
  );
}