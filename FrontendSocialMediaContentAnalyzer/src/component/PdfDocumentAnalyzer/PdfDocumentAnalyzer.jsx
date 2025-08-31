import React, { useState } from "react";
import FileUpload from "../FileUpload/FileUpload";
import ResponsePage from "../ResponsePage/ResponsePage";
import "./PdfDocumentAnalyzer.css";

function PdfDocumentAnalyzer() {
  const [file, setFile] = useState(null);

  return (
    <div className='analyzer-container'>
      {/* Case 1: No file uploaded yet → only show FileUpload */}
      {!file && (
        <FileUpload
          file={file}
          setFile={setFile}
          fileType='pdf'
          maxSize={20} // 20MB
        />
      )}

      {/* Case 2: File uploaded → show preview + response */}
      {file && (
        <>
          <FileUpload
            file={file}
            setFile={setFile}
            fileType='pdf'
            maxSize={20}
          />
          <ResponsePage file={file} type="pdf"/>
        </>
      )}
    </div>
  );
}

export default PdfDocumentAnalyzer;
