import React, { useState, useEffect } from 'react';
import UploadBox from '../components/UploadBox';
import DiagramViewer from '../components/DiagramViewer';
import ComponentList from '../components/ComponentList';
import { fetchComponents } from '../services/api';

const Dashboard = () => {
  const [imageUrl, setImageUrl] = useState(null);
  const [imageName, setImageName] = useState("");
  const [components, setComponents] = useState([]);
  const [selectedComponentId, setSelectedComponentId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (imageUrl) {
      setLoading(true);
      fetchComponents().then((data) => {
        setComponents(data);
        setLoading(false);
      });
    } else {
      setComponents([]);
      setSelectedComponentId(null);
    }
  }, [imageUrl]);

  const handleUpload = (url, name) => {
    setImageUrl(url);
    setImageName(name);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <header>
          <h1 className="text-2xl font-bold text-gray-800">Simple Diagram Dashboard</h1>
          <p className="text-gray-500 text-sm">Upload a diagram to analyze its components</p>
        </header>

        <section>
          <UploadBox onUpload={handleUpload} currentImageName={imageName} />
        </section>

        {/* Layout requirement: Two Columns on md+, scales vertically below md */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <DiagramViewer 
              imageUrl={imageUrl} 
              components={components}
              selectedComponentId={selectedComponentId}
            />
          </div>
          
          <div className="min-h-[350px] md:h-full">
            {loading ? (
              <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center">
                <p className="text-gray-500 animate-pulse font-medium">Detecting components...</p>
              </div>
            ) : (
              <ComponentList 
                components={components} 
                selectedComponentId={selectedComponentId}
                onSelectComponent={setSelectedComponentId}
              />
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;
