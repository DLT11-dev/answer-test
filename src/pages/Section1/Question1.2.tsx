import { useState } from 'react';

// Fixed UserList component
function UserList() {
  const [users] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  const handleUserClick = (userId: number) => {
    setSelectedUser(userId);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question 1.2: Fix UserList Component</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Issues Found in Original Code:</h2>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-red-800 mb-4">🚨 Critical Issues:</h3>
          <ul className="space-y-2 text-red-700">
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <strong>Missing key prop:</strong> React warning for list items without unique keys
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <strong>Incorrect setSelectedUser logic:</strong> Was setting to user object instead of user ID
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <strong>Missing useState import:</strong> Component couldn't use state
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <strong>Poor styling:</strong> No visual feedback for selected state
            </li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-4">✅ Fixes Applied:</h3>
          <ul className="space-y-2 text-green-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Added <code className="bg-gray-100 px-1 rounded">key=&#123;user.id&#125;</code> to list items
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Fixed <code className="bg-gray-100 px-1 rounded">setSelectedUser(user.id)</code> logic
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Added proper TypeScript typing for selectedUser state
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Improved styling with Tailwind CSS classes
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Fixed UserList Component:</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">User List:</h3>
            <div className="space-y-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  onClick={() => handleUserClick(user.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedUser === user.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <h4 className="font-semibold text-gray-800">{user.name}</h4>
                  <p className="text-gray-600 text-sm">{user.email}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Selected User:</h3>
            {selectedUser ? (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800">
                  {users.find(user => user.id === selectedUser)?.name}
                </h4>
                <p className="text-blue-600">
                  {users.find(user => user.id === selectedUser)?.email}
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-500">
                No user selected
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Improvements:</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Performance:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Added unique key prop for React optimization</li>
              <li>• Proper state management with useState</li>
              <li>• Efficient user selection logic</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 mb-2">User Experience:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Visual feedback for selected state</li>
              <li>• Hover effects for better interactivity</li>
              <li>• Clear display of selected user information</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserList; 