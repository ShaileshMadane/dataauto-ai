import TestimonialCard from "@/components/cards/TestimonialCard";

export default function Testimonials() {
  return (
    <section className="bg-[#172B36] py-28">

      <div className="mx-auto max-w-[1400px] px-10">

        <div className="text-center">

          <span className="rounded-full border border-[#FFC801]/20 bg-[#FFC801]/10 px-5 py-2 text-sm text-[#FFC801]">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Loved by Enterprise Teams
          </h2>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          <TestimonialCard
            name="Sarah Johnson"
            role="CTO"
          />

          <TestimonialCard
            name="David Lee"
            role="Engineering Manager"
          />

          <TestimonialCard
            name="Emily Carter"
            role="Product Director"
          />

        </div>

      </div>

    </section>
  );
}