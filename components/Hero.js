export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20"
    >

      <div className="flex-1 space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          We set out to build <span className="text-primary">digital</span> <br />
          and <span className="text-primary">better solutions</span>
        </h1>
        <p className="text-gray-400 max-w-lg">
          We create innovative and scalable digital solutions to help brands
          thrive in a fast-changing world.
        </p>
        <button className="bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition">
          Get Started
        </button>
      </div>

      
      <div className="flex-1 grid grid-cols-2 gap-4 mt-10 md:mt-0">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src="/1.jpg" alt="Design 1" className="w-full h-full object-cover" />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src="/2.jpg" alt="Design 2" className="w-full h-full object-cover" />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src="/3.jpg" alt="Design 3" className="w-full h-full object-cover" />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src="/4.jpg" alt="Design 4" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
