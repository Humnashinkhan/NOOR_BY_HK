import mongoose from 'mongoose'
import connectDB from './config/db.js'
import Product from './models/Product.js'

const products = [
  { name: 'Aara Pendant', description: 'A fine gold-tone pendant.', price: 899, category: 'necklaces', stock: 20, isBestSeller: true },
  { name: 'Meher Hoops', description: 'Light everyday hoop earrings.', price: 599, category: 'earrings', stock: 35 },
  { name: 'Zoya Ring', description: 'A slim stackable ring.', price: 449, category: 'rings', stock: 40 },
  { name: 'Inaya Bracelet', description: 'A delicate chain bracelet.', price: 749, category: 'bracelets', stock: 15, isBestSeller: true },
]

await connectDB()

try {
  await Product.deleteMany()
  await Product.insertMany(products)
  console.log('Sample products added')
} catch (error) {
  console.error('Seeding failed:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}