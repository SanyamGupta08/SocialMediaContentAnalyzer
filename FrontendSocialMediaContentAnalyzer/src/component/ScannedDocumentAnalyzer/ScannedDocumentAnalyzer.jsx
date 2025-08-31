import React, { useState } from "react";
import FileUpload from "../FileUpload/FileUpload";
import ResponsePage from "../ResponsePage/ResponsePage";
import "./ScannedDocumentAnalyzer.css";

function ScannedDocumentAnalyzer() {
  const [file, setFile] = useState(null);
  console.log("new File", file);
  return (
    <div className='analyzer-container'>
      {/* Case 1: No file uploaded yet → only show FileUpload */}
      {!file && (
        <FileUpload
          file={file}
          setFile={setFile}
          fileType='image'
          maxSize={10} // 10MB
        />
      )}

      {/* Case 2: File uploaded → show preview + response */}
      {file && (
        <>
          <FileUpload
            file={file}
            setFile={setFile}
            fileType='image'
            maxSize={10}
          />
          <ResponsePage file={file} type="image"/>
        </>
      )}
    </div>
  );
}

export default ScannedDocumentAnalyzer;
