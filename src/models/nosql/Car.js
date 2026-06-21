import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
    name: String,
    brand: String,
    year: Number
});

export default mongoose.model('Car', carSchema);