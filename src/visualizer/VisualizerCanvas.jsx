import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { NodeComponent } from './NodeComponent';
import { ArrowComponent } from './ArrowComponent';

export const VisualizerCanvas = ({ snapshot, highlight, type = 'sll' }) => {
    return (
        <div className="p-8 min-h-[300px] overflow-x-auto bg-white rounded-xl shadow-inner border border-gray-200">
            <div className="relative inline-flex items-center pb-12 pr-4">
                <AnimatePresence mode='popLayout'>
                    {snapshot.map((node, index) => (
                        <React.Fragment key={node.id}>
                            <NodeComponent
                                node={node}
                                highlight={highlight}
                                isHead={index === 0}
                                isTail={index === snapshot.length - 1}
                            />
                            {/* Render arrow if not last node */}
                            {(index < snapshot.length - 1) && (
                                <ArrowComponent type={type === 'dll' ? 'prev' : 'next'} />
                            )}
                        </React.Fragment>
                    ))}
                </AnimatePresence>

                {/* Circular Link Line */}
                {type === 'cll' && snapshot.length > 0 && (
                    <svg className="absolute top-1/2 left-8 right-8 h-24 pointer-events-none" style={{ transform: 'translateY(-50%)' }}>
                        {/* We need a path that goes from right end to left end. 
                 Since we can't easily know exact coords in SVG without measuring, 
                 we'll use a div border approach which is robust for flex containers. 
             */}
                    </svg>
                )}

                {/* Circular Link Line */}
                {type === 'cll' && snapshot.length > 0 && (
                    <div
                        className="absolute bottom-0 h-8 border-b-2 border-l-2 border-r-2 border-blue-400 rounded-b-xl pointer-events-none transition-all duration-300 ease-in-out"
                        style={{
                            left: '2rem', // Center of first node (w-16 is 4rem? No w-16 is 4rem = 64px. Center is 2rem)
                            right: '2rem', // Center of last node
                        }}
                    >
                        {/* Arrow head pointing to head (left side) */}
                        <div className="absolute -left-1.5 -top-2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-blue-400 transform -rotate-90"></div>
                    </div>
                )}

                {snapshot.length === 0 && (
                    <div className="text-gray-400 italic w-full text-center">List is empty</div>
                )}
            </div>
        </div>
    );
};
