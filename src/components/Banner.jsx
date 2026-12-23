const Banner = () => {
  const heroBanner =
    "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=1400";

  return (
    <section className="relative bg-gradient-to-b from-stone-100 to-white text-center pt-16 pb-14 px-6">
      <div className="max-w-3xl mx-auto mb-10">
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide text-emerald-800 bg-emerald-100 rounded-full">
          🌿 Fresh &amp; Organic Plants
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
          Beauty Delivered <span className="text-emerald-800">to You</span>
        </h1>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          Unearth nature&apos;s best for your home with our online flower and plant shop. We offer a wide variety of indoor and outdoor plants that bring calm and elegance to your space.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            type="button"
            className="px-7 py-3 bg-emerald-800 text-white rounded-lg text-sm font-semibold shadow-md hover:bg-emerald-900 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Book Now
          </button>
          <button
            type="button"
            className="px-7 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all cursor-pointer"
          >
            Watch Video
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-xl border border-gray-100">
        <img
          src={heroBanner}
          alt="Lush Plants Display"
          className="w-full h-[320px] md:h-[440px] object-cover"
        />
      </div>
    </section>
  );
};

export default Banner;