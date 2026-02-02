import React, { useState } from 'react';
import api from '../api/api';

const ImageUploader = ({ productId }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('ProductId', productId);
    
    // Append multiple files for the gallery
    selectedFiles.forEach(file => {
      formData.append('Images', file);
    });

    try {
      await api.post('/ProductImages/upload-multiple', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("Images uploaded successfully!");
    } catch (err) {
      alert("Upload failed. Ensure images are < 5MB.");
    }
  };

  return (
    <div className="p-4 border-2 border-dashed border-gray-200 rounded-lg">
      <input 
        type="file" 
        multiple 
        onChange={(e) => setSelectedFiles(Array.from(e.target.files))} 
        className="block w-full text-sm text-gray-500"
      />
      <button 
        onClick={handleUpload}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Upload Gallery
      </button>
    </div>
  );
};