import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

const UploadBox = ({ onUpload, currentImageName }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const previewUrl = URL.createObjectURL(file);
      onUpload(previewUrl, file.name);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/jpeg': [], 'image/png': [] }, maxFiles: 1
  });

  return (
    <div 
      {...getRootProps()} 
      className={`p-8 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors duration-200
        ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white hover:bg-gray-50'}`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-2">
        {currentImageName ? (
           <>
             <p className="text-sm font-semibold text-green-600">Current file: {currentImageName}</p>
             <p className="text-xs text-gray-400">Click or drag a new image here to replace</p>
           </>
        ) : (
           <>
             <p className="text-sm font-medium text-gray-700">Drag & drop a diagram image here, or click to select</p>
             <p className="text-xs text-gray-500">Supports PNG, JPG</p>
           </>
        )}
      </div>
    </div>
  );
};

export default UploadBox;
