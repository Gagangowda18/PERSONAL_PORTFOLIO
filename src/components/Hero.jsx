import React from 'react';
import './Hero.css';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
    const { hero } = portfolioData;

    return (
        <section id="about" className="hero-section scroll-reveal">
            <div className="container hero-container">

                <div className="hero-content">
                    <p className="hero-greeting">
                        <span className="text-gradient">{hero.greeting}</span>
                    </p>
                    <h1 className="hero-title">
                        {hero.name}<br />
                        <span className="text-secondary">{hero.title}</span>
                    </h1>
                    <p className="hero-subtitle">
                        {hero.subtitle}
                    </p>

                    <div className="hero-cta">
                        <a href="#projects" className="btn btn-primary glass-panel">View My Work</a>
                        <a href={hero.links.github} target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
                        <a href={hero.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn</a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="terminal-window">
                        <div className="terminal-header">
                            <span className="mac-btn close"></span>
                            <span className="mac-btn minimize"></span>
                            <span className="mac-btn expand"></span>
                        </div>
                        <div className="terminal-body">
                            <pre className="code-block">
                                <code>
                                    <span className="keyword">const</span> <span className="variable">developer</span> = {"{"}
                                    <br />  <span className="property">name</span>: <span className="string">"{hero.terminalCode.name}"</span>,
                                    <br />  <span className="property">title</span>: <span className="string">"{hero.terminalCode.title}"</span>,
                                    <br />  <span className="property">stack</span>: [{hero.terminalCode.stack.map((item, i) => <React.Fragment key={i}><span className="string">"{item}"</span>{i < hero.terminalCode.stack.length - 1 ? ', ' : ''}</React.Fragment>)}],
                                    <br />  <span className="property">focus</span>: <span className="string">"{hero.terminalCode.focus}"</span>
                                    <br />{"};"}
                                    <br />
                                    <br /><span className="comment">// Booting AI core sequence...</span>
                                    <br /><span className="keyword">await</span> developer.<span className="method">deploySystems</span>();
                                </code>
                            </pre>
                        </div>
                    </div>

                    <div className="floating-node node-1 glass-panel">React</div>
                    <div className="floating-node node-2 glass-panel">TensorFlow</div>
                    <div className="floating-node node-3 glass-panel">NS-3 NTN</div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
