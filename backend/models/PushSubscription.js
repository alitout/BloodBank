import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  endpoint: { type: String, required: true, unique: true },
  uid: { type: String, required: true, index: true },
  keys: {
    p256dh: { type: String, required: true },
    auth: { type: String, required: true },
  },
  language: { type: String, enum: ['ar', 'en'], default: 'en' },
  seen: [String],
}, { timestamps: true });

export default mongoose.model('PushSubscription', schema);
