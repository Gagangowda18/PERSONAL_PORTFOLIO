import React from 'react';
import './Footer.css';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
    const { footer } = portfolioData;

    return (
        <footer id="contact" className="footer section scroll-reveal">
            <div className="container">
                <div className="footer-content glass-panel">
                    <h2 className="footer-heading">
                        {footer.heading.split(' ')[0]} <span className="text-gradient">{footer.heading.split(' ')[1]}</span>
                    </h2>
                    <p className="footer-desc">
                        {footer.description}
                    </p>

                    <a href={`mailto:${footer.email}`} className="btn btn-primary btn-large">Say Hello</a>

                    <div className="social-links">
                        {footer.socials.map((social, index) => (
                            <React.Fragment key={social.name}>
                                <a href={social.url} target="_blank" rel="noreferrer">{social.name}</a>
                                {index < footer.socials.length - 1 && <span className="divider">/</span>}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>Built with React & Vanilla CSS.</p>
                    <p>&copy; {new Date().getFullYear()} Raksh. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
