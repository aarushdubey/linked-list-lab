import { Node } from './Node';

export class DoublyLinkedList {
    constructor() {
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
                value: current.value,
                nextId: current.next ? current.next.id : null,
                prevId: current.prev ? current.prev.id : null,
            });
            current = current.next;
        }
        return nodes;
    }

    *insertAtHead(value) {
        yield { type: 'log', message: `Starting insertAtHead(${value})` };
        const newNode = new Node(value);
        yield { type: 'step', message: 'Created new node', highlight: [newNode.id], tempNodes: [newNode] };

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
            this.size++;
            yield { type: 'step', message: 'List empty, set head and tail', snapshot: this.getSnapshot(), highlight: [newNode.id] };
            return;
        }

        newNode.next = this.head;
        this.head.prev = newNode;
        yield { type: 'step', message: 'Linked new node to head', snapshot: this.getSnapshot(), highlight: [newNode.id, this.head.id] };

        this.head = newNode;
        this.size++;
        yield { type: 'step', message: 'Updated head pointer', snapshot: this.getSnapshot(), highlight: [newNode.id] };
    }

    *insertAtTail(value) {
        yield { type: 'log', message: `Starting insertAtTail(${value})` };
        const newNode = new Node(value);

        if (!this.tail) {
            yield* this.insertAtHead(value);
            return;
        }

        newNode.prev = this.tail;
        this.tail.next = newNode;
        yield { type: 'step', message: 'Linked tail to new node', snapshot: this.getSnapshot(), highlight: [this.tail.id, newNode.id] };

        this.tail = newNode;
        this.size++;
        yield { type: 'step', message: 'Updated tail pointer', snapshot: this.getSnapshot(), highlight: [newNode.id] };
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
            this.head.prev = null;
        }
        this.size--;
        yield { type: 'step', message: 'Removed head node', snapshot: this.getSnapshot() };
    }

    *deleteAtTail() {
        if (!this.tail) {
            yield { type: 'error', message: 'List is empty' };
            return;
        }

        yield { type: 'step', message: 'Marking tail for deletion', snapshot: this.getSnapshot(), highlight: [this.tail.id], color: 'red' };

        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
        yield { type: 'step', message: 'Removed tail node', snapshot: this.getSnapshot() };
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
        let currentIndex = 0;

        while (currentIndex < index) {
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `Traversing to index ${index}...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        newNode.prev = current.prev;
        newNode.next = current;
        current.prev.next = newNode;
        current.prev = newNode;
        this.size++;
        yield { type: 'step', message: 'Inserted node at index', snapshot: this.getSnapshot(), highlight: [newNode.id] };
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
        let currentIndex = 0;
        while (currentIndex < index) {
            current = current.next;
            currentIndex++;
            yield { type: 'step', message: `Traversing to index ${index}...`, snapshot: this.getSnapshot(), highlight: [current.id] };
        }

        yield { type: 'step', message: 'Found node to delete', snapshot: this.getSnapshot(), highlight: [current.id], color: 'red' };

        current.prev.next = current.next;
        current.next.prev = current.prev;
        this.size--;
        yield { type: 'step', message: 'Removed node', snapshot: this.getSnapshot() };
    }

    *search(value) {
        let current = this.head;
        let index = 0;
        while (current) {
            yield { type: 'step', message: `Checking index ${index}`, snapshot: this.getSnapshot(), highlight: [current.id] };
            if (current.value == value) {
                yield { type: 'step', message: `Found ${value}`, snapshot: this.getSnapshot(), highlight: [current.id], color: 'green' };
                return index;
            }
            current = current.next;
            index++;
        }
        yield { type: 'step', message: 'Not found', snapshot: this.getSnapshot() };
        return -1;
    }

    *reverse() {
        if (!this.head || !this.head.next) return;

        let current = this.head;
        let temp = null;

        yield { type: 'step', message: 'Starting reverse...', snapshot: this.getSnapshot() };

        while (current) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            yield { type: 'step', message: 'Swapped prev/next pointers', snapshot: this.getSnapshot(), highlight: [current.id] };
            current = current.prev; // Move to next node (which is now prev)
        }

        if (temp) {
            this.head = temp.prev;
        }
        yield { type: 'step', message: 'Updated head', snapshot: this.getSnapshot() };
    }
}
