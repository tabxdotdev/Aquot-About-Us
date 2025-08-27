export default function QuoteSection() {
  return (
    <section className="bg-black text-white py-20 px-6 flex flex-col items-center text-center">
      <div className="text-5xl text-orange-500 mb-6">”</div>

      <p className="max-w-4xl text-lg md:text-2xl font-medium leading-relaxed">
        "We believe great solutions starts with empathy and ends with impact.
        Our approach is simple, listen closely,{" "}
        <span className="text-gray-400 italic">
          solve, creatively, and build with purpose.
        </span>
        "
      </p>

      <div className="flex items-center gap-4 mt-10">
        <img
          src="/1.jpg" 
          alt="John Doe"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="text-left">
          <p className="font-semibold">John Doe</p>
          <p className="text-sm text-gray-400">Founder of AQUOT</p>
        </div>
      </div>
    </section>
  );
}
