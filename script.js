class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode
      return;
    }
    let current = this.head
    while(current.next) {
      current = current.next
    }
    current.next = newNode
  }

  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    newNode.next = this.head;
    this.head = newNode;
   
  }

  size() {
    let count = 0;
    if (!this.head) {
      return count
    }
    let current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  headf() {
    return this.head.data;
  }

  tail() {
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    return current.data;
  }

  at(index) {
    let currentIndex = 0;
    let current = this.head;
    while (current) {
      if (currentIndex == index) {
        return current.data
      }
      currentIndex++;
      current = current.next;
    }
    return "Not in the list"
  }

  pop() {
    let current = this.head;
    while (current.next.next) {
      current = current.next
    }
    current.next = null
  }

  contains(value) {
    let current = this.head;
    while (current) {
      if (current.data === value) return true
      current = current.next;
    }
    return false;
  }

  find(value) {
    let index = 0;
    let current = this.head;
    while (current) {
      if (current.data === value) return index;
      index++;
      current = current.next;
    }
    return null;
  }

  toString() {
    let str = '';
    let current = this.head;
    while (current) {
      str += `( ${current.data} ) -> `
      current = current.next;
    }
    str += 'null'
    return str
  }

  insertAt(value, index) {
    const newNode = new Node(value);

    if (index === 0 || !this.head) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let current = this.head;
    let prev = null;
    let currentIndex = 0;

    while (current && currentIndex < index) {
      prev = current;
      current = current.next;
      currentIndex++;
    }

    prev.next = newNode;
    newNode.next = current;
  }

  removeAt(index) {
    if (!this.head) return; 

    if (index === 0) {
      this.head = this.head.next; 
      return;
    }

    let current = this.head;
    let prev = null;
    let currentIndex = 0;

    while (current && currentIndex < index) {
      prev = current;
      current = current.next;
      currentIndex++;
    }

    if (!current) return;

    prev.next = current.next;
  }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());