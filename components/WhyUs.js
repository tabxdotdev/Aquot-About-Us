export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 px-6 md:px-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        Why Work <span className="text-primary">With Us?</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Other Companies</h3>
          <ul className="space-y-3 text-gray-400 list-disc list-inside">
            <li>Slow communication</li>
            <li>Generic solutions</li>
            <li>Lack of transparency</li>
            <li>Limited innovation</li>
          </ul>
        </div>

        <div className="bg-primary p-8 rounded-2xl shadow-lg text-dark">
          <h3 className="text-xl font-semibold mb-4">Our Company</h3>
          <ul className="space-y-3 list-disc list-inside">
            <li>Fast & clear communication</li>
            <li>Tailored digital solutions</li>
            <li>Full transparency</li>
            <li>Innovation-driven</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
