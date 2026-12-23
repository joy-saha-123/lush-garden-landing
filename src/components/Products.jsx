const products = [
  {
    id: 1,
    name: 'Cactus Plant',
    price: '$45.00',
    img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    name: 'Monstera Deliciosa',
    price: '$60.00',
    img: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3,
    name: 'Snake Plant',
    price: '$38.00',
    img: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 4,
    name: 'Fiddle Leaf Fig',
    price: '$75.00',
    img: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 5,
    name: 'Aloe Vera',
    price: '$30.00',
    img: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 6,
    name: 'Peace Lily',
    price: '$42.00',
    img: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 7,
    name: 'Pothos Vine',
    price: '$28.00',
    img: 'https://images.unsplash.com/photo-1598880940371-c756e015faf1?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 8,
    name: 'Succulent Trio',
    price: '$50.00',
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=600',
  },
];

const Products = () => {
  return (
    <section className="py-16 bg-gray-50 px-6">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Our Shop
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
          What We Offer To You
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group"
          >
            <div className="bg-stone-100 rounded-xl overflow-hidden mb-4 h-48">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="text-base font-semibold text-gray-800">{item.name}</h3>
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm font-bold text-emerald-900">{item.price}</span>
              <button
                type="button"
                className="text-xs font-semibold px-3.5 py-1.5 border border-emerald-800 text-emerald-800 rounded-lg hover:bg-emerald-800 hover:text-white transition-all cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;