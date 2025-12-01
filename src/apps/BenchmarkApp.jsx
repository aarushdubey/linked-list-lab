import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SinglyLinkedList } from '../algorithms/SinglyLinkedList';
import { DoublyLinkedList } from '../algorithms/DoublyLinkedList';
import { CircularLinkedList } from '../algorithms/CircularLinkedList';

export const BenchmarkApp = () => {
    const [results, setResults] = useState([]);
    const [isRunning, setIsRunning] = useState(false);

    const runBenchmark = () => {
        setIsRunning(true);
        setTimeout(() => {
            const N = 10000;
            const data = [
                { name: 'SLL', ...testList(new SinglyLinkedList(), N) },
                { name: 'DLL', ...testList(new DoublyLinkedList(), N) },
                { name: 'CLL', ...testList(new CircularLinkedList(), N) },
            ];
            setResults(data);
            setIsRunning(false);
        }, 100);
    };

    const testList = (list, N) => {
        const startInsert = performance.now();
        for (let i = 0; i < N; i++) {
            // Consume generator
            const gen = list.insertAtHead(i);
            for (const _ of gen) { };
        }
        const endInsert = performance.now();

        const startSearch = performance.now();
        // Search for middle element
        const genSearch = list.search(Math.floor(N / 2));
        for (const _ of genSearch) { };
        const endSearch = performance.now();

        return {
            insertTime: (endInsert - startInsert).toFixed(2),
            searchTime: (endSearch - startSearch).toFixed(2),
            ops: N
        };
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <h2 className="text-2xl font-bold">Performance Benchmarking</h2>
            <p className="text-gray-600">Comparing operations for N = 10,000 items.</p>

            <button
                onClick={runBenchmark}
                disabled={isRunning}
                className="bg-blue-600 text-white px-6 py-2 rounded w-fit disabled:bg-gray-400"
            >
                {isRunning ? 'Running...' : 'Run Benchmark'}
            </button>

            {results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-80">
                    <div className="bg-white p-4 rounded shadow">
                        <h3 className="text-lg font-bold mb-4">Insertion Time (ms)</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={results}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="insertTime" fill="#3b82f6" name="Insert Head" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="bg-white p-4 rounded shadow">
                        <h3 className="text-lg font-bold mb-4">Search Time (ms)</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={results}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="searchTime" fill="#10b981" name="Search Mid" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            <div className="mt-8 bg-gray-50 p-4 rounded border">
                <h3 className="font-bold">Complexity Analysis</h3>
                <ul className="list-disc ml-6 mt-2 space-y-1 text-sm">
                    <li><strong>Singly Linked List:</strong> Insert Head O(1), Search O(N)</li>
                    <li><strong>Doubly Linked List:</strong> Insert Head O(1), Search O(N) (but can traverse backwards)</li>
                    <li><strong>Circular Linked List:</strong> Insert Head O(1) (if tail known), Search O(N)</li>
                </ul>
            </div>
        </div>
    );
};
