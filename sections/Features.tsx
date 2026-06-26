import FeatureCard from "@/components/cards/FeatureCard";

export default function Features() {
  return (
    <section className="bg-[#172B36] py-28">

      <div className="mx-auto max-w-[1400px] px-10">

        <div className="mb-20 text-center">

          <span className="rounded-full border border-[#FFC801]/20 bg-[#FFC801]/10 px-5 py-2 text-sm text-[#FFC801]">
            Features
          </span>

          <h2 className="mt-6 text-5xl font-bold text-[#F1F6F4]">
            Built For Enterprise Automation
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-[#D9E8E2]">
            Everything required to automate, monitor and optimize
            enterprise workflows from one intelligent AI platform.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 auto-rows-[260px]">

          <FeatureCard
            large
            icon="/icons/cube-16-solid.svg"
            title="AI Command Center"
            description="Central intelligence engine that orchestrates enterprise systems."
          />

          <FeatureCard
            icon="/icons/chart-pie.svg"
            title="Analytics"
            description="Real-time insights and predictive dashboards."
          />

          <FeatureCard
            icon="/icons/cog-8-tooth.svg"
            title="Automation"
            description="Design and execute powerful workflow pipelines."
          />

          <FeatureCard
            icon="/icons/link.svg"
            title="API Integration"
            description="Connect every business platform in minutes."
          />

          <FeatureCard
            icon="/icons/arrow-path.svg"
            title="Continuous Sync"
            description="Always synchronized across your enterprise."
          />

        </div>

      </div>

    </section>
  );
}