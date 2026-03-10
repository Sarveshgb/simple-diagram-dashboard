import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

const DiagramViewer = ({ imageUrl, components, selectedComponentId }) => {
  if (!imageUrl) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-gray-400">Upload an image to view the diagram</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col h-full min-h-[400px]">
      <TransformWrapper initialScale={1} minScale={0.5} maxScale={4} centerOnInit>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="bg-gray-100 p-3 flex gap-2 border-b border-gray-200">
              <button type="button" onClick={() => zoomIn()} className="px-3 py-1 bg-white rounded shadow-sm hover:bg-gray-50 text-gray-700 text-sm font-medium">
                Zoom In +
              </button>
              <button type="button" onClick={() => zoomOut()} className="px-3 py-1 bg-white rounded shadow-sm hover:bg-gray-50 text-gray-700 text-sm font-medium">
                Zoom Out -
              </button>
              <button type="button" onClick={() => resetTransform()} className="px-3 py-1 bg-white rounded shadow-sm hover:bg-gray-50 text-gray-700 text-sm font-medium ml-auto">
                Reset View
              </button>
            </div>
            
            <div className="flex-1 overflow-hidden relative">
              <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                <div className="relative inline-block">
                  <img src={imageUrl} alt="Uploaded diagram" className="max-w-full max-h-[600px] object-contain block"/>
                  
                  {/* Overlays for the Bonus Visualization */}
                  {components.map((comp) => {
                    const isSelected = selectedComponentId === comp.id;
                    if (!comp.box) return null;
                    
                    return (
                      <div
                        key={comp.id}
                        className={`absolute border-2 transition-all duration-300 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-500/20 z-10 scale-105 shadow-md' 
                            : 'border-transparent hover:border-blue-300 hover:bg-blue-300/10'
                        }`}
                        style={{
                          top: comp.box.top, left: comp.box.left,
                          width: comp.box.width, height: comp.box.height,
                        }}
                      />
                    );
                  })}
                </div>
              </TransformComponent>
            </div>
          </>
        )}
      </TransformWrapper>
    </div>
  );
};

export default DiagramViewer;
