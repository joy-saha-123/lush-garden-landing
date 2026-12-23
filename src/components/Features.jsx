

const Features = () => {
  // অনলাইনের ইমেজ URL ব্যবহার করায় ফাইল মিসিং এরর আর আসবে না
  const sideImg = "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800";

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <img 
            src={sideImg} 
            alt="Plant Feature" 
            className="rounded-2xl w-full h-auto object-cover shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            We Help Choose The Most Suitable Plants For You
          </h2>
          <p className="text-gray-600 mb-6">
            Our selection includes a wide variety of flowers, indoor & outdoor plants to brighten up your home.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;