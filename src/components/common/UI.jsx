import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export function SectionHeading({ eyebrow, title, text, light=false, center=false }) {
  return <div className={`${center?'text-center mx-auto':''} max-w-2xl mb-10`}>
    {eyebrow && <p className={`eyebrow ${light?'text-lime':''}`}>{eyebrow}</p>}
    <h2 className={`section-title ${light?'text-white':''}`}>{title}</h2>
    {text && <p className={`mt-4 leading-7 ${light?'text-white/65':'text-slate-500'}`}>{text}</p>}
  </div>
}
export function ButtonLink({ to, children, light=false }) {
  return <Link to={to} className={`btn ${light?'btn-light':'btn-primary'}`}>{children}<ArrowUpRight size={17}/></Link>
}
export function Image({ src, alt, className='' }) {
  return <img src={src} alt={alt} loading="lazy" className={className} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=900&q=80'}} />
}
export function ProductCard({ product }) {
  const { addToCart } = useCart()
  return <motion.article layout whileHover={{ y:-7 }} className="product-card">
    <Link to={`/products/${product.id}`} className="product-image-wrap">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <Image src={product.image} alt={`${product.name} product photography`} className="product-image"/>
    </Link>
    <div className="p-5">
      <p className="text-xs uppercase tracking-[.16em] text-emerald-700 font-bold">{product.label}</p>
      <Link to={`/products/${product.id}`}><h3 className="font-display text-lg font-extrabold mt-2 hover:text-emerald-800">{product.name}</h3></Link>
      <p className="text-sm text-slate-500 leading-6 mt-2 min-h-[48px]">{product.description}</p>
      <div className="flex items-center justify-between mt-5">
        <span className="font-display font-extrabold text-lg">Rs. {product.price}</span>
        <button onClick={()=>addToCart(product)} className="add-btn">Add <span>+</span></button>
      </div>
    </div>
  </motion.article>
}
export function Feature({ icon:Icon=Sparkles, title, text }) {
  return <div className="feature-card"><span className="feature-icon"><Icon size={21}/></span><h3>{title}</h3><p>{text}</p></div>
}
export function CTA({ title='A little more care in every corner.', text='Explore everyday essentials made for the rhythm of your home.', image }) {
  return <section className="container-shell"><div className="cta-panel" style={image?{backgroundImage:`linear-gradient(90deg,rgba(12,49,40,.94),rgba(12,49,40,.65)),url(${image})`}:{}}>
    <div className="max-w-xl relative z-10"><p className="eyebrow text-lime">THE BASTAN DIFFERENCE</p><h2 className="font-display text-3xl md:text-5xl font-extrabold text-white leading-tight">{title}</h2><p className="text-white/70 mt-4 leading-7">{text}</p><div className="mt-7"><ButtonLink to="/products" light>Explore products</ButtonLink></div></div>
  </div></section>
}
export function CheckItem({ children }) { return <div className="flex gap-3 items-start"><span className="check-icon"><Check size={15}/></span><span className="text-slate-600 leading-6">{children}</span></div> }