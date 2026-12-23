import { useState } from 'react';

const categoriesData = [
  {
    id: 1,
    title: 'Indoor Plants',
    desc: 'Bring the beauty of nature to your indoor spaces with our wide range of air-purifying indoor plants.',
    icon: '🪴',
  },
  {
    id: 2,
    title: 'Outdoor Plants',
    desc: 'Add a touch of greenery to your balcony or garden with our durable, sun-loving outdoor plants.',
    icon: '🌿',
  },
  {
    id: 3,
    title: 'Plant Pots',
    desc: 'Style your indoor or outdoor space with our handcrafted ceramic pots and modern containers.',
    icon: '🏺',
  },
];

const Categories = () => {
  const [activeId, setActiveId] = useState(2);

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
          We Help Choose The Most <br className="hidden md:block" /> Suitable Plants For You
        </h2>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          Our selection includes a wide variety of flowers, from classic roses to exotic orchids, as well as lush indoor and outdoor plants. Perfect for adding elegance to your home or sending a thoughtful gift.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categoriesData.map((cat) => {
          const isActive = activeId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`text-left p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-emerald-800 text-white shadow-xl md:scale-105 border-transparent'
                  : 'bg-white text-gray-800 border-gray-200 hover:border-emerald-300 hover:shadow-md'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-5 ${
                  isActive ? 'bg-emerald-700/80' : 'bg-emerald-50'
                }`}
              >
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{cat.title}</h3>
              <p
                className={`text-sm leading-relaxed ${
                  isActive ? 'text-emerald-100' : 'text-gray-500'
                }`}
              >
                {cat.desc}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;