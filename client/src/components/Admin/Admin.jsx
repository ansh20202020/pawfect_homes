import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './admin.css';

const Admin = () => {
    const [pets, setPets] = useState([]);

    useEffect(() => {
        const fetchPendingPets = async () => {
            try {
                const response = await axios.get('http://localhost:4000/admin/pendingPets');
                setPets(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchPendingPets();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:4000/admin/approvePet/${id}`);
            setPets(pets.filter(pet => pet._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.delete(`http://localhost:4000/admin/rejectPet/${id}`);
            setPets(pets.filter(pet => pet._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="admin-container">
            <h1>Pending Pet Requests</h1>
            {pets.length === 0 ? (
                <p>No pending requests</p>
            ) : (
                <ul className="pet-list">
                    {pets.map(pet => (
                        <li key={pet._id} className="pet-item">
                            <h2>{pet.name}</h2>
                            <p>Age: {pet.age}</p>
                            <p>Area: {pet.area}</p>
                            <p>Justification: {pet.justification}</p>
                            <p>Email: {pet.email}</p>
                            <p>Phone: {pet.phone}</p>
                            <button className="approve-btn" onClick={() => handleApprove(pet._id)}>Approve</button>
                            <button className="reject-btn" onClick={() => handleReject(pet._id)}>Reject</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Admin;
