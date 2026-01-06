import mongoose from 'mongoose';

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    
    // --- PHẦN BỘ SƯU TẬP ---
    productCollection: {
      type: String,     
      required: false,  
      default: null,    
    },

    description: {
      type: String,
      required: true,
    },
    material: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },

  
    isStopSelling: {
      type: Boolean,
      required: true,
      default: false, 
    },


    discount: {
      type: Number,
      required: false,
      default: 0,
    },
    purchaseCount: {
      type: Number,
      required: false,
      default: 0,
    },
    isPromotional: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;