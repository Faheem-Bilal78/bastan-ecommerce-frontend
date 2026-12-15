import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { motion } from 'framer-motion'
const nav = [['Home','/'],['About','/about'],['Products','/products'],['Categories','/categories'],['Best Sellers','/best-sellers'],['Quality','/quality'],['Contact','/contact'],['Admin','/admin']]
export default function Layout(){
 const [open,setOpen]=useState(false); const {count}=useCart()
 return <><div className="announcement">A cleaner, fresher everyday starts here <span>✦</span> Discover the BASTAN collection</div>
 <header className="site-header"><div className="container-shell nav-inner">
  <Link to="/" className="brand"><span className="brand-mark">B</span><span>BASTAN<small>EVERYDAY CARE, ELEVATED</small></span></Link>
  <nav className="desktop-nav">{nav.map(([label,to])=><NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}</nav>
  <div className="flex items-center gap-3"><Link to="/products" className="cart-link" aria-label="Shopping cart"><ShoppingBag size={19}/><span>{count}</span></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
 </div>{open&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} className="mobile-nav">{nav.map(([label,to])=><NavLink onClick={()=>setOpen(false)} key={to} to={to}>{label}</NavLink>)}</motion.nav>}</header>
 <main><Outlet/></main>
 <footer className="footer"><div className="container-shell"><div className="grid md:grid-cols-4 gap-10 py-16">
  <div className="md:col-span-1"><Link to="/" className="brand brand-footer"><span className="brand-mark">B</span><span>BASTAN<small>EVERYDAY CARE, ELEVATED</small></span></Link><p className="text-white/55 text-sm leading-7 mt-5 max-w-xs">Thoughtful household and personal-care essentials for the moments that make a house feel like home.</p></div>
  <div><h4>Explore</h4><div className="footer-links"><Link to="/about">Our story</Link><Link to="/products">All products</Link><Link to="/best-sellers">Best sellers</Link><Link to="/quality">Our quality</Link></div></div>
  <div><h4>Product range</h4><div className="footer-links"><Link to="/products/soap">Soap & care</Link><Link to="/products/surf">Surf & laundry</Link><Link to="/products/dishwash">Dishwashing care</Link><Link to="/products/detergent">Home cleaning</Link><Link to="/categories">All categories</Link></div></div>
  <div><h4>Stay connected</h4><p className="text-white/55 text-sm leading-7">Have a question? We would love to hear from you.</p><Link to="/contact" className="footer-contact">Get in touch ↗</Link><div className="footer-links mt-5"><Link to="/faq">FAQs</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms-and-conditions">Terms & conditions</Link></div></div>
 </div><div className="footer-bottom"><span>© {new Date().getFullYear()} BASTAN. All rights reserved.</span><span>Made for everyday living.</span></div></div></footer></>
}