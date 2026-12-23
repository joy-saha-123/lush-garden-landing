
import plant1 from '../assets/plant-1.png';
// import plant2 from '../assets/plant-2.png';
// import plant3 from '../assets/plant-3.png';
// import plant4 from '../assets/plant-4.png';
// import plant5 from '../assets/plant-5.png';
// import plant6 from '../assets/plant-6.png';
// import plant7 from '../assets/plant-7.png';
// import plant8 from '../assets/plant-8.png';

const products = [
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
  { id: 1, name: 'Cactus Plant', price: '$45.00', img: plant1 },
];

const Products = () => {
  return (
    <section className="py-16 bg-gray-50 px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">What We Offer To You</h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-stone-100 rounded-lg p-6 flex items-center justify-center mb-4 h-48">
              <img src={item.img} alt={item.name} className="max-h-full object-contain" />
            </div>
            <h3 className="text-sm font-medium text-gray-700">{item.name}</h3>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs font-bold text-gray-900">{item.price}</span>
              <button className="text-xs px-3 py-1 border border-emerald-700 text-emerald-700 rounded hover:bg-emerald-700 hover:text-white transition-all">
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