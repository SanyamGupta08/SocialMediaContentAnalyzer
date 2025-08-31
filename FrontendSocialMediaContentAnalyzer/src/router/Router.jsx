import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import App from "../App";
import Home from "../component/Home/Home";

const ScannedDocumentAnalyzer = lazy(() =>
  import("../component/ScannedDocumentAnalyzer/ScannedDocumentAnalyzer")
);

const PdfDocumentAnalyzer = lazy(() =>
  import("../component/PdfDocumentAnalyzer/PdfDocumentAnalyzer")
);

function Router() {
  return (
    <Routes>
      <Route path='/' element={<App />}>
        <Route path='/' element={<Home />} />
        <Route path='/analyze-pdf-document' element={<PdfDocumentAnalyzer />} />
        <Route
          path='/analyze-scanned-document'
          element={<ScannedDocumentAnalyzer />}
        />
      </Route>
    </Routes>
  );
}

export default Router;
