import mongoose from 'mongoose'

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  range: {
    type: String,
    trim: true,
  },
  available: {
    type: Boolean,
    required: true,
  },
  imageUrl: {
    type: String,
    trim: true,
  },
})

const Car = mongoose.model('Car', carSchema)

export default Car
