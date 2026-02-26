import { useEffect } from 'react';

export const useScrollReveal = () => {
    useEffect(() => {
        // Select all elements that should animate on scroll
        const scrollElements = document.querySelectorAll('.scroll-reveal');

        // Create the Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Add the visible class when the element is in view
                    entry.target.classList.add('is-visible');

                    // Optionally, stop observing once it's revealed (so it stays visible)
                    // observer.unobserve(entry.target);
                } else {
                    // Remove if you want them to fade out when scrolling away
                    // entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% of the element is visible
            rootMargin: "0px 0px -50px 0px" // Slight offset so it trips slightly before touching bottom
        });

        scrollElements.forEach((el) => observer.observe(el));

        return () => {
            scrollElements.forEach((el) => observer.unobserve(el));
        };
    }, []);
};
