import { useMemo } from 'react';
import './StarryBackground.css';

function generateStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2.5 + 0.5,
            duration: Math.random() * 4 + 2,
            delay: Math.random() * 5,
            opacity: Math.random() * 0.7 + 0.3,
        });
    }
    return stars;
}

export default function StarryBackground() {
    const stars = useMemo(() => generateStars(200), []);

    return (
        <div className="starry-background" aria-hidden="true">
            {stars.map((star, i) => (
                <div
                    key={i}
                    className="star"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        opacity: star.opacity,
                        animationDuration: `${star.duration}s`,
                        animationDelay: `${star.delay}s`,
                    }}
                />
            ))}
            {/* A few larger glowing stars */}
            <div className="star glow-star" style={{ left: '15%', top: '20%', animationDelay: '0s' }} />
            <div className="star glow-star" style={{ left: '45%', top: '10%', animationDelay: '1.5s' }} />
            <div className="star glow-star" style={{ left: '75%', top: '35%', animationDelay: '3s' }} />
            <div className="star glow-star" style={{ left: '30%', top: '60%', animationDelay: '0.8s' }} />
            <div className="star glow-star" style={{ left: '85%', top: '70%', animationDelay: '2.2s' }} />
            <div className="star glow-star" style={{ left: '60%', top: '85%', animationDelay: '4s' }} />
            <div className="star glow-star" style={{ left: '10%', top: '80%', animationDelay: '1s' }} />
            <div className="star glow-star" style={{ left: '90%', top: '15%', animationDelay: '3.5s' }} />
        </div>
    );
}
