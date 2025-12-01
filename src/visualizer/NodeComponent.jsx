import React from 'react';
import { motion } from 'framer-motion';

export const NodeComponent = ({ node, highlight, isHead, isTail, isNull }) => {
    const isHighlighted = highlight && highlight.includes(node.id);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: 1,
                scale: 1,
                borderColor: isHighlighted ? '#ef4444' : '#3b82f6',
                backgroundColor: isHighlighted ? '#fee2e2' : '#ffffff'
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`
        relative flex flex-col items-center justify-center 
        w-16 h-16 border-2 rounded-lg shadow-md z-10
        ${isHighlighted ? 'border-red-500 bg-red-100' : 'border-blue-500 bg-white'}
      `}
        >
            <span className="font-bold text-lg">{node.value}</span>
            {isHead && <span className="absolute -top-6 text-xs font-bold text-blue-600">HEAD</span>}
            {isTail && <span className="absolute -bottom-6 text-xs font-bold text-green-600">TAIL</span>}
            <div className="absolute top-0 right-0 text-[8px] text-gray-400 p-1">{node.id.slice(0, 4)}</div>
        </motion.div>
    );
};
