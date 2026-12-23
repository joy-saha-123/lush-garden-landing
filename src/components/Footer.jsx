const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 pt-12 pb-8 px-6 border-t border-emerald-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">🌿 Lush Garden</h3>
          <p className="text-xs text-emerald-200/80 leading-relaxed max-w-xs mx-auto md:mx-0">
            Bringing nature&apos;s calm and beauty right to your doorstep with healthy indoor and outdoor plants.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-xs text-emerald-200/80">
            <li className="hover:text-white transition cursor-pointer">Home</li>
            <li className="hover:text-white transition cursor-pointer">About Us</li>
            <li className="hover:text-white transition cursor-pointer">Products</li>
            <li className="hover:text-white transition cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
          <p className="text-xs text-emerald-200/80">hello@lushgarden.com</p>
          <p className="text-xs text-emerald-200/80 mt-1">Dhaka, Bangladesh</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-6 border-t border-emerald-900 text-center text-xs text-emerald-300/70">
        <p>© {new Date().getFullYear()} Lush Garden. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;