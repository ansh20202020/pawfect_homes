import React, { useState } from 'react';
import './contact.css';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
   const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    const formData = new FormData(event.target);
    formData.append("access_key", "bdd94d93-6dab-4919-81f1-1db5d9eaa910");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        alert("Your message has been successfully submitted!");
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        alert("Submission failed. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
     alert("Submission failed. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className='contact-container'>
      <div className='contact-heading-container'>
      <h1>Get In Touch</h1>
<p>The Ultimate Guide for any inquiries or assistance in finding your perfect pawfect pet!</p>
      </div>
      <div className='contact-form-container'>
      <div className='contact-form-sendmessage'>
        <form onSubmit={onSubmit}>
          <h1> Send us a message</h1>
          <div className='input-box'>
            <label for="user-name">Name</label>
          <input type='text' id='user-name' placeholder='Enter your name' name="name" value={formData.name} onChange={handleChange} required/>
          </div>
          <div className='input-box'>
            <label for="user-email">Email</label>
          <input type='email' id='user-email' placeholder='Enter your email' name="email" value={formData.email} onChange={handleChange} required/>
          </div>
          <div className='input-box'>
            <label for="user-phone-number">Phone Number</label>
          <input type='tel' id='user-phone-number' placeholder='Enter your Phone Number' name="phone" value={formData.phone} onChange={handleChange} required/>
          </div>
          <div className='input-box'>
            <label for="user-message">Message</label>
            <textarea id="message" placeholder="Enter your message" name="message" value={formData.message} onChange={handleChange}></textarea>         
           </div>
           <button type='submit' disabled={submitting}>Send Message</button>
          </form>
<div className='contact-info-container'>
  <h2>Contact Information</h2>
  <p><a className="mail-links" href="mailto:snehatripathi0212@gmail.com">
            snehatripathi0212@gmail.com
          </a></p>
<div className='social-icons'>
<a
            className="contact-links"
            href="https://www.linkedin.com/in/sneha-tripathi-457a96253/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-linkedin-square"></i> Linkedin
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-github"></i> GitHub
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-instagram"></i> Instagram
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-whatsapp"></i> WhatsApp
          </a>
</div>
</div>
      </div>
      </div>
    </div>
  )
}

export default Contact
