import { Node } from './Node';

export class CircularLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    getSnapshot() {
        if (!this.head) return [];
        const nodes = [];
        let current = this.head;
        do {
            nodes.push({
                id: current.id,
                value: current.value,
                nextId: current.next ? current.next.id : null,
            });
            current = current.next;
        } while (current !== this.head);
        return nodes;
    }

    *insertAtHead(value) {
        yield { type: 'log', message: `Starting insertAtHead(${value})` };
        const newNode = new Node(value);
        yield { type: 'step', message: 'Created new node', highlight: [newNode.id], tempNodes: [newNode] };

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
            newNode.next = newNode; // Point to itself
            this.size++;
            yield { type: 'step', message: 'List empty, set head/tail, point to self', snapshot: this.getSnapshot(), highlight: [newNode.id] };
            return;
        }

        newNode.next = this.head;
        yield { type: 'step', message: 'Linked new node to head', snapshot: this.getSnapshot(), tempNodes: [{ ...newNode, nextId: this.head.id }] };

        this.tail.next = newNode;
        yield { type: 'step', message: 'Linked tail to new node', snapshot: this.getSnapshot(), tempNodes: [{ ...newNode, nextId: this.head.id }] };

        this.head = newNode;
        this.size++;
        yield { type: 'step', message: 'Updated head pointer', snapshot: this.getSnapshot(), highlight: [newNode.id] };
    }

    *insertAtTail(value) {
        yield { type: 'log', message: `Starting insertAtTail(${value})` };
        const newNode = new Node(value);

        if (!this.head) {
            yield* this.insertAtHead(value);
            return;
        }

        newNode.next = this.head;
        this.tail.next = newNode;
        this.tail = newNode;
        this.size++;
        yield { type: 'step', message: 'Inserted at tail', snapshot: this.getSnapshot(), highlight: [newNode.id] };
    }

    *deleteAtHead() {
        if (!this.head) {
            yield { type: 'error', message: 'List is empty' };
            return;
        }

        yield { type: 'step', message: 'Marking head for deletion', snapshot: this.getSnapshot(), highlight: [this.head.id], color: 'red' };

        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.head = this.head.next;
            this.tail.next = this.head;
        }
        this.size--;
        yield { type: 'step', message: 'Removed head node', snapshot: this.getSnapshot() };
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

        while (currentIndex < index) {
            prev = current;
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `Traversing...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        newNode.next = current;
        prev.next = newNode;
        this.size++;
        yield { type: 'step', message: 'Inserted at index', snapshot: this.getSnapshot(), highlight: [newNode.id] };
    }

    *deleteAtTail() {
        if (!this.head) {
            yield { type: 'error', message: 'List is empty' };
            return;
        }
        if (this.head === this.tail) {
            yield* this.deleteAtHead();
            return;
        }

        let current = this.head;
        while (current.next !== this.tail) {
            current = current.next;
            yield { type: 'step', message: 'Traversing to tail...', snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        yield { type: 'step', message: 'Found tail parent', snapshot: this.getSnapshot(), highlight: [current.id] };

        current.next = this.head;
        this.tail = current;
        this.size--;
        yield { type: 'step', message: 'Removed tail', snapshot: this.getSnapshot() };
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
        if (index === this.size - 1) {
            yield* this.deleteAtTail();
            return;
        }

        let current = this.head;
        let prev = null;
        let currentIndex = 0;

        while (currentIndex < index) {
            prev = current;
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `Traversing...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        prev.next = current.next;
        this.size--;
        yield { type: 'step', message: 'Removed node', snapshot: this.getSnapshot() };
    }

    *search(value) {
        if (!this.head) {
            yield { type: 'step', message: 'List is empty', snapshot: this.getSnapshot() };
            return -1;
        }
        let current = this.head;
        let index = 0;
        do {
            yield { type: 'step', message: `Checking index ${index}`, snapshot: this.getSnapshot(), highlight: [current.id] };
            if (current.value == value) {
                yield { type: 'step', message: `Found ${value}`, snapshot: this.getSnapshot(), highlight: [current.id], color: 'green' };
                return index;
            }
            current = current.next;
            index++;
        } while (current !== this.head);

        yield { type: 'step', message: 'Not found', snapshot: this.getSnapshot() };
        return -1;
    }

    *reverse() {
        if (!this.head || this.head === this.tail) return;

        let prev = this.tail;
        let current = this.head;
        let next = null;

        yield { type: 'step', message: 'Starting reverse...', snapshot: this.getSnapshot() };

        do {
            next = current.next;
            current.next = prev;
            yield { type: 'step', message: 'Reversed pointer', snapshot: this.getSnapshot(), highlight: [current.id] };
            prev = current;
            current = next;
        } while (current !== this.head);

        this.head = prev;
        this.tail = current; // current is old head
        yield { type: 'step', message: 'Updated head/tail', snapshot: this.getSnapshot() };
    }
}
