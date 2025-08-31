# Social Media Content Analyzer

## GitHub Repository

[Social Media Content Analyzer](https://github.com/SanyamGupta08/SocialMediaContentAnalyzer)

---

## Overview

The **Social Media Content Analyzer** is a web application that allows users to **upload PDFs or images** and receive a detailed analysis of the content. It provides:

- Text extraction (OCR for images, direct parsing for PDFs)  
- Content safety checks (safe to upload on the internet)  
- Description and summary generation  
- Hashtag suggestions  
- Additional suggestions for improving or sharing content  

The analysis is powered by **Google Vision API** for text extraction from images and **Google Gemini API** for generating insights and structured responses.

---

## Features

1. **File Upload**  
   - Drag-and-drop or click-to-upload interface  
   - Supports **PDF and image files**  
   - File size validation (configurable via props)  
   - Live preview of uploaded files (images or embedded PDFs)  

2. **Dynamic Response Rendering**  
   - Automatically analyzes uploaded file  
   - Displays results dynamically in a **single dropdown**  
   - Dropdown keys are capitalized for readability  
   - Array values (hashtags, suggestions) are displayed cleanly  
   - Extra fields in response are automatically rendered  

3. **Backend Integration**  
   - Single Express route for **PDF analysis** (`/api/v1/analyze-pdf`)  
   - Single Express route for **Image analysis** (`/api/v1/analyze-image`)  
   - Handles text extraction and content insight generation  

---

## Libraries Used

### Frontend

- **React** – UI framework for building responsive components  
- **React Hooks (`useState`, `useEffect`)** – State management and side effects  
- **CSS** – For drag-and-drop styling, file previews, and dropdown  

### Backend

- **Express** – Web server for handling API routes  
- **Multer** – Handling file uploads via `multipart/form-data`  
- **pdf-parse** – Extract text from PDF files  
- **node-fetch** – Making HTTP requests to Google Vision API  
- **@google/generative-ai** – Accessing Google Gemini for content analysis  
- **dotenv** – Managing environment variables for API keys  

---

## Project Structure

### Backend

BackendSocialMediaContentAnalyzer/
├─ src/
│ ├─ config/
│ │ └─ server-config.js # API keys and config
│ ├─ controller/
│ │ └─ index.js # PDF/Image analysis controller
│ ├─ routes/
│ │ ├─ index.js # Main routes
│ │ └─ v1/index.js # Versioned API routes
│ ├─ index.js # Server entry
├─ uploads/ # Temporary file uploads
├─ package.json

shell
Copy code

### Frontend

FrontendSocialMediaContentAnalyzer/
├─ src/
│ ├─ component/
│ │ ├─ FileUpload/
│ │ ├─ ResponsePage/
│ │ ├─ PdfDocumentAnalyzer/
│ │ ├─ ScannedDocumentAnalyzer/
│ │ ├─ Home/
│ │ ├─ Nav/
│ │ └─ Footer/
│ ├─ router/Router.jsx
│ ├─ App.jsx
│ ├─ main.jsx
│ └─ index.css
├─ public/
├─ package.json
├─ vite.config.js

markdown
Copy code

---

## Flow Explanation

1. **User Uploads File**  
   - User selects a file or drags it into the **FileUpload** component.  
   - File type (`image` or `pdf`) and max size are validated.  
   - The parent component’s `file` state is updated.

2. **File Passed to ResponsePage**  
   - `ResponsePage` detects the uploaded file via `useEffect`.  
   - Sends the file to either:
     - `/api/v1/analyze-pdf` for PDFs  
     - `/api/v1/analyze-image` for images

3. **Backend Processing**  
   - **PDF**: Extract text using `pdf-parse`.  
   - **Image**: Convert to Base64 and send to Google Vision API for OCR.  
   - Extracted text (and image for images) is sent to Google Gemini API.  
   - Gemini API returns a structured JSON response:

```json
{
  "extractedText": "Text from file",
  "internet": "safe or unsafe",
  "description": "Short description",
  "summary": "Short summary",
  "hashtags": ["tag1","tag2"],
  "suggestions": ["suggestion1","suggestion2"]
}
Frontend Display

Response JSON is stored in ResponsePage state.

Dropdown dynamically lists all keys from the response.

Selecting a key displays its corresponding value.

Headings are automatically capitalized, arrays displayed cleanly.

User Interaction

Users can switch keys in the dropdown to see different information.

Changing the uploaded file triggers a new analysis automatically.

Installation
Clone the repository:

bash
Copy code
git clone https://github.com/SanyamGupta08/SocialMediaContentAnalyzer.git
cd SocialMediaContentAnalyzer
Install backend dependencies:

bash
Copy code
cd BackendSocialMediaContentAnalyzer
npm install
Install frontend dependencies:

bash
Copy code
cd ../FrontendSocialMediaContentAnalyzer
npm install
Create .env file in the backend directory:

bash
Copy code
cd BackendSocialMediaContentAnalyzer
touch .env
Add the following inside .env (replace placeholders with your real keys):

env
Copy code
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_VISION_API_KEY=your_google_vision_api_key_here
Warning: Do not commit your API keys to public repositories.

Running the Application
Backend
bash
Copy code
cd BackendSocialMediaContentAnalyzer
npm start
Server runs on: http://localhost:3000

Frontend
bash
Copy code
cd FrontendSocialMediaContentAnalyzer
npm start
Frontend runs on: http://localhost:5173 (Vite dev server)

Making API Calls
PDF Analysis
Endpoint: POST /api/v1/analyze-pdf
Body: multipart/form-data

Key	Value
file	PDF file object

Response: JSON as above

Image Analysis
Endpoint: POST /api/v1/analyze-image
Body: multipart/form-data

Key	Value
file	Image file object

Response: JSON as above

Example Using Postman
Set method to POST

URL: http://localhost:3000/api/v1/analyze-image

Body → form-data → key file → select an image

Send request → view JSON response

Notes
Maximum file size is configurable in FileUpload component props.

Dropdown keys are dynamically generated from the response JSON.

Supports both images and PDFs without creating separate pages.

Headings and dropdown keys are automatically capitalized for readability.