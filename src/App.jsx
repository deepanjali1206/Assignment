import React, { useState } from 'react';
import AIHeader from './components/AIHeader';
import ProductGrid from './components/ProductGrid';
import ComparisonSection from './components/ComparisonSection';
import { products as initialProducts } from './data/products';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [compareList, setCompareList] = useState([]);
  const [products] = useState(initialProducts);

  const handleAddToCompare = (productId) => {
    if (compareList.includes(productId)) {
      setCompareList(compareList.filter(id => id !== productId));
    } else if (compareList.length < 5) {
      setCompareList([...compareList, productId]);
    } else {
      alert('Maximum 5 products can be compared');
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.airline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f0f2f5] p-6">
      <div className="max-w-7xl mx-auto">
       
        <AIHeader 
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
        
     
        <div className="mt-6">
          <ProductGrid 
            products={filteredProducts}
            compareList={compareList}
            onAddToCompare={handleAddToCompare}
          />
        </div>
        
        
        <ComparisonSection 
          products={products}
          compareList={compareList}
          onAddToCompare={handleAddToCompare}
        />
      </div>
    </div>
  );
}

export default App;