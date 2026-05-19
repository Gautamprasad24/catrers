const mongoose = require('mongoose');

const catererSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: {
      type: String,
      required: [true, 'Caterer name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    pricePerPlate: {
      type: Number,
      required: [true, 'Price per plate is required'],
      min: [0, 'Price cannot be negative'],
    },
    cuisines: {
      type: [String],
      required: [true, 'At least one cuisine is required'],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'At least one cuisine must be provided',
      },
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
    },
    phone: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
      match: [/^\d{10}$/, 'Phone number must be a 10-digit Indian mobile number'],
    },
    whatsapp: {
      type: String,
      required: [true, 'WhatsApp number is required'],
      trim: true,
      match: [/^\d{10}$/, 'WhatsApp number must be a 10-digit Indian mobile number'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [600, 'Description cannot exceed 600 characters'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        delete ret._id;
        return ret;
      },
    },
    toObject: {
      transform: (doc, ret) => {
        delete ret._id;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Caterer', catererSchema);
