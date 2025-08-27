export default function Stats() {
  return (
    <section
      id="stats"
      className="py-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center px-6 md:px-20"
    >
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-primary">10</h2>
        <p className="text-gray-400">Projects</p>
      </div>
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-primary">01</h2>
        <p className="text-gray-400">Clients</p>
      </div>
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-primary">01+</h2>
        <p className="text-gray-400">Years Exp</p>
      </div>
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-primary">07</h2>
        <p className="text-gray-400">Awards</p>
      </div>
    </section>
  );
}
