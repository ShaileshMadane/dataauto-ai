import PricingCard from "@/components/cards/PricingCard";

export default function Pricing() {
  return (
    <section className="bg-[#172B36] py-28">

      <div className="mx-auto max-w-[1400px] px-10">

        <div className="text-center">

          <span className="rounded-full border border-[#FFC801]/20 bg-[#FFC801]/10 px-5 py-2 text-sm text-[#FFC801]">
            Pricing
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Choose Your Plan
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-[#D9E8E2]">
            Flexible pricing built for startups, enterprises and
            engineering teams.
          </p>

        </div>

        {/* Toggle */}

        <div className="mt-12 flex justify-center">

          <div className="rounded-full border border-white/10 bg-[#114C5A] p-2">

            <button className="rounded-full bg-[#FFC801] px-6 py-2 text-black">
              Monthly
            </button>

            <button className="px-6 py-2 text-white">
              Annual
            </button>

          </div>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          <PricingCard title="Starter" price="$19" />

          <PricingCard
            title="Professional"
            price="$49"
            highlight
          />

          <PricingCard title="Enterprise" price="$99" />

        </div>

      </div>

    </section>
  );
}