const Pet = require('../Model/PetModel');

const getPendingPets = async (req, res) => {
    try {
        const pets = await Pet.find({ status: 'Pending' }).sort({ createdAt: -1 });
        res.status(200).json(pets);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const approvePet = async (req, res) => {
    try {
        const id = req.params.id;
        const pet = await Pet.findByIdAndUpdate(id, { status: 'Approved' }, { new: true });

        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }

        res.status(200).json(pet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const rejectPet = async (req, res) => {
    try {
        const id = req.params.id;
        const pet = await Pet.findByIdAndDelete(id);

        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }

        const filePath = path.join(__dirname, '../images', pet.filename);

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        res.status(200).json({ message: 'Pet rejected and deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getPendingPets,
    approvePet,
    rejectPet
};
