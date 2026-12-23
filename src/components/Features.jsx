const Features = () => {
  const sideImg =
    "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=900";

  const highlights = [
    "Hand-picked healthy plants delivered safely",
    "Easy care guides included with every order",
    "Stylish, eco-friendly pots & planters",
  ];

  return (
    <section className="py-16 bg-stone-50 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 relative">
          <img
            src={sideImg}
            alt="Plant Feature"
            className="rounded-2xl w-full h-[380px] object-cover shadow-lg"
          />
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-md">
            <p className="text-2xl font-extrabold text-emerald-800">200+</p>
            <p className="text-xs font-medium text-gray-600">Plant Varieties</p>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <span className="text-sm font-semibold text-emerald-800 uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 leading-snug">
            We Help Choose The Most Suitable Plants For You
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our selection includes a wide variety of flowers, indoor &amp; outdoor plants to brighten up your home and improve air quality.
          </p>

          <ul className="space-y-3 mb-8">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-700 text-sm md:text-base">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="px-6 py-3 bg-emerald-800 text-white rounded-lg text-sm font-semibold hover:bg-emerald-900 transition-all cursor-pointer"
          >
            Explore Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;