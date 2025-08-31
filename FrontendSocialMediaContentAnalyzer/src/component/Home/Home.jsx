import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className='container'>
      <section className='about'>
        <h2>About</h2>
        <p>
          SocialMediaContentAnalyzer helps users analyze different types of
          content such as PDFs and scanned image documents. It extracts text,
          identifies relevant tags, provides insights, and checks whether the
          content is safe to upload.
        </p>
      </section>

      {/* Steps Section */}
      <section className='steps'>
        <h2>Steps to Analyze Content</h2>
        <div className='cards'>
          {/* PDF Section */}
          <div className='card'>
            <h3>📄 Analyzing PDF</h3>
            <ul>
              <li>Upload your PDF document.</li>
              <li>Extracts text and metadata automatically.</li>
              <li>Generates related tags for easy categorization.</li>
              <li>Checks if content is safe to upload.</li>
              <li>Provides suggestions for improvement.</li>
            </ul>
            <Link to='/analyze-pdf-document'>
              <button className='upload-btn'>Upload PDF</button>
            </Link>
          </div>

          {/* Scanned Document Section */}
          <div className='card'>
            <h3>🖼️ Analyzing Scanned Document</h3>
            <ul>
              <li>Upload a single scanned image document.</li>
              <li>If text exists, it will be extracted.</li>
              <li>Generates related tags based on content.</li>
              <li>Provides a summary about the document.</li>
              <li>Checks if it’s safe to upload.</li>
              <li>Offers smart suggestions for clarity & improvement.</li>
            </ul>
            <Link to='/analyze-scanned-document'>
              <button className='upload-btn'>Upload Image</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
