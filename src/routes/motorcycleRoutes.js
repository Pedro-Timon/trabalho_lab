router.post('/', auth, createMotorcycle);

router.get('/', auth, getMotorcycles);

router.get('/:id', auth, getMotorcycleById);

router.put('/:id', auth, updateMotorcycle);

router.delete('/:id', auth, deleteMotorcycle);