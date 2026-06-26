type Props = {
  name: string;
  role: string;
};

export default function TestimonialCard({
  name,
  role,
}: Props) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#114C5A] p-8 transition-all duration-300 hover:-translate-y-2">

      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFC801] font-bold text-black">
          {name.charAt(0)}
        </div>

        <div>
          <h3 className="font-semibold text-white">{name}</h3>
          <p className="text-sm text-[#D9E8E2]">{role}</p>
        </div>

      </div>

      <p className="leading-8 text-[#D9E8E2]">
        "This AI platform completely transformed the way our teams
        automate workflows. The experience feels premium,
        intelligent and incredibly fast."
      </p>

    </div>
  );
}