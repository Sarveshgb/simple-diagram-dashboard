import React from 'react';

const ComponentList = ({ components, selectedComponentId, onSelectComponent }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 flex flex-col h-full overflow-hidden">
      <div className="bg-gray-100 p-3 border-b border-gray-200">
        <h2 className="font-semibold text-gray-700">Detected Components</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {components.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-6">No components available.</p>
        ) : (
          <ul className="space-y-1">
            {components.map((comp) => (
              <li key={comp.id}>
                <button
                  onClick={() => onSelectComponent(comp.id)}
                  className={`w-full text-left px-4 py-3 rounded-md transition-colors ${
                    selectedComponentId === comp.id
                      ? 'bg-blue-100 text-blue-800 font-semibold'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{comp.name}</span>
                    <span className="text-xs opacity-60">ID: {comp.id}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ComponentList;
