import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <header className={`navbar ${scrolled ? 'scrolled glass-panel' : ''} ${menuOpen ? 'menu-open' : ''}`}>
            <div className="container nav-content">
                <div className="logo text-gradient">&lt;G /&gt;</div>

                {/* Mobile Menu Toggle */}
                <button className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle Menu">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>

                {/* Desktop and Mobile Navigation */}
                <nav className={`nav-links ${menuOpen ? 'mobile-active' : ''}`}>
                    <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#experience" className="nav-link" onClick={() => setMenuOpen(false)}>Experience</a>
                    <a href="#projects" className="nav-link" onClick={() => setMenuOpen(false)}>Projects</a>
                    <a href="#contact" className="nav-link btn-contact" onClick={() => setMenuOpen(false)}>Let's Talk</a>
                </nav>
            </div>

            {/* Backdrop for mobile menu */}
            {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)}></div>}
        </header>
    );
};

export default Navbar;
