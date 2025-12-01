import { v4 as uuidv4 } from 'uuid';

export class Node {
    constructor(value) {
        this.id = uuidv4(); // Unique ID for React keys and animation tracking
        this.value = value;
        this.next = null;
        this.prev = null; // For DLL
    }
}
