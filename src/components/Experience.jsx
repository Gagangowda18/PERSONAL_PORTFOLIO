import React from 'react';
import './Experience.css';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
    return (
        <section id="experience" className="section experience-section scroll-reveal">
            <div className="container">
                <h2 className="section-heading">Where I've <span className="text-gradient">Worked</span></h2>

                <div className="timeline">
                    {portfolioData.experiences.map((exp) => (
                        <div key={exp.id} className="timeline-item glass-panel scroll-reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="duration">{exp.duration}</span>
                                <h3 className="role">{exp.role}</h3>
                                <h4 className="company text-secondary">{exp.company}</h4>
                                <p className="description">{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
