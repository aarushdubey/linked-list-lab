import React from 'react';
import { motion } from 'framer-motion';

export const ArrowComponent = ({ type = 'next' }) => {
    return (
        <div className="flex items-center justify-center w-12">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                className="h-0.5 bg-gray-400 w-full relative"
            >
                <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-gray-400 transform rotate-45"></div>
                {type === 'prev' && (
                    <div className="absolute left-0 -top-1 w-2 h-2 border-b-2 border-l-2 border-gray-400 transform rotate-45"></div>
                )}
            </motion.div>
        </div>
    );
};
