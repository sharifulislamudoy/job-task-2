import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseCSV } from '../utils/csvParser.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const websiteTemplate = (website) => `import React from 'react'
import ReactDOM from 'react-dom/client'
import WebsiteTemplate from '../templates/WebsiteTemplate.jsx'
import '../index.css'

const websiteData = ${JSON.stringify(website, null, 2)}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WebsiteTemplate website={websiteData} />
  </React.StrictMode>,
)
`;

async function generateWebsites() {
  try {
    // Read CSV file
    const csvContent = fs.readFileSync(
      path.join(__dirname, '../../websites.csv'), 
      'utf8'
    );
    
    // Parse CSV
    const websites = await parseCSV(csvContent);
    
    // Create build directory if it doesn't exist
    const buildDir = path.join(__dirname, '../../build');
    if (!fs.existsSync(buildDir)) {
      fs.mkdirSync(buildDir, { recursive: true });
    }
    
    // Generate individual websites
    for (const website of websites) {
      const websiteDir = path.join(buildDir, website.domain);
      
      // Create website directory
      if (!fs.existsSync(websiteDir)) {
        fs.mkdirSync(websiteDir, { recursive: true });
      }
      
      // Create main.jsx for the website
      const mainJsxContent = websiteTemplate(website);
      fs.writeFileSync(path.join(websiteDir, 'main.jsx'), mainJsxContent);
      
      // Copy index.html
      const indexHtmlContent = fs.readFileSync(
        path.join(__dirname, '../../index.html'), 
        'utf8'
      );
      fs.writeFileSync(path.join(websiteDir, 'index.html'), indexHtmlContent);
      
      console.log(`Generated website: ${website.domain}`);
    }
    
    console.log('All websites generated successfully!');
  } catch (error) {
    console.error('Error generating websites:', error);
  }
}

generateWebsites();