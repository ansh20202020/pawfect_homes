import React, { useState } from 'react';

const AdoptForm = ({ closeForm, pet }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const adopterDetails = {
      name,
      email,
      phone,
      message,
      petId: pet._id
    };

    try {
      const response = await fetch('http://localhost:4000/adopt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(adopterDetails)
      });

      if (response.ok) {
        alert('Your request has been submitted successfully.');
        closeForm();
      } else {
        alert('There was a problem submitting your request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your request. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Adoption Form</h2>
      <div>
        <label htmlFor="name">Name:</label>
        <input 
          type="text" 
          id="name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input 
          type="email" 
          id="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
      </div>
      <div>
        <label htmlFor="phone">Phone:</label>
        <input 
          type="text" 
          id="phone" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          required 
        />
      </div>
      <div>
        <label htmlFor="message">Message:</label>
        <textarea 
          id="message" 
          value={message} 
          onChange={(e) => setMessage(e.target.value)} 
          required 
        ></textarea>
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default AdoptForm;
