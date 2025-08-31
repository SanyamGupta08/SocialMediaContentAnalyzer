import React, { useState } from "react";
import "./FileUpload.css"; // Import external CSS

export default function FileUpload({ file, setFile, fileType, maxSize }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    // Validate size
    const maxBytes = maxSize * 1024 * 1024; // MB -> Bytes
    if (selectedFile.size > maxBytes) {
      alert(`File size exceeds the maximum limit of ${maxSize} MB`);
      return;
    }

    // Validate type
    if (fileType === "image" && !selectedFile.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }
    if (fileType === "pdf" && selectedFile.type !== "application/pdf") {
      alert("Please upload a valid PDF file.");
      return;
    }

    // Create a **new File object** to ensure React detects change
    const newFile = new File([selectedFile], selectedFile.name, {
      type: selectedFile.type,
    });

    setFile(newFile);

    
  };

  const handleFileChange = (e) => {
    handleFileSelect(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`file-upload ${isDragging ? "dragging" : ""}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {!file ? (
        <>
          <p className='upload-text'>
            Drag & Drop {fileType.toUpperCase()} (Max {maxSize}MB) here or click
            below
          </p>
          <input
            type='file'
            accept={fileType === "image" ? "image/*" : "application/pdf"}
            onChange={handleFileChange}
          />
        </>
      ) : (
        <div className='preview-container'>
          {fileType === "image" ? (
            <img
              src={URL.createObjectURL(file)}
              alt='Preview'
              className='preview-image'
            />
          ) : (
            <embed
              src={URL.createObjectURL(file)}
              type='application/pdf'
              className='preview-pdf'
            />
          )}
          <button className='remove-btn' onClick={() => setFile(null)}>
            Remove File
          </button>
        </div>
      )}
    </div>
  );
}
