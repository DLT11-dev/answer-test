import { useState, useCallback } from 'react';

// Custom useToggle hook
function useToggle(initialValue: boolean): [boolean, () => void, () => void] {
  const [state, setState] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setState(prev => !prev);
  }, []);
  
  const reset = useCallback(() => {
    setState(initialValue);
  }, [initialValue]);
  
  return [state, toggle, reset];
}

function Question1_3() {
  const [isOn, toggle, reset] = useToggle(false) as [boolean, () => void, () => void];
  const [isVisible, toggleVisible, resetVisible] = useToggle(true) as [boolean, () => void, () => void];
  const [isEnabled, toggleEnabled, resetEnabled] = useToggle(true) as [boolean, () => void, () => void];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question 1.3: useToggle Custom Hook</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Custom Hook Implementation:</h2>
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">useToggle Hook:</h3>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
{`function useToggle(initialValue: boolean): [boolean, () => void, () => void] {
  const [state, setState] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setState(prev => !prev);
  }, []);
  
  const reset = useCallback(() => {
    setState(initialValue);
  }, [initialValue]);
  
  return [state, toggle, reset];
}`}
          </pre>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">Features:</h3>
            <ul className="space-y-2 text-blue-700">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Takes initial boolean value as parameter
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Returns current state and toggle function
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Includes reset function to return to initial value
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Uses useCallback for performance optimization
              </li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">Usage:</h3>
            <ul className="space-y-2 text-green-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <code className="bg-gray-100 px-1 rounded">const [state, toggle, reset] = useToggle(false)</code>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <code className="bg-gray-100 px-1 rounded">toggle()</code> - switches state
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <code className="bg-gray-100 px-1 rounded">reset()</code> - returns to initial value
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Perfect for toggles, switches, and boolean states
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Live Examples:</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">Toggle Switch</h3>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700">Status:</span>
              <span className={`font-semibold ${isOn ? 'text-green-600' : 'text-red-600'}`}>
                {isOn ? 'ON' : 'OFF'}
              </span>
            </div>
            <div className="space-y-2">
              <button 
                onClick={toggle}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Toggle
              </button>
              <button 
                onClick={reset}
                className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">Visibility Toggle</h3>
            <div className="mb-4">
              {isVisible && (
                <div className="bg-green-100 border border-green-200 rounded-lg p-3 text-green-800">
                  This content is visible!
                </div>
              )}
            </div>
            <div className="space-y-2">
              <button 
                onClick={toggleVisible}
                className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {isVisible ? 'Hide' : 'Show'}
              </button>
              <button 
                onClick={resetVisible}
                className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-purple-800 mb-4">Enable/Disable</h3>
            <div className="mb-4">
              <input 
                type="text" 
                placeholder="Enter text..."
                disabled={!isEnabled}
                className={`w-full px-3 py-2 border rounded-lg ${
                  isEnabled 
                    ? 'border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200' 
                    : 'border-gray-200 bg-gray-100 text-gray-500'
                }`}
              />
            </div>
            <div className="space-y-2">
              <button 
                onClick={toggleEnabled}
                className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                {isEnabled ? 'Disable' : 'Enable'}
              </button>
              <button 
                onClick={resetEnabled}
                className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Benefits of useToggle Hook:</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Code Reusability:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Eliminates repetitive toggle logic</li>
              <li>• Consistent behavior across components</li>
              <li>• Easy to test and maintain</li>
              <li>• Reduces boilerplate code</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 mb-2">Performance:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Uses useCallback for memoization</li>
              <li>• Prevents unnecessary re-renders</li>
              <li>• Optimized function references</li>
              <li>• Efficient state management</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Question1_3; 