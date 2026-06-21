import mongoose from 'mongoose';

const clothingBrandSchema = new mongoose.Schema({
    name: String,
    country: String
});

export default mongoose.model(
    'ClothingBrand',
    clothingBrandSchema
);