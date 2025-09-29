import React from 'react'
import Hero from '../components/Hero'
import Contact from '../components/Contact'

export default function WebsiteTemplate({ website }) {
  return (
    <div className="min-h-screen bg-white">
      <Hero title={website.title} />
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">About Us</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            {website.description}
          </p>
        </div>
      </main>
      <Contact phone={website.phone} address={website.address} />
      
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 {website.domain}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}