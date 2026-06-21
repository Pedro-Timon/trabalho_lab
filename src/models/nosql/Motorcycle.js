import mongoose from 'mongoose';

const motorcycleSchema = new mongoose.Schema({
    name: String,
    brand: String,
    year: Number
});

export default mongoose.model('Motorcycle', motorcycleSchema);