import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Plus, Trash, Search, RotateCw } from 'lucide-react';

export const Controls = ({ onOperation, onPlay, onPause, onStepForward, onStepBack, isPlaying, speed, setSpeed }) => {
    const [inputValue, setInputValue] = useState('');
    const [indexValue, setIndexValue] = useState('');

    const handleOp = (op) => {
        onOperation(op, inputValue, indexValue);
        setInputValue(''); // Clear input after op? Maybe keep it.
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (indexValue) {
                handleOp('insertAtIndex');
            } else {
                handleOp('insertAtTail');
            }
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Playback Controls */}
            <div className="flex items-center justify-between border-b pb-4">
                <div className="flex gap-2">
                    <button onClick={onStepBack} className="p-2 hover:bg-gray-100 rounded"><SkipBack size={20} /></button>
                    <button onClick={isPlaying ? onPause : onPlay} className="p-2 hover:bg-gray-100 rounded text-blue-600">
                        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                    </button>
                    <button onClick={onStepForward} className="p-2 hover:bg-gray-100 rounded"><SkipForward size={20} /></button>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Speed:</span>
                    <input
                        type="range"
                        min="100"
                        max="2000"
                        step="100"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        className="w-24"
                    />
                </div>
            </div>

            {/* Inputs */}
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Value"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="border p-2 rounded w-24"
                />
                <input
                    type="number"
                    placeholder="Index"
                    value={indexValue}
                    onChange={(e) => setIndexValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="border p-2 rounded w-20"
                />
            </div>

            {/* Operations */}
            <div className="grid grid-cols-2 gap-2">
                <button onClick={() => handleOp('insertAtHead')} className="btn-primary flex items-center gap-1 justify-center"><Plus size={16} /> Head</button>
                <button onClick={() => handleOp('insertAtTail')} className="btn-primary flex items-center gap-1 justify-center"><Plus size={16} /> Tail</button>
                <button onClick={() => handleOp('insertAtIndex')} className="btn-secondary flex items-center gap-1 justify-center"><Plus size={16} /> Index</button>
                <button onClick={() => handleOp('deleteAtHead')} className="btn-danger flex items-center gap-1 justify-center"><Trash size={16} /> Head</button>
                <button onClick={() => handleOp('deleteAtTail')} className="btn-danger flex items-center gap-1 justify-center"><Trash size={16} /> Tail</button>
                <button onClick={() => handleOp('deleteAtIndex')} className="btn-danger flex items-center gap-1 justify-center"><Trash size={16} /> Index</button>
                <button onClick={() => handleOp('search')} className="btn-secondary flex items-center gap-1 justify-center"><Search size={16} /> Search</button>
                <button onClick={() => handleOp('reverse')} className="btn-secondary flex items-center gap-1 justify-center"><RotateCw size={16} /> Reverse</button>
            </div>
        </div>
    );
};
