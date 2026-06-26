import Image from "next/image";

type Props = {
  icon: string;
  title: string;
  description: string;
  large?: boolean;
};

export default function FeatureCard({
  icon,
  title,
  description,
  large = false,
}: Props) {
  return (
    <div
      className={`
        rounded-[28px]
        border
        border-white/10
        bg-[#114C5A]
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#FFC801]/40
        hover:shadow-[0_0_40px_rgba(255,200,1,.08)]
        ${large ? "md:col-span-2 md:row-span-2" : ""}
      `}
    >
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#172B36]">
        <Image src={icon} alt={title} width={30} height={30} />
      </div>

      <h3 className="text-2xl font-semibold text-[#F1F6F4]">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-[#D9E8E2]">
        {description}
      </p>

      <div className="mt-10 h-32 rounded-2xl border border-white/10 bg-[#172B36]/60" />
    </div>
  );
}