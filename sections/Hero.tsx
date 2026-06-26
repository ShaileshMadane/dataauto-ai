import Image from "next/image";

const systems = [
  { label: "CRM", top: "10%", left: "46%" },
  { label: "Analytics", top: "25%", left: "8%" },
  { label: "API", top: "25%", right: "8%" },
  { label: "Warehouse", top: "50%", left: "0%" },
  { label: "Finance", bottom: "18%", left: "10%" },
  { label: "ERP", bottom: "15%", right: "8%" },
  { label: "Cloud", bottom: "0%", left: "46%" },
  { label: "Payments", top: "2%", left: "44%" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#172B36] pt-40">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-32 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#114C5A]/25 blur-[180px]" />

      <div className="mx-auto flex min-h-[820px] max-w-[1400px] items-center justify-between px-10">

        {/* LEFT */}

        <div className="max-w-[600px]">

          <span className="inline-flex rounded-full border border-[#FFC801]/30 bg-[#FFC801]/10 px-5 py-2 text-sm font-medium text-[#FFC801]">
            Enterprise AI Automation
          </span>

          <h1 className="mt-8 font-mono text-[74px] font-bold leading-[82px] text-[#F1F6F4]">
            Transform
            <br />
            Enterprise
            <br />
            Data Into
            <br />
            Autonomous
            <br />
            Decisions
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-8 text-[#D9E8E2]">
            Automate enterprise workflows, connect every business
            system and let AI generate intelligent decisions in real time.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="rounded-full bg-[#FFC801] px-8 py-4 font-semibold text-black transition hover:scale-105">
              Start Automating
            </button>

            <button className="rounded-full border border-white/15 px-8 py-4 text-white transition hover:bg-white/5">
              Book Demo
            </button>

          </div>

          <p className="mt-8 text-sm text-[#D9E8E2]/60">
            Trusted by enterprise engineering teams
          </p>

        </div>

        {/* RIGHT */}

        <div className="relative h-[650px] w-[650px]">

          {/* Rings */}

          <div className="absolute inset-0 rounded-full border border-[#FFC801]/20" />
          <div className="absolute inset-[60px] rounded-full border border-white/10" />
          <div className="absolute inset-[120px] rounded-full border border-white/10" />

          {/* AI Core */}

          <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[32px] border border-[#FFC801]/40 bg-[#114C5A] shadow-[0_0_80px_rgba(255,200,1,0.15)]">

            <div className="flex flex-col items-center">

              <Image
                src="/icons/cube-16-solid.svg"
                alt="AI"
                width={48}
                height={48}
              />

              <p className="mt-3 font-semibold tracking-wide">
                AI CORE
              </p>

            </div>

          </div>

          {/* System Cards */}

          {systems.map((item) => (
            <div
              key={item.label}
              className="absolute rounded-xl border border-white/10 bg-[#114C5A] px-5 py-3 text-sm text-white shadow-xl"
              style={item as React.CSSProperties}
            >
              {item.label}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}