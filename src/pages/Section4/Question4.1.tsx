import { useState, useEffect } from 'react';

// Type definition for Product
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

// Original component with issues
function ProductListOriginal() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    // Simulate API call with mock data
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <input 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)} 
        placeholder="Search products..." 
        className="w-full p-2 border border-gray-300 rounded-md mb-4"
      />

      {loading ? (
        <div className="text-center py-4">Loading...</div>
      ) : (
        <div>
          {filteredProducts.map((product) => (
            <div key={product.id} className="border border-gray-300 m-2 p-3 rounded">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-green-600 font-bold">${product.price}</p>
              <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Improved version
function ProductListImproved() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simulate API call with mock data
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProducts(mockProducts);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => 
    product.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (error) {
    return (
      <div className="p-5 bg-red-50 text-red-700 rounded-lg border border-red-200">
        <h3 className="text-lg font-semibold mb-2">Error: {error}</h3>
        <p>Failed to load products. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="p-5">
      <input 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)} 
        placeholder="Search products..." 
        className="w-full p-3 border border-gray-300 rounded-lg mb-5 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />

      {loading ? (
        <div className="text-center py-8 text-gray-600">
          Loading products...
        </div>
      ) : (
        <div>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {filter ? 'No products match your search.' : 'No products available.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {product.name}
                  </h3>
                  <p className="text-xl font-bold text-green-600 mb-3">
                    ${product.price}
                  </p>
                  {product.image && (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg" 
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Mock data for demonstration
const mockProducts: Product[] = [
  { id: 1, name: 'Laptop', price: 999, image: 'https://via.placeholder.com/200x150?text=Laptop' },
  { id: 2, name: 'Smartphone', price: 599, image: 'https://via.placeholder.com/200x150?text=Smartphone' },
  { id: 3, name: 'Headphones', price: 199, image: 'https://via.placeholder.com/200x150?text=Headphones' },
  { id: 4, name: 'Tablet', price: 399, image: 'https://via.placeholder.com/200x150?text=Tablet' },
];

function Question4_1() {
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Section 4: Code Review - ProductList Component</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Issues Found in Original Code:</h2>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-5">
          <h3 className="text-lg font-semibold text-yellow-800 mb-3">🚨 Critical Issues:</h3>
          <ul className="space-y-2 text-yellow-700">
            <li><strong>Missing key prop:</strong> React warning for list items without unique keys</li>
            <li><strong>No error handling:</strong> Network failures not handled</li>
            <li><strong>Missing alt attribute:</strong> Accessibility issue for images</li>
            <li><strong>No loading state management:</strong> Loading never resets on error</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-5">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">⚠️ Performance & UX Issues:</h3>
          <ul className="space-y-2 text-blue-700">
            <li><strong>No empty state:</strong> No message when no products match filter</li>
            <li><strong>Poor responsive design:</strong> Grid layout would be better</li>
            <li><strong>No input debouncing:</strong> Filter triggers on every keystroke</li>
            <li><strong>Inline styles:</strong> Better to use CSS classes</li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-800 mb-3">✅ Best Practices Missing:</h3>
          <ul className="space-y-2 text-green-700">
            <li><strong>Async/await:</strong> Promise chains less readable than async/await</li>
            <li><strong>TypeScript:</strong> No type safety</li>
            <li><strong>Error boundaries:</strong> No error boundary for component crashes</li>
            <li><strong>Accessibility:</strong> Missing ARIA labels and semantic HTML</li>
          </ul>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Improved Version Features:</h2>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Proper error handling with try/catch</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Loading state management in finally block</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Unique key prop for list items</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Alt attribute for images</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Empty state handling</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Responsive grid layout</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Better styling and UX</li>
          <li className="flex items-center"><span className="text-green-500 mr-2">✅</span> Async/await for cleaner code</li>
        </ul>
      </div>

      <div className="mb-8">
        <button 
          onClick={() => setShowOriginal(!showOriginal)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mb-6"
        >
          {showOriginal ? 'Show Improved Version' : 'Show Original Version'}
        </button>

        <h3 className="text-xl font-semibold text-gray-700 mb-4">Demo with Mock Data:</h3>
        {showOriginal ? (
          <div className="border-2 border-red-500 rounded-lg p-6">
            <h4 className="text-red-600 font-semibold mb-4">Original Version (with issues):</h4>
            <ProductListOriginal />
          </div>
        ) : (
          <div className="border-2 border-green-500 rounded-lg p-6">
            <h4 className="text-green-600 font-semibold mb-4">Improved Version:</h4>
            <ProductListImproved />
          </div>
        )}
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Improvements Made:</h3>
        <ol className="space-y-3 text-gray-700">
          <li><strong>Error Handling:</strong> Added try/catch with proper error state</li>
          <li><strong>Loading Management:</strong> Used finally block to ensure loading is always reset</li>
          <li><strong>Accessibility:</strong> Added alt attributes and semantic HTML</li>
          <li><strong>Performance:</strong> Added key prop and responsive grid</li>
          <li><strong>UX:</strong> Added empty states and better styling</li>
          <li><strong>Code Quality:</strong> Used async/await for better readability</li>
        </ol>
      </div>
    </div>
  );
}

export default Question4_1; 