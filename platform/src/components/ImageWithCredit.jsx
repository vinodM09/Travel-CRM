import React from "react";

const ImageWithCredit = ({ src, alt, credit, className }) => {
    return (
        <div className="relative w-full h-full">
            <img
                src={src}
                alt={alt}
                className={className}
            />
            {credit && (
                <div className="absolute bottom-1 right-1 bg-darkBrown/70 text-cream px-2 py-0.5 text-[10px] font-body">
                    {credit}
                </div>
            )}
        </div>
    );
};

export default ImageWithCredit;
