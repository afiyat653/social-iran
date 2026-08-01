import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './i18n'
import Header from './components/Header'
import Footer from './components/Footer'
import SupportWidget from './components/SupportWidget'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import Blog from './pages/Blog'
import Docs from './pages/Docs'
import Contact from './pages/Contact'
import About from './pages/About'
import ContactUs from './pages/ContactUs'
import Terms from './pages/Terms'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="page-shell">
        <Header />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <SupportWidget />
        <Footer />
      </div>
    </BrowserRouter>
  )
}
