import ClothingBrand from '../models/nosql/ClothingBrand.js';

export const createClothingBrand = async (req, res) => {
    const brand = await ClothingBrand.create(req.body);
    res.status(201).json(brand);
};

export const getClothingBrands = async (req, res) => {
    const brands = await ClothingBrand.find();
    res.json(brands);
};

export const getClothingBrandById = async (req, res) => {
    const brand = await ClothingBrand.findById(req.params.id);

    if (!brand) {
        return res.status(404).json({
            message: 'Marca de roupa não encontrada'
        });
    }

    res.json(brand);
};

export const updateClothingBrand = async (req, res) => {
    const brand =
        await ClothingBrand.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(brand);
};

export const deleteClothingBrand = async (req, res) => {
    await ClothingBrand.findByIdAndDelete(req.params.id);

    res.status(204).send();
};