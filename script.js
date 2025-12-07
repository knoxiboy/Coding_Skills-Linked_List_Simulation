class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    insertAtHead(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
        return `Inserted ${value} at head.`;
    }

    insertAtTail(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        return `Inserted ${value} at tail.`;
    }

    insertAtPosition(value, position) {
        if (position < 0 || position > this.size) {
            return `Invalid position. List size is ${this.size}.`;
        }
        if (position === 0) {
            return this.insertAtHead(value);
        }
        const newNode = new Node(value);
        let current = this.head;
        for (let i = 0; i < position - 1; i++) {
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.size++;
        return `Inserted ${value} at position ${position}.`;
    }

    deleteAtHead() {
        if (!this.head) {
            return "List is empty.";
        }
        const value = this.head.value;
        this.head = this.head.next;
        this.size--;
        return `Deleted ${value} from head.`;
    }

    deleteAtTail() {
        if (!this.head) {
            return "List is empty.";
        }
        if (!this.head.next) {
            const value = this.head.value;
            this.head = null;
            this.size--;
            return `Deleted ${value} from tail.`;
        }
        let current = this.head;
        while (current.next.next) {
            current = current.next;
        }
        const value = current.next.value;
        current.next = null;
        this.size--;
        return `Deleted ${value} from tail.`;
    }

    deleteAtPosition(position) {
        if (position < 0 || position >= this.size) {
            return `Invalid position. List size is ${this.size}.`;
        }
        if (position === 0) {
            return this.deleteAtHead();
        }
        let current = this.head;
        for (let i = 0; i < position - 1; i++) {
            current = current.next;
        }
        const value = current.next.value;
        current.next = current.next.next;
        this.size--;
        return `Deleted ${value} from position ${position}.`;
    }

    search(value) {
        let current = this.head;
        let position = 0;
        while (current) {
            if (current.value == value) {
                return { found: true, position };
            }
            current = current.next;
            position++;
        }
        return { found: false, position: -1 };
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.value);
            current = current.next;
        }
        return arr;
    }

    getPointers() {
        if (!this.head) return "head → null";
        let str = "head → ";
        let current = this.head;
        while (current) {
            str += `${current.value} → `;
            current = current.next;
        }
        str += "null";
        return str;
    }
}

const list = new SinglyLinkedList();
const valueInput = document.getElementById('value-input');
const positionInput = document.getElementById('position-input');
const statusBar = document.getElementById('status-bar');
const listVisual = document.getElementById('list-visual');
const arrayDisplay = document.getElementById('array-display');
const pointersDisplay = document.getElementById('pointers-display');
const explanation = document.getElementById('explanation');

function updateCanvas(highlightIndex = -1) {
    listVisual.innerHTML = '';
    let current = list.head;
    let index = 0;
    while (current) {
        const nodeDiv = document.createElement('div');
        nodeDiv.className = 'node';
        nodeDiv.textContent = current.value;
        if (index === highlightIndex) {
            nodeDiv.classList.add('highlight');
        }
        listVisual.appendChild(nodeDiv);
        current = current.next;
        index++;
    }
    arrayDisplay.textContent = `Array: [${list.toArray().join(', ')}]`;
    pointersDisplay.textContent = `Pointers: ${list.getPointers()}`;
}

function showStatus(message) {
    statusBar.textContent = message;
    setTimeout(() => statusBar.textContent = '', 3000);
}

function clearInputs() {
    valueInput.value = '';
    positionInput.value = '';
}

document.getElementById('insert-head').addEventListener('click', () => {
    const value = valueInput.value.trim();
    if (!value) return showStatus('Please enter a value.');
    const msg = list.insertAtHead(value);
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
    clearInputs();
});

document.getElementById('insert-tail').addEventListener('click', () => {
    const value = valueInput.value.trim();
    if (!value) return showStatus('Please enter a value.');
    const msg = list.insertAtTail(value);
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
    clearInputs();
});

document.getElementById('insert-position').addEventListener('click', () => {
    const value = valueInput.value.trim();
    const position = parseInt(positionInput.value);
    if (!value) return showStatus('Please enter a value.');
    if (isNaN(position)) return showStatus('Please enter a valid position.');
    const msg = list.insertAtPosition(value, position);
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
    clearInputs();
});

document.getElementById('delete-head').addEventListener('click', () => {
    const msg = list.deleteAtHead();
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
});

document.getElementById('delete-tail').addEventListener('click', () => {
    const msg = list.deleteAtTail();
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
});

document.getElementById('delete-position').addEventListener('click', () => {
    const position = parseInt(positionInput.value);
    if (isNaN(position)) return showStatus('Please enter a valid position.');
    const msg = list.deleteAtPosition(position);
    updateCanvas();
    explanation.value = msg;
    showStatus(msg);
    clearInputs();
});

document.getElementById('search').addEventListener('click', () => {
    const value = valueInput.value.trim();
    if (!value) return showStatus('Please enter a value to search.');
    const result = list.search(value);
    if (result.found) {
        updateCanvas(result.position);
        explanation.value = `Found ${value} at position ${result.position}.`;
        showStatus(`Found at position ${result.position}`);
    } else {
        updateCanvas();
        explanation.value = `${value} not found in the list.`;
        showStatus('Not found');
    }
    clearInputs();
});

// Initial render
updateCanvas();
