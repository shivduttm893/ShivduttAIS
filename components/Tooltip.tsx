import React, { useState } from 'react';

interface TooltipProps {
    text: string;
    children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
    const [visible, setVisible] = useState(false);

    if (!text) return <>{children}</>;

    return (
        <div 
            className="inline-block relative leading-none" 
            onMouseEnter={() => setVisible(true)} 
            onMouseLeave={() => setVisible(false)}
        >
            {children}
            <div className={`custom-tooltip-container ${visible ? 'is-visible' : ''}`}>
                <div className="custom-tooltip-box">
                    {text}
                </div>
            </div>
        </div>
    );
};

export default Tooltip;