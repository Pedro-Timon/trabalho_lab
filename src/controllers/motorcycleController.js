import Motorcycle from '../models/nosql/Motorcycle.js';

export const createMotorcycle = async (req, res) => {
    const motorcycle = await Motorcycle.create(req.body);
    res.status(201).json(motorcycle);
};

export const getMotorcycles = async (req, res) => {
    const motorcycles = await Motorcycle.find();
    res.json(motorcycles);
};

export const getMotorcycleById = async (req, res) => {
    const motorcycle = await Motorcycle.findById(req.params.id);

    if (!motorcycle) {
        return res.status(404).json({
            message: 'Moto não encontrada'
        });
    }

    res.json(motorcycle);
};

export const updateMotorcycle = async (req, res) => {
    const motorcycle =
        await Motorcycle.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(motorcycle);
};

export const deleteMotorcycle = async (req, res) => {
    await Motorcycle.findByIdAndDelete(req.params.id);

    res.status(204).send();
};