import React from 'react';
import ProductCard from './ProductCard';
import { FaPlus } from 'react-icons/fa';

const ProductGrid = ({ products, compareList, onAddToCompare }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Compare Products</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">310 × 259</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isInCompare={compareList.includes(product.id)}
            onAddToCompare={onAddToCompare}
          />
        ))}
        
       
        <div className="border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-blue-50 hover:border-indigo-400 transition-all flex flex-col items-center justify-center p-8 cursor-pointer min-h-[259px]">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl text-gray-500 mb-2">
            <FaPlus />
          </div>
          <p className="font-medium text-gray-600">Add product</p>
          <p className="text-xs text-gray-400 mt-1">Click to compare more</p>
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;