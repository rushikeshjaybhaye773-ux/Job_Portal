import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-gray-100 py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-[#F83002]">Job Hunt</h1>
            <p className="text-sm text-gray-500 mt-2">© 2026 JobHunt Inc. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-[#F83002] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#F83002] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#F83002] transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
