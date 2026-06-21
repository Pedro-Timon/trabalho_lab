import Car from '../models/nosql/Car.js';

export const createCar = async (req, res) => {
    const car = await Car.create(req.body);
    res.status(201).json(car);
};

export const getCars = async (req, res) => {
    const cars = await Car.find();
    res.json(cars);
};

export const getCarById = async (req, res) => {
    const car = await Car.findById(req.params.id);

    if (!car) {
        return res.status(404).json({
            message: 'Carro não encontrada'
        });
    }

    res.json(car);
};

export const updateCar = async (req, res) => {
    const car =
        await Car.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(car);
};

export const deleteCar = async (req, res) => {
    await Car.findByIdAndDelete(req.params.id);

    res.status(204).send();
};