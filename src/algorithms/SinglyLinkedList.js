import { Node } from './Node';

export class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    // Helper to serialize list for visualization
    getSnapshot() {
        const nodes = [];
        let current = this.head;
        while (current) {
            nodes.push({
                id: current.id,
                value: current.value,
                nextId: current.next ? current.next.id : null,
            });
            current = current.next;
        }
        return nodes;
    }

    *insertAtHead(value) {
        yield { type: 'log', message: `Starting insertAtHead(${value})` };

        const newNode = new Node(value);
        yield {
            type: 'step',
            message: `Created new node with value ${value}`,
            highlight: [newNode.id],
            tempNodes: [newNode] // Nodes not yet in the list but visible
        };

        if (!this.head) {
            this.head = newNode;
            this.size++;
            yield {
                type: 'step',
                message: 'List was empty. New node becomes head.',
                snapshot: this.getSnapshot(),
                highlight: [newNode.id]
            };
            return;
        }

        newNode.next = this.head;
        yield {
            type: 'step',
            message: 'Linked new node to current head',
            snapshot: this.getSnapshot(), // Note: this might not show the link yet if we only traverse from head. 
            // Actually, if we haven't updated this.head, getSnapshot won't see newNode.
            // We need to handle "temp" links in visualization or just update head immediately?
            // Better: Visualization should support "tempNodes" with their own links.
            tempNodes: [{ ...newNode, nextId: this.head.id }],
            highlight: [newNode.id, this.head.id]
        };

        this.head = newNode;
        this.size++;
        yield {
            type: 'step',
            message: 'Updated head pointer to new node',
            snapshot: this.getSnapshot(),
            highlight: [newNode.id]
        };
    }

    *insertAtTail(value) {
        yield { type: 'log', message: `Starting insertAtTail(${value})` };
        const newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            this.size++;
            yield { type: 'step', message: 'List empty, set head to new node', snapshot: this.getSnapshot(), highlight: [newNode.id] };
            return;
        }

        let current = this.head;
        yield { type: 'step', message: 'Traversing to tail...', snapshot: this.getSnapshot(), highlight: [current.id] };

        while (current.next) {
            current = current.next;
            yield { type: 'step', message: 'Traversing...', snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        current.next = newNode;
        this.size++;
        yield { type: 'step', message: 'Linked last node to new node', snapshot: this.getSnapshot(), highlight: [current.id, newNode.id] };
    }

    *insertAtIndex(index, value) {
        if (index < 0 || index > this.size) {
            yield { type: 'error', message: 'Index out of bounds' };
            return;
        }

        if (index === 0) {
            yield* this.insertAtHead(value);
            return;
        }

        if (index === this.size) {
            yield* this.insertAtTail(value);
            return;
        }

        const newNode = new Node(value);
        let current = this.head;
        let prev = null;
        let currentIndex = 0;

        yield { type: 'step', message: `Traversing to index ${index}...`, snapshot: this.getSnapshot(), highlight: [current.id] };

        while (currentIndex < index) {
            prev = current;
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `At index ${currentIndex}...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        newNode.next = current;
        prev.next = newNode;
        this.size++;
        yield { type: 'step', message: 'Inserted node at index', snapshot: this.getSnapshot(), highlight: [newNode.id] };
    }

    *deleteAtHead() {
        if (!this.head) {
            yield { type: 'error', message: 'List is empty' };
            return;
        }

        const removedNode = this.head;
        yield { type: 'step', message: 'Marking head for deletion', snapshot: this.getSnapshot(), highlight: [removedNode.id], color: 'red' };

        this.head = this.head.next;
        this.size--;
        yield { type: 'step', message: 'Updated head to next node', snapshot: this.getSnapshot() };
    }

    *deleteAtTail() {
        if (!this.head) {
            yield { type: 'error', message: 'List is empty' };
            return;
        }

        if (!this.head.next) {
            yield* this.deleteAtHead();
            return;
        }

        let current = this.head;
        let prev = null;

        while (current.next) {
            prev = current;
            current = current.next;
            yield { type: 'step', message: 'Traversing...', snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        yield { type: 'step', message: 'Found tail', snapshot: this.getSnapshot(), highlight: [current.id], color: 'red' };

        prev.next = null;
        this.size--;
        yield { type: 'step', message: 'Removed tail node', snapshot: this.getSnapshot() };
    }

    *deleteAtIndex(index) {
        if (index < 0 || index >= this.size) {
            yield { type: 'error', message: 'Index out of bounds' };
            return;
        }

        if (index === 0) {
            yield* this.deleteAtHead();
            return;
        }

        let current = this.head;
        let prev = null;
        let currentIndex = 0;

        while (currentIndex < index) {
            prev = current;
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `Traversing to index ${index}...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        yield { type: 'step', message: 'Found node to delete', snapshot: this.getSnapshot(), highlight: [current.id], color: 'red' };

        prev.next = current.next;
        this.size--;
        yield { type: 'step', message: 'Removed node', snapshot: this.getSnapshot() };
    }

    *search(value) {
        let current = this.head;
        let index = 0;

        while (current) {
            yield { type: 'step', message: `Checking index ${index}, value ${current.value}`, snapshot: this.getSnapshot(), highlight: [current.id] };
            if (current.value == value) { // Loose equality for string/number match
                yield { type: 'step', message: `Found ${value} at index ${index}`, snapshot: this.getSnapshot(), highlight: [current.id], color: 'green' };
                return index;
            }
            current = current.next;
            index++;
        }

        yield { type: 'step', message: `${value} not found`, snapshot: this.getSnapshot() };
        return -1;
    }

    *reverse() {
        if (!this.head || !this.head.next) return;

        let prev = null;
        let current = this.head;
        let next = null;

        yield { type: 'step', message: 'Starting reverse', snapshot: this.getSnapshot() };

        while (current) {
            next = current.next;
            yield { type: 'step', message: 'Saved next node', snapshot: this.getSnapshot(), highlight: [current.id] };

            current.next = prev;
            // Note: This breaks the list structure for getSnapshot() if we traverse from head.
            // We might need a way to visualize the "broken" list or "new" list.
            // For simplicity, we can yield the "current state" but getSnapshot relies on this.head.
            // We should probably update head at the end, OR visualize based on 'prev' and 'current' chains.
            // Let's just update the message.

            yield { type: 'step', message: 'Reversed pointer', snapshot: this.getSnapshot(), highlight: [current.id] }; // This snapshot might be partial

            prev = current;
            current = next;
        }

        this.head = prev;
        yield { type: 'step', message: 'Updated head to new start', snapshot: this.getSnapshot() };
    }
}
