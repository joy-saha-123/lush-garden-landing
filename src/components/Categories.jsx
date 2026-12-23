
const categoriesData = [
  {
    id: 1,
    title: 'Indoor Plants',
    desc: 'Bring the beauty of nature to your indoor spaces with our wide range of indoor plants.',
    icon: '🪴',
    active: false,
  },
  {
    id: 2,
    title: 'Outdoor Plants',
    desc: 'Bring a touch of greenery to your living spaces with our selection of outdoor plants that are perfect for your garden.',
    icon: '🪴',
    active: true,
  },
  {
    id: 3,
    title: 'Plants Pots',
    desc: 'Add a touch of style to your indoor or outdoor space with our wide range of plant pots and containers.',
    icon: '🏺',
    active: false,
  },
];

const Categories = () => {
  return (
    <section className="py-16 px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 leading-snug">
          We Help Choose The Most <br /> Suitable Plants For You
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          Our selection includes a wide variety of flowers, from classic roses to exotic orchids, as well as a variety of lush indoor and outdoor plants. We also offer unique floral arrangements that are perfect for any occasion. With our plants, adding a touch of elegance to your home or sending a thoughtful gift.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categoriesData.map((cat) => (
          <div
            key={cat.id}
            className={`p-8 rounded-2xl border transition-all ${
              cat.active
                ? 'bg-emerald-800 text-white shadow-xl scale-105 border-transparent'
                : 'bg-white text-gray-700 border-gray-200 hover:shadow-md'
            }`}
          >
            <div className="text-3xl mb-4">{cat.icon}</div>
            <h3 className="text-xl font-bold mb-3">{cat.title}</h3>
            <p className={`text-xs leading-relaxed ${cat.active ? 'text-emerald-100' : 'text-gray-500'}`}>
              {cat.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;