import { useState, useRef } from 'react';

function Question1_1() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const incrementState = () => {
    setCount(count + 1);
  };

  const incrementRef = () => {
    countRef.current = countRef.current + 1;
    console.log('useRef count:', countRef.current);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question 1.1: useState vs useRef</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Key Differences:</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">useState</h3>
            <ul className="space-y-3 text-blue-700">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Triggers re-render when value changes
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Returns current state value and setter function
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Used for values that affect UI rendering
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Component re-renders when state updates
              </li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-green-800 mb-4">useRef</h3>
            <ul className="space-y-3 text-green-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Does NOT trigger re-render when value changes
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Returns {'{ current: value }'} object
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Used for values that don't affect UI
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Component does NOT re-render when ref updates
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Live Demo:</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">useState Counter</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">{count}</p>
            <button 
              onClick={incrementState}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Increment (useState)
            </button>
            <p className="text-sm text-blue-600 mt-3">
              This will trigger a re-render and update the UI
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-green-800 mb-4">useRef Counter</h3>
            <p className="text-3xl font-bold text-green-600 mb-4">{countRef.current}</p>
            <button 
              onClick={incrementRef}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Increment (useRef)
            </button>
            <p className="text-sm text-green-600 mt-3">
              This will NOT trigger a re-render (check console)
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">When to Use Each:</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Use useState when:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Value affects UI rendering</li>
              <li>• Need to trigger re-renders</li>
              <li>• Managing form inputs</li>
              <li>• Toggle states (loading, visible, etc.)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 mb-2">Use useRef when:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Storing DOM elements</li>
              <li>• Tracking previous values</li>
              <li>• Storing timers/intervals</li>
              <li>• Values that don't affect UI</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Question1_1; 