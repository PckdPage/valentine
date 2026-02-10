import React from 'react';
import './Hearts.css';

const Hearts: React.FC = () => {
    return (
        <div className="hearts-container">
            {[...Array(15)].map((_, i) => (
                <div
                    key={i}
                    className="heart"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${8 + Math.random() * 4}s`,
                        fontSize: `${20 + Math.random() * 30}px`,
                        opacity: 0.6 + Math.random() * 0.4,
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default Hearts;
