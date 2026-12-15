import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import {
  Home, About, Products, CategoryPage, ProductDetails, Categories,
  BestSellers, Quality, Contact, FAQ, Legal, NotFound, Admin
} from './pages/Pages'

function RouteContent() {
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  return <AnimatePresence mode="wait">
    <Routes location={location} key={location.pathname}>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/soap" element={<CategoryPage type="soap" />} />
        <Route path="/products/surf" element={<CategoryPage type="surf" />} />
        <Route path="/products/dishwash" element={<CategoryPage type="dishwash" />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/products/detergent" element={<CategoryPage type="detergent" />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<Legal type="privacy" />} />
        <Route path="/terms-and-conditions" element={<Legal type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </AnimatePresence>
}
export default function App() { return <RouteContent /> }