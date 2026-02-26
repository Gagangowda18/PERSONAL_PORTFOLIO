import React from 'react';
import './Projects.css';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
    return (
        <section id="projects" className="section projects-section scroll-reveal">
            <div className="container">
                <h2 className="section-heading">Featured <span className="text-gradient">Projects</span></h2>

                <div className="projects-grid">
                    {portfolioData.projects.map((project, idx) => (
                        <div key={project.id} className="project-card glass-panel scroll-reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
                            <div className="card-inner">
                                <div className="project-header">
                                    <div className="folder-icon">📁</div>
                                    <div className="project-links">
                                        <a href={project.github} className="icon-link" aria-label="GitHub">GH</a>
                                        <a href={project.link} className="icon-link" aria-label="External Link">↗</a>
                                    </div>
                                </div>

                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>

                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
