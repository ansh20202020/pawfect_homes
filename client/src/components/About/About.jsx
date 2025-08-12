import React from 'react';
import './about.css';

const About = () => {
  return (
    <div className="about-us">
      <div className="hero">
        <h1>Welcome to PawfectHomes</h1>
        <p>Your one-stop solution for pet adoption.</p>
      </div>
      <div className="content">
        <section>
          <h2>Our Mission</h2>
          <p>
            At PawfectHomes, we believe every pet deserves a loving home. Our mission is to connect you with your
            new best friend and make the adoption process smooth and enjoyable.
          </p>
        </section>
        <section>
          <h2>Who We Are</h2>
          <p>
            We are the interns who are working on this project. We are a dedicated team of animal lovers who work tirelessly to bring pets and people together.
            Our platform offers a wide range of pets from various shelters and rescues.
          </p>
        </section>
        <section>
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Wide variety of pets available for adoption</li>
            <li>Easy and secure adoption process</li>
            <li>Support and guidance throughout the adoption journey</li>
            <li>Community of pet lovers and experts</li>
          </ul>
        </section>
        <section>
          <h2>Our Team Members</h2>
          <div className="team">
            <div className="team-member">
              <img src="https://png.pngtree.com/png-vector/20220901/ourmid/pngtree-company-employee-avatar-icon-wearing-a-suit-png-image_6133899.png" alt="Team Member 1" />
              <h3>Hoshiyar Singh</h3>
              <p>Developer Intern</p>
            </div>
            <div className="team-member">
              <img src="https://www.tabscap.com/frontend/assets/images/team/navneet-kaur.png" alt="Team Member 2" />
              <h3>Sneha Tripathi</h3>
              <p>Developer Intern</p>
            </div>
            <div className="team-member">
              <img src="https://png.pngtree.com/png-clipart/20230118/original/pngtree-the-office-man-is-showing-something-png-image_8920371.png" alt="Team Member 3" />
              <h3>Anshuman</h3>
              <p>Developer Intern</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
