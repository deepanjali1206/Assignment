import React from 'react';
import { FaShoppingCart, FaColumns, FaChevronRight } from 'react-icons/fa';

const ProductCard = ({ product, isInCompare, onAddToCompare }) => {
  const handleAddToCart = (e) => {
    e.stopPropagation();
    alert(` Added "${product.name}" to cart`);
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    alert(`View ${product.name} details`);
  };

  const handleCompare = (e) => {
    e.stopPropagation();
    onAddToCompare(product.id);
  };

  return (
    <div className="border border-dashed border-[#1E1E1E] border-opacity-70 rounded-2xl p-5 flex flex-col bg-white hover:shadow-lg transition-shadow min-h-[259px]">
      
      <div className="flex justify-between items-start mb-2">
        <span className="font-semibold text-lg text-gray-900">{product.name}</span>
        <span className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
          {product.icon} {product.badge}
        </span>
      </div>
      
      
      <div className="text-3xl font-bold text-gray-900">
        ${product.price.toLocaleString()} 
        <span className="text-base font-medium text-gray-500 ml-1">{product.currency}</span>
      </div>
      
    
      <div className={`text-sm font-semibold px-3 py-1 rounded-full inline-block w-fit mt-1 mb-3 ${
        product.discount.includes('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
      }`}>
        {product.discount}
      </div>
      
     
      <div className="flex justify-between items-center mt-1">
        <span className="text-sm text-gray-500">
           {product.rating} · {product.reviews} reviews
        </span>
        <button onClick={handleViewDetails} className="text-indigo-600 font-medium text-sm hover:underline flex items-center gap-1">
          View Details <FaChevronRight className="text-xs" />
        </button>
      </div>
     
      <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
        <button 
          onClick={handleAddToCart} 
          className="flex-1 bg-gray-900 text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
        >
          <FaShoppingCart className="text-sm" /> Add to cart
        </button>
        <button 
          onClick={handleCompare} 
          className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 border ${
            isInCompare 
              ? 'bg-indigo-50 border-indigo-500 text-indigo-600' 
              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-400'
          }`}
        >
          <FaColumns className="text-sm" /> {isInCompare ? 'Added' : 'Compare'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;