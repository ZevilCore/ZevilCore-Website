import React, { useState } from "react";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "Cyberpunk Hoodie", price: "$79", image: "https://via.placeholder.com/400?text=Hoodie", type: "Hoodies" },
  { id: 2, name: "Red & Black Sneakers", price: "$129", image: "https://via.placeholder.com/400?text=Sneakers", type: "Shoes" },
  { id: 3, name: "Glitch Cap", price: "$35", image: "https://via.placeholder.com/400?text=Cap", type: "Accessories" },
  { id: 4, name: "Spider Lily Jacket", price: "$199", image: "https://via.placeholder.com/400?text=Jacket", type: "Jackets" },
  { id: 5, name: "Cyberpunk Beanie", price: "$25", image: "https://via.placeholder.com/400?text=Beanie", type: "Accessories" },
  { id: 6, name: "Neo Tokyo Sneakers", price: "$139", image: "https://via.placeholder.com/400?text=Sneakers", type: "Shoes" },
];

const types = ["Hoodies", "Jackets", "Shoes", "Accessories"];

export default function ComingSoon() {
  const [page, setPage] = useState("main");

  const navVariants = {
    hover: { scale: 1.1, textShadow: '0 0 8px #ff1a1a, 0 0 12px #ff0000, 0 0 20px #ff0000', color: '#ff1a1a' },
  };

  const renderNavigation = () => (
    <div className="flex gap-4 justify-center mb-6 z-20 relative">
      {['Home', 'Recommended Products', 'Catalog'].map((label) => (
        <motion.button
          key={label}
          onClick={() => setPage(label === 'Home' ? 'main' : label === 'Recommended Products' ? 'recommended' : 'catalog')}
          whileHover="hover"
          variants={navVariants}
          className="px-4 py-2 border border-gray-500 text-gray-400 rounded font-cyberpunk transition"
        >{label}</motion.button>
      ))}
    </div>
  );

  const renderProducts = (filteredProducts) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6">
      {filteredProducts.map(product => (
        <motion.div key={product.id} whileHover={{ scale: 1.1, boxShadow: '0 0 30px #ff1a1a, 0 0 60px #ff0000' }} className="bg-gray-900 rounded-lg p-6 flex flex-col items-center border border-gray-700">
          <img src={product.image} alt={product.name} className="w-64 h-64 object-cover mb-4 rounded-md" />
          <h3 className="text-2xl font-bold text-red-500 font-cyberpunk mb-2" style={{ textShadow: '0 0 4px #ff1a1a, 0 0 8px #ff0000' }}>{product.name}</h3>
          <p className="text-gray-300 mb-4 font-cyberpunk text-lg">{product.price}</p>
          <motion.button whileHover={{ scale: 1.15, boxShadow: '0 0 15px #ff1a1a, 0 0 30px #ff0000' }} className="px-6 py-3 border border-red-600 text-red-400 hover:text-white hover:bg-red-700 rounded-lg uppercase font-bold font-cyberpunk transition">Buy Now</motion.button>
        </motion.div>
      ))}
    </div>
  );

  const backgroundStyle = {
    backgroundImage: 'url(https://images.unsplash.com/photo-1612178998058-2e7b1a5a40ff?auto=format&fit=crop&w=1950&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  if (page === 'recommended') {
    return (
      <div className="min-h-screen text-white p-6" style={backgroundStyle}>
        {renderNavigation()}
        <motion.h1 className="text-5xl font-extrabold text-red-500 mb-8 text-center font-sf-cyberpunk" animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ textShadow: '0 0 5px #ff1a1a, 0 0 10px #ff0000' }}>Recommended Products</motion.h1>
        {renderProducts(products.slice(0, 4))}
      </div>
    );
  }

  if (page === 'catalog') {
    return (
      <div className="min-h-screen text-white p-6" style={backgroundStyle}>
        {renderNavigation()}
        <motion.h1 className="text-5xl font-extrabold text-red-500 mb-8 text-center font-sf-cyberpunk" animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ textShadow: '0 0 5px #ff1a1a, 0 0 10px #ff0000' }}>Product Catalog</motion.h1>
        {types.map(type => (
          <div key={type} className="mb-8">
            <motion.h2 className="text-3xl text-red-500 mb-4 font-bold font-sf-cyberpunk" animate={{ x: [0, 5, -5, 0], textShadow: ['0 0 3px #ff1a1a', '0 0 6px #ff0000', '0 0 12px #ff0000', '0 0 3px #ff1a1a'] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              {type}
            </motion.h2>
            {renderProducts(products.filter(p => p.type === type))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center text-center text-white relative overflow-y-scroll overflow-x-hidden scroll-smooth" style={backgroundStyle}>
      {renderNavigation()}
      <motion.h1 className="relative text-8xl font-extrabold text-red-500 mb-4 tracking-tight select-none font-sf-cyberpunk z-10" animate={{ rotateY: [0, 10, -10, 0], skew: [0, 5, -5, 0], textShadow: ['0 0 5px #ff1a1a', '0 0 10px #ff0000', '0 0 20px #ff0000'] }} transition={{ repeat: Infinity, duration: 2 }} style={{ letterSpacing: '0.1em' }}>ZEVILCORE</motion.h1>
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6 z-10">
        {products.map(product => (
          <motion.img key={product.id} src={product.image} alt={product.name} className="w-64 h-64 object-cover rounded-md border border-gray-700 hover:scale-125 transition-transform" whileHover={{ scale: 1.2, rotate: [0, 2, -2, 0] }} />
        ))}
      </motion.div>
      <motion.p className="text-gray-300 text-lg mt-6 mb-12 max-w-xl font-cyberpunk tracking-wide z-10" animate={{ opacity: [0.8, 1, 0.8], x: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 3 }} style={{ textShadow: '0 0 3px #ff1a1a, 0 0 6px #ff1a1a, 0 0 10px #ff0000' }}>The next evolution of red and black streetwear — inspired by cyberpunk energy and the elegance of the spider lily.</motion.p>
    </div>
  );
}
