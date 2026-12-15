import { images } from './images'

export const products = [
  { id:'bastan-care-soap', name:'BASTAN Care Soap', category:'soap', label:'Daily care', price:180, description:'A refreshing everyday cleansing bar for a clean, comfortable feel.', image:images.soap, badge:'Featured' },
  { id:'bastan-dishwash-liquid', name:'BASTAN Dishwashing Liquid', category:'dishwash', label:'Kitchen care', price:320, description:'A daily dishwashing companion for a clean and fresh kitchen routine.', image:images.kitchen, badge:'Popular' },
  { id:'bastan-dishwash-bar', name:'BASTAN Dishwashing Bar', category:'dishwash', label:'Dish care', price:140, description:'A practical dishwashing bar for everyday kitchen cleaning.', image:images.cleanHome },
  { id:'bastan-bath-soap', name:'BASTAN Bathing Soap', category:'soap', label:'Bath & body', price:170, description:'A refreshing bathing soap for your everyday personal-care routine.', image:images.soap, badge:'Best seller' },
  { id:'bastan-herbal-bath-soap', name:'BASTAN Herbal Bath Soap', category:'soap', label:'Bath & body', price:200, description:'A gentle-feeling daily bathing bar concept with a fresh finish.', image:images.texture },
  { id:'bastan-fresh-soap', name:'BASTAN Fresh Soap', category:'soap', label:'Fresh feeling', price:190, description:'A fresh-feeling cleansing experience for your daily routine.', image:images.texture },
  { id:'bastan-laundry-wash', name:'BASTAN Laundry Wash', category:'surf', label:'Laundry care', price:420, description:'A household laundry-care essential for everyday washing needs.', image:images.laundry, badge:'Popular' },
  { id:'bastan-handwash', name:'BASTAN Hand Wash', category:'soap', label:'Hand care', price:280, description:'A convenient hand-cleansing essential for everyday use.', image:images.bathroom },
  { id:'bastan-power-surf', name:'BASTAN Power Surf', category:'surf', label:'Fabric care', price:460, description:'A practical laundry powder concept for a fresh laundry routine.', image:images.cleanHome },
  { id:'bastan-liquid-detergent', name:'BASTAN Liquid Detergent', category:'detergent', label:'Home cleaning', price:520, description:'A versatile cleaning companion for your home-care routine.', image:images.detergent },
  { id:'bastan-home-clean', name:'BASTAN Home Cleaner', category:'detergent', label:'Surface care', price:350, description:'An everyday home-cleaning essential for a cared-for space.', image:images.kitchen, badge:'New' }
]
export const categories = [
  { id:'soap', title:'Soap & Personal Care', subtitle:'Everyday freshness and care', image:images.soap, to:'/products/soap' },
  { id:'surf', title:'Surf & Laundry', subtitle:'Care for your daily laundry', image:images.laundry, to:'/products/surf' },
  { id:'dishwash', title:'Dishwashing Care', subtitle:'For a sparkling-clean kitchen', image:images.kitchen, to:'/products/dishwash' },
  { id:'detergent', title:'Home Cleaning', subtitle:'Thoughtful care for every room', image:images.detergent, to:'/products/detergent' }
]