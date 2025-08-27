export default function Journey() {
  const timeline = [
    { year: "2021", event: "Founded with a mission to build better digital solutions" },
    { year: "2022", event: "Delivered our first major project for a global client" },
    { year: "2023", event: "Expanded our team and won design awards" },
    { year: "2024", event: "Launched innovative SaaS products" },
  ];

  return (
    <section id="journey" className="py-20 px-6 md:px-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        Our <span className="text-primary">Journey</span>
      </h2>

      <div className="relative border-l-2 border-primary max-w-2xl mx-auto">
        {timeline.map((item, index) => (
          <div key={index} className="mb-10 ml-6">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-dark"></div>
            <h3 className="text-xl font-semibold">{item.year}</h3>
            <p className="text-gray-400">{item.event}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
