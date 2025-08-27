export default function Awards() {
  return (
    <section id="awards" className="py-20 px-6 md:px-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        Our <span className="text-primary">Awards</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
          <h3 className="text-xl font-semibold mb-2">Best Design 2023</h3>
          <p className="text-gray-400">Recognized for outstanding UI/UX design</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
          <h3 className="text-xl font-semibold mb-2">Innovation Award</h3>
          <p className="text-gray-400">Awarded for creative digital solutions</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
          <h3 className="text-xl font-semibold mb-2">Tech Leadership</h3>
          <p className="text-gray-400">Acknowledged for driving innovation</p>
        </div>
      </div>
    </section>
  );
}
