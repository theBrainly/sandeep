import { useState, useEffect } from "react";
import Velocity from "velocity-animate";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        // Velocity scroll command works on the element to scroll TO, or use 'scroll' on body
        // Using simple approach: scroll body to top
        // Note: Velocity usually requires a target element. 
        // Usually Velocity(document.body, "scroll", { offset: 0, duration: ... })

        // We scroll the HTML/Body to the top
        Velocity(document.documentElement, "scroll", { duration: 800, easing: "easeOutQuart", offset: 0, mobileHA: false });
    };

    if (!isVisible) return null;

    return (
        <Button
            onClick={scrollToTop}
            size="icon"
            className="fixed bottom-8 right-8 z-50 rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 animate-in fade-in zoom-in"
            aria-label="Scroll to top"
        >
            <ArrowUp className="h-5 w-5" />
        </Button>
    );
};

export default ScrollToTop;
