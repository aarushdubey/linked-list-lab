import React, { useState, useRef, useEffect } from 'react';
import { CircularLinkedList } from '../algorithms/CircularLinkedList';
import { VisualizerCanvas } from '../visualizer/VisualizerCanvas';
import { Play, Pause, SkipForward, SkipBack, Repeat } from 'lucide-react';

export const PlaylistApp = () => {
    const [playlist, setPlaylist] = useState(new CircularLinkedList());
    const [snapshot, setSnapshot] = useState([]);
    const [currentSong, setCurrentSong] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [songInput, setSongInput] = useState('');

    // Helper to sync state
    const updateState = () => {
        setSnapshot(playlist.getSnapshot());
    };

    const addSong = () => {
        if (!songInput) return;
        // We can just use the internal methods without generator for simplicity here, 
        // or consume the generator immediately.
        const gen = playlist.insertAtTail(songInput);
        for (const _ of gen) { }; // Consume
        updateState();
        setSongInput('');
        if (!currentSong) setCurrentSong(playlist.head);
    };

    const playNext = () => {
        if (currentSong && currentSong.next) {
            setCurrentSong(currentSong.next);
        }
    };

    const playPrev = () => {
        // CLL doesn't have prev pointer in our implementation (Singly Circular), 
        // but we can traverse or just use next for now if it was doubly circular.
        // Our CircularLinkedList implementation is singly linked (next only).
        // So "Previous" is hard without traversal.
        // Let's just implement Next for now or traverse to find prev.
        if (!currentSong) return;
        let temp = playlist.head;
        while (temp.next !== currentSong) {
            temp = temp.next;
        }
        setCurrentSong(temp);
    };

    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                playNext();
            }, 2000); // Auto play every 2s
        }
        return () => clearInterval(interval);
    }, [isPlaying, currentSong]);

    return (
        <div className="flex flex-col gap-6 p-4">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Repeat /> Playlist Simulator</h2>

            <div className="flex gap-4">
                <input
                    value={songInput}
                    onChange={(e) => setSongInput(e.target.value)}
                    placeholder="Song Name"
                    className="border p-2 rounded"
                />
                <button onClick={addSong} className="bg-blue-600 text-white px-4 py-2 rounded">Add Song</button>
            </div>

            <div className="flex items-center gap-4 justify-center bg-gray-100 p-4 rounded-xl">
                <button onClick={playPrev}><SkipBack /></button>
                <button onClick={() => setIsPlaying(!isPlaying)} className="bg-blue-600 text-white p-3 rounded-full">
                    {isPlaying ? <Pause /> : <Play />}
                </button>
                <button onClick={playNext}><SkipForward /></button>
            </div>

            <div className="text-center font-bold text-xl text-blue-800">
                Now Playing: {currentSong ? currentSong.value : 'None'}
            </div>

            <VisualizerCanvas
                snapshot={snapshot}
                highlight={currentSong ? [currentSong.id] : []}
                type="cll"
            />
        </div>
    );
};
