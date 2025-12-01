import { Node } from '../algorithms/Node';

export class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map(); // Stores key -> Node
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    getSnapshot() {
        const nodes = [];
        let current = this.head;
        while (current) {
            nodes.push({
                id: current.id,
                value: `${current.key}:${current.value}`, // Display Key:Value
                nextId: current.next ? current.next.id : null,
                prevId: current.prev ? current.prev.id : null,
            });
            current = current.next;
        }
        return nodes;
    }

    *put(key, value) {
        yield { type: 'log', message: `put(${key}, ${value})` };

        if (this.map.has(key)) {
            const node = this.map.get(key);
            node.value = value; // Update value
            yield { type: 'step', message: `Key ${key} exists. Updating value.`, snapshot: this.getSnapshot(), highlight: [node.id] };

            // Move to head (most recently used)
            yield* this.moveToHead(node);
        } else {
            const newNode = new Node(value);
            newNode.key = key; // Store key in node

            if (this.size === this.capacity) {
                yield { type: 'step', message: 'Cache full. Removing LRU (tail).', snapshot: this.getSnapshot(), highlight: [this.tail.id], color: 'red' };
                this.map.delete(this.tail.key);
                yield* this.removeTail();
            }

            this.map.set(key, newNode);
            yield* this.addToHead(newNode);
        }
    }

    *get(key) {
        yield { type: 'log', message: `get(${key})` };

        if (this.map.has(key)) {
            const node = this.map.get(key);
            yield { type: 'step', message: `Cache Hit: ${key}`, snapshot: this.getSnapshot(), highlight: [node.id], color: 'green' };
            yield* this.moveToHead(node);
            return node.value;
        } else {
            yield { type: 'step', message: `Cache Miss: ${key}`, snapshot: this.getSnapshot(), color: 'red' };
            return -1;
        }
    }

    *addToHead(node) {
        if (!this.head) {
            this.head = node;
            this.tail = node;
            this.size++;
            yield { type: 'step', message: 'Added to head', snapshot: this.getSnapshot(), highlight: [node.id] };
        } else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
            this.size++;
            yield { type: 'step', message: 'Added to head', snapshot: this.getSnapshot(), highlight: [node.id] };
        }
    }

    *removeTail() {
        if (!this.tail) return;

        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
        yield { type: 'step', message: 'Removed tail', snapshot: this.getSnapshot() };
    }

    *moveToHead(node) {
        if (node === this.head) return;

        // Detach
        if (node === this.tail) {
            this.tail = node.prev;
            this.tail.next = null;
        } else {
            node.prev.next = node.next;
            node.next.prev = node.prev;
        }

        node.prev = null;
        node.next = null;
        yield { type: 'step', message: 'Detached node', snapshot: this.getSnapshot(), highlight: [node.id] };

        // Attach to head
        node.next = this.head;
        this.head.prev = node;
        this.head = node;
        yield { type: 'step', message: 'Moved to head', snapshot: this.getSnapshot(), highlight: [node.id] };
    }
}
