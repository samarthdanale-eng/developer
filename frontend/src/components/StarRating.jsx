import { useState } from 'react';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { StarIcon as StarOutline } from '@heroicons/react/24/outline';

function StarRating({ onRate }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleRate = (value) => {
        setRating(value);
        setSubmitted(true);
        if (onRate) onRate(value);
    };

    if (submitted) {
        return (
            <div className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-xl border border-green-100 transition-all duration-500 ease-in-out">
                <p className="text-green-700 font-semibold mb-1">Thank you for rating!</p>
                <div className="flex space-x-1">
                    {[...Array(5)].map((star, i) => {
                        const ratingValue = i + 1;
                        return ratingValue <= rating ? (
                            <StarSolid key={i} className="h-6 w-6 text-yellow-400" />
                        ) : (
                            <StarOutline key={i} className="h-6 w-6 text-yellow-400" />
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl border border-gray-100 transition-all">
            <p className="text-gray-700 font-medium mb-3">How was your food?</p>
            <div className="flex space-x-2">
                {[...Array(5)].map((star, i) => {
                    const ratingValue = i + 1;
                    return (
                        <button
                            type="button"
                            key={i}
                            className={`transition-transform duration-200 ${
                                ratingValue <= (hover || rating) ? 'scale-110' : 'scale-100'
                            }`}
                            onClick={() => handleRate(ratingValue)}
                            onMouseEnter={() => setHover(ratingValue)}
                            onMouseLeave={() => setHover(0)}
                        >
                            {ratingValue <= (hover || rating) ? (
                                <StarSolid className="h-8 w-8 text-yellow-400 drop-shadow-sm transition-colors" />
                            ) : (
                                <StarOutline className="h-8 w-8 text-gray-300 hover:text-yellow-300 transition-colors" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default StarRating;
