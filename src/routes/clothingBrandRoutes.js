router.post('/', auth, createClothingBrand);

router.get('/', auth, getClothingBrands);

router.get('/:id', auth, getClothingBrandById);

router.put('/:id', auth, updateClothingBrand);

router.delete('/:id', auth, deleteClothingBrand);