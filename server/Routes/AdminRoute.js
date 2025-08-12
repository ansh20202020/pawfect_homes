const express = require('express');
const router = express.Router();
const { getPendingPets, approvePet, rejectPet } = require('../Controller/AdminController');

router.get('/pendingPets', getPendingPets);
router.put('/approvePet/:id', approvePet);
router.delete('/rejectPet/:id', rejectPet);

module.exports = router;
