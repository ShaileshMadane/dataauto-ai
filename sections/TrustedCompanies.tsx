export default function TrustedCompanies() {
  const companies = [
    "Apple",
    "Google",
    "Stripe",
    "Notion",
    "Uber",
    "Slack",
  ];

  return (
    <section className="bg-[#F1F6F4] py-10">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-10">

        {companies.map((company) => (
          <h3
            key={company}
            className="text-3xl font-semibold text-[#172B36] opacity-80 transition hover:opacity-100"
          >
            {company}
          </h3>
        ))}

      </div>
    </section>
  );
}