import React, { useState, useRef, useEffect } from 'react';
import { LRUCache } from './LRUCache';
import { VisualizerCanvas } from '../visualizer/VisualizerCanvas';
import { Play, Pause, SkipForward } from 'lucide-react';

export const LRUCacheApp = () => {
    const [capacity, setCapacity] = useState(3);
    const [cache, setCache] = useState(new LRUCache(3));
    const [snapshot, setSnapshot] = useState([]);
    const [logs, setLogs] = useState([]);
    const [keyInput, setKeyInput] = useState('');
    const [valInput, setValInput] = useState('');

    // Animation logic (simplified version of VisualizerPage)
    const animationQueue = useRef([]);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setCache(new LRUCache(capacity));
        setSnapshot([]);
        setLogs([]);
    }, [capacity]);

    useEffect(() => {
        if (isAnimating && animationQueue.current.length > 0) {
            const timeout = setTimeout(() => {
                const step = animationQueue.current.shift();
                if (step.snapshot) setSnapshot(step.snapshot);
                if (step.message) setLogs(prev => [...prev, step.message]);

                if (animationQueue.current.length === 0) setIsAnimating(false);
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [isAnimating, snapshot]);

    const runOp = (generator) => {
        const steps = [];
        for (const step of generator) steps.push(step);
        animationQueue.current = steps;
        setIsAnimating(true);
    };

    const handlePut = () => {
        if (!keyInput || !valInput) return;
        runOp(cache.put(keyInput, valInput));
        setKeyInput('');
        setValInput('');
    };

    const handleGet = () => {
        if (!keyInput) return;
        runOp(cache.get(keyInput));
        setKeyInput('');
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">LRU Cache Simulator</h2>
                <div className="flex items-center gap-2">
                    <span>Capacity:</span>
                    <input
                        type="number"
                        value={capacity}
                        onChange={(e) => setCapacity(Number(e.target.value))}
                        className="border p-1 w-16 rounded"
                    />
                </div>
            </div>

            <VisualizerCanvas snapshot={snapshot} type="dll" />

            <div className="flex gap-4 p-4 bg-white rounded shadow">
                <input
                    placeholder="Key"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    className="border p-2 rounded w-24"
                />
                <input
                    placeholder="Value"
                    value={valInput}
                    onChange={(e) => setValInput(e.target.value)}
                    className="border p-2 rounded w-24"
                />
                <button onClick={handlePut} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Put</button>
                <button onClick={handleGet} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Get</button>
            </div>

            <div className="bg-gray-900 text-green-400 p-4 rounded h-48 overflow-y-auto font-mono text-sm">
                {logs.map((log, i) => <div key={i}>{`> ${log}`}</div>)}
            </div>
        </div>
    );
};
