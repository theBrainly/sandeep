import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionRevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

const SectionReveal = ({ children, delay = 0, className = "" }: SectionRevealProps) => {
    const el = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!el.current) return;

        gsap.fromTo(
            el.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                delay: delay,
                scrollTrigger: {
                    trigger: el.current,
                    start: "top 85%", // Animation starts when top of element hits 85% of viewport height
                    toggleActions: "play none none reverse", // Play on enter, reverse on leave back up
                },
            }
        );
    }, [delay]);

    return (
        <div ref={el} className={className}>
            {children}
        </div>
    );
};

export default SectionReveal;
