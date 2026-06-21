router.post('/', createUser);

router.get(
    '/',
    auth,
    getUsers
);

router.get(
    '/:id',
    auth,
    getUserById
);

router.put(
    '/:id',
    auth,
    updateUser
);

router.delete(
    '/:id',
    auth,
    authorize('admin'),
    deleteUser
);