import React, { useState, useEffect, useRef } from 'react';
import { SinglyLinkedList } from '../algorithms/SinglyLinkedList';
import { DoublyLinkedList } from '../algorithms/DoublyLinkedList';
import { CircularLinkedList } from '../algorithms/CircularLinkedList';
import { VisualizerCanvas } from '../visualizer/VisualizerCanvas';
import { Controls } from '../ui/Controls';

export const VisualizerPage = () => {
    const [listType, setListType] = useState('sll');
    const [list, setList] = useState(new SinglyLinkedList());
    const [snapshot, setSnapshot] = useState([]);
    const [highlight, setHighlight] = useState([]);
    const [logs, setLogs] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(500);

    // Animation state
    const animationQueue = useRef([]);
    const [isAnimating, setIsAnimating] = useState(false);

    // Initialize
    useEffect(() => {
        let newList;
        if (listType === 'sll') newList = new SinglyLinkedList();
        else if (listType === 'dll') newList = new DoublyLinkedList();
        else if (listType === 'cll') newList = new CircularLinkedList();

        setList(newList);
        setSnapshot([]);
        setHighlight([]);
        setLogs([]);
        animationQueue.current = [];
    }, [listType]);

    // Animation Loop
    useEffect(() => {
        let timeout;
        if (isPlaying && animationQueue.current.length > 0) {
            timeout = setTimeout(() => {
                const step = animationQueue.current.shift();
                processStep(step);
                if (animationQueue.current.length === 0) {
                    setIsPlaying(false);
                    setIsAnimating(false);
                }
            }, speed);
        } else if (isPlaying && animationQueue.current.length === 0) {
            setIsPlaying(false);
        }
        return () => clearTimeout(timeout);
    }, [isPlaying, speed, snapshot, highlight, logs]); // Add all state dependencies to trigger loop

    const processStep = (step) => {
        if (step.snapshot) setSnapshot(step.snapshot);
        if (step.highlight) setHighlight(step.highlight);
        if (step.message) setLogs(prev => [...prev, step.message]);
        if (step.color) {
            // Handle color changes if needed, currently handled by highlight
        }
    };

    const handleOperation = (op, value, index) => {
        if (isAnimating) return; // Block new ops while animating

        const idx = index ? parseInt(index) : undefined;

        if ((op === 'insertAtIndex' || op === 'deleteAtIndex') && idx === undefined) {
            console.error("Index is required for this operation");
            return;
        }

        let generator;

        if (op === 'insertAtIndex') {
            generator = list[op](idx, value);
        } else if (op === 'deleteAtIndex') {
            generator = list[op](idx);
        } else {
            generator = list[op] ? list[op](value) : null;
        }
        if (!generator) {
            console.error(`Operation ${op} not found`);
            return;
        }

        const steps = [];
        for (const step of generator) {
            steps.push(step);
        }

        animationQueue.current = steps;
        setIsAnimating(true);
        setIsPlaying(true);
    };

    return (
        <div className="flex flex-col h-full gap-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Visualizer</h2>
                <div className="flex gap-2 bg-white p-1 rounded border">
                    <button onClick={() => setListType('sll')} className={`px-3 py-1 rounded ${listType === 'sll' ? 'bg-blue-100 text-blue-700' : ''}`}>Singly</button>
                    <button onClick={() => setListType('dll')} className={`px-3 py-1 rounded ${listType === 'dll' ? 'bg-blue-100 text-blue-700' : ''}`}>Doubly</button>
                    <button onClick={() => setListType('cll')} className={`px-3 py-1 rounded ${listType === 'cll' ? 'bg-blue-100 text-blue-700' : ''}`}>Circular</button>
                </div>
            </div>

            <VisualizerCanvas snapshot={snapshot} highlight={highlight} type={listType} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <Controls
                        onOperation={handleOperation}
                        isPlaying={isPlaying}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onStepForward={() => {
                            if (animationQueue.current.length > 0) {
                                processStep(animationQueue.current.shift());
                            }
                        }}
                        speed={speed}
                        setSpeed={setSpeed}
                    />
                </div>
                <div className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm h-64 overflow-y-auto shadow-inner">
                    <div className="font-bold border-b border-gray-700 mb-2 pb-1">Operation Log</div>
                    {logs.map((log, i) => (
                        <div key={i} className="mb-1">{`> ${log}`}</div>
                    ))}
                </div>
            </div>
        </div>
    );
};
