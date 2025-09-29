import React from 'react'
import WebsiteTemplate from './templates/WebsiteTemplate'

// Default data for development
const defaultWebsite = {
  domain: "example.com",
  title: "Example Website",
  description: "This is an example website description.",
  phone: "0123456789",
  address: "123 Example Street, Dhaka"
};

function App() {
  return <WebsiteTemplate website={defaultWebsite} />;
}

export default App;