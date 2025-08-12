import React from 'react'
import './header.css'
import { Link } from 'react-router-dom'
import footPrint from "./images/favicon.png";
import girlHoldingADog from "./images/girlHoldingADog.png";


const Header = () => {
    return (
        <div className="header-container">
            <div className="HeaderContainer-left">
                <div>
                    <p className="header-title">
                        <div className="header-titlePlusPng">
                            <p>Your Pets,</p>
                        Our Priority
                        </div>
                    </p>
                    <p className="header-second-para">
                        Ensure you are fully prepared to provide proper care and attention to your pet before welcoming them into your home.<br/><br/>
                        <span>Let's be the reason for the pawfect smile</span>
                    </p>
                </div>
                <div className="adopt-btn">
                    <Link to='./pets'><button className="Header-button"><p>Adopt a Pawfect</p><img src={footPrint} alt="footprint" /></button></Link>
                </div>
            </div>
            <div className="headerContainer-right">
                <img src={girlHoldingADog} alt='Girl holding a Dog' />
            </div>
        </div>
    );
};

export default Header;
