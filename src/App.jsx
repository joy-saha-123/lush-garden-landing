
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Categories from './components/Categories';
import Products from './components/Products';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <Navbar />
      <Banner />
      <Categories />
      <Products />
      <Features />
      <Footer />
    </div>
  );
}

export default App;