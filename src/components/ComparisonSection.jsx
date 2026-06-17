import React from 'react';
import { FaChartBar, FaColumns, FaPlus, FaArrowRight } from 'react-icons/fa';

const ComparisonSection = ({ products, compareList, onAddToCompare }) => {
  const compareProducts = products.filter(p => compareList.includes(p.id));
  const compareCount = compareProducts.length;

  const getComparisonData = () => {
    if (compareCount === 0) {
      return {
        airline: 'No products selected',
        price: '-',
        duration: '-',
        baggage: '-',
        cabin: '-',
        tag: 'Add products to compare'
      };
    }
    const first = compareProducts[0];
    return {
      airline: first.airline,
      price: `$${first.price.toLocaleString()}`,
      duration: first.duration,
      baggage: first.baggage,
      cabin: first.cabin,
      tag: first.tag
    };
  };

  const comparisonData = getComparisonData();

  return (
    <div className="mt-6 bg-white rounded-3xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          <FaChartBar className="text-indigo-500" /> Detailed Comparison
        </h3>
        <div className="bg-gray-100 rounded-full px-4 py-1.5 text-sm text-gray-700 flex items-center gap-2">
          <FaColumns /> {compareCount} products selected
          <button 
            onClick={() => alert('📊 Compare selected products')}
            className="bg-gray-900 text-white px-3 py-0.5 rounded-full text-xs hover:bg-gray-800 transition-colors"
          >
            Compare
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 bg-gray-50 p-5 rounded-xl border border-gray-200">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Airline</span>
          <span className="font-semibold text-lg text-gray-900">{comparisonData.airline}</span>
          {compareCount > 0 && (
            <>
              <span className="text-sm text-gray-600">⭐ {compareProducts[0]?.rating || '-'} · {compareProducts[0]?.reviews || 0} reviews</span>
              <span className="bg-indigo-50 text-indigo-600 text-xs font-semibold px-2 py-0.5 rounded-full w-fit">{comparisonData.tag}</span>
            </>
          )}
        </div>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Price</span>
          <span className="font-semibold text-lg text-gray-900">{comparisonData.price}</span>
          {compareCount > 0 && <span className="text-sm text-gray-600">+ taxes</span>}
          {compareCount > 1 && (
            <span className="bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full w-fit">
              save ${Math.abs(compareProducts[0]?.price - compareProducts[1]?.price)?.toLocaleString() || 0}
            </span>
          )}
        </div>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</span>
          <span className="font-semibold text-lg text-gray-900">{comparisonData.duration}</span>
          {compareCount > 0 && <span className="text-sm text-gray-600">{compareProducts[0]?.stops || 'Direct'}</span>}
        </div>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Baggage</span>
          <span className="font-semibold text-lg text-gray-900">{comparisonData.baggage}</span>
          {compareCount > 0 && <span className="text-sm text-gray-600">carry-on included</span>}
        </div>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Cabin</span>
          <span className="font-semibold text-lg text-gray-900">{comparisonData.cabin}</span>
          {compareCount > 0 && (
            <>
              <span className="text-sm text-gray-600">extra legroom</span>
              <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full w-fit">upgrade</span>
            </>
          )}
        </div>
        
        <div className="flex flex-col gap-2 justify-center">
          <button 
            onClick={() => compareCount > 0 ? alert(`📊 Showing full comparison for ${compareCount} products`) : alert('Please add products to compare first')}
            className="w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            <FaArrowRight /> View full comparison
          </button>
          <button 
            onClick={() => {
              const availableProducts = products.filter(p => !compareList.includes(p.id));
              if (availableProducts.length > 0) {
                onAddToCompare(availableProducts[0].id);
              } else {
                alert('All products are already in the compare list');
              }
            }}
            className="w-full bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-50 hover:border-indigo-400 transition-all flex items-center justify-center gap-2"
          >
            <FaPlus /> Add to compare list
          </button>
        </div>
      </div>

     
      
    </div>
  );
};

export default ComparisonSection;