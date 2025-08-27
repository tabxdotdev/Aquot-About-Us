"use client";

export default function TeamSection() {
  const team = [
    {
      id: 1,
      name: "John Doe",
      role: "CEO",
      tag: "Leadership",
      image: "/6.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "CTO",
      tag: "Engineering",
      image: "/6.jpg",
    },
    {
      id: 3,
      name: "David Kim",
      role: "Product Manager",
      tag: "Product",
      image: "/6.jpg",
    },
    {
      id: 4,
      name: "Sarah Lee",
      role: "Sales Lead",
      tag: "Sales",
      image: "/6.jpg",
    },
    {
      id: 5,
      name: "Michael Chen",
      role: "Data Analyst",
      tag: "Analytics",
      image: "/6.jpg",
    },
    {
      id: 6,
      name: "Emma Johnson",
      role: "HR Manager",
      tag: "Leadership",
      image: "/6.jpg",
    },
  ];

  return (
    <section className="bg-black text-white px-6 md:px-16 lg:px-24 py-20 font-sans">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
        <div className="flex-1">
          <p className="text-yellow-500 uppercase text-sm mb-2">Our Team</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-snug">
            Meet the Team <br />
            Behind <span className="text-yellow-500">AQUOT</span>
          </h2>
        </div>

        <div className="flex-1 text-gray-400 text-base md:text-lg leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Enim doloribus numquam expedita quis alias quod quasi minus, 
            sequi quam officiis quae.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        <div className="flex flex-col items-start relative pr-6">
          <h3 className="text-3xl md:text-4xl font-bold">10</h3>
          <p className="text-gray-400 mt-2">Team members</p>
          <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-700"></span>
        </div>

        <div className="flex flex-col items-start relative pr-6">
          <h3 className="text-3xl md:text-4xl font-bold">01</h3>
          <p className="text-gray-400 mt-2">Countries</p>
          <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-700"></span>
        </div>

        <div className="flex flex-col items-start relative pr-6">
          <h3 className="text-3xl md:text-4xl font-bold">01+</h3>
          <p className="text-gray-400 mt-2">Years of experience</p>
          <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-700"></span>
        </div>

        <div className="flex flex-col items-start">
          <h3 className="text-3xl md:text-4xl font-bold">07</h3>
          <p className="text-gray-400 mt-2">Departments</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {["All", "Leadership", "Engineering", "Product", "Sales", "Analytics"].map(
          (category) => (
            <button
              key={category}
              className={`px-5 py-2 rounded-full text-sm font-medium ${
                category === "All"
                  ? "bg-yellow-500 text-black"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {team.map((member) => (
          <div
            key={member.id}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <div className="relative">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <span className="absolute bottom-3 right-3 bg-yellow-500 text-black text-xs font-medium px-3 py-1 rounded-full">
                {member.tag}
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-semibold text-lg">{member.name}</h4>
              <p className="text-gray-400 text-sm">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
