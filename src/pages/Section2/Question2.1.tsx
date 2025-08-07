import { useState, useEffect, useRef } from 'react';

function UserProfile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const isMountedRef = useRef(true);

  // Fetch user data on mount
  useEffect(() => {
    const abortController = new AbortController();
    
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Starting API call...');
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
          signal: abortController.signal
        });
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch user: ${response.status}`);
        }
        
        const userData = await response.json();
        console.log('User data received:', userData);
        
        setUser(userData);
        setEditName(userData.name);
        setLoading(false);
        console.log('Loading set to false, user set to:', userData.name);
        
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUser();

    return () => {
      abortController.abort();
      isMountedRef.current = false;
    };
  }, []);

  // Optimistic update for name editing
  const handleSaveName = async () => {
    if (!editName.trim()) return;
    
    const originalName = user.name;
    
    setUser((prev: any) => ({ ...prev, name: editName }));
    setEditing(false);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (err) {
      if (isMountedRef.current) {
        setUser((prev: any) => ({ ...prev, name: originalName }));
        setError('Failed to update name');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-600">
        <div className="text-xl mb-4">Loading user profile...</div>
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span>Fetching data from API...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700">
        <h3 className="text-lg font-semibold mb-2">Error: {error}</h3>
        <p>Failed to load user data. Please try again later.</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12 text-gray-600">
        No user data available
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Profile</h2>
      
      {editing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name:</label>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveName()}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handleSaveName}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Save
            </button>
            <button 
              onClick={() => {
                setEditing(false);
                setEditName(user.name);
              }}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Name: {user.name}</h3>
            <div className="space-y-2 text-gray-600">
              <p><span className="font-medium">Email:</span> {user.email}</p>
              <p><span className="font-medium">Phone:</span> {user.phone}</p>
              <p><span className="font-medium">Website:</span> {user.website}</p>
            </div>
          </div>
          <button 
            onClick={() => setEditing(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit Name
          </button>
        </div>
      )}
    </div>
  );
}

function Question2_1() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question 2.1: UserProfile Component</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Features Implemented:</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">✅ Core Features:</h3>
            <ul className="space-y-2 text-green-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Fetches user data from API on mount
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Shows loading state while fetching
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Handles and displays errors appropriately
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Allows editing user name with optimistic updates
              </li>
            </ul>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">🔧 Technical Features:</h3>
            <ul className="space-y-2 text-blue-700">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Cancels request if component unmounts
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Uses AbortController for request cancellation
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Optimistic updates for better UX
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Proper error handling with try/catch
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">API Endpoint:</h2>
        <code className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg font-mono">
          https://jsonplaceholder.typicode.com/users/1
        </code>
      </div>

      <UserProfile />

      <div className="bg-gray-50 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Technical Details:</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">State Management:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• <code className="bg-gray-100 px-1 rounded">useState</code> for user data, loading, error states</li>
              <li>• <code className="bg-gray-100 px-1 rounded">useRef</code> to track mounted state</li>
              <li>• Optimistic updates for immediate UI feedback</li>
              <li>• Proper cleanup on component unmount</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 mb-2">Error Handling:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Network error handling with try/catch</li>
              <li>• AbortError handling for cancelled requests</li>
              <li>• User-friendly error messages</li>
              <li>• Graceful fallback states</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Question2_1; 