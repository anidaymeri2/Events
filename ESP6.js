const EventEmitter = require('events');

// Class
class Person extends EventEmitter {
  constructor(name) {
    super();
    this.name = name;
  }

  speaks(message) {
    console.log(`${this.name} says: ${message}`);
  }
}

// Objects
const bill = new Person('Bill');
const tom = new Person('Tom');

// Event
bill.on('says', (message) => bill.speaks(message));
tom.on('says', (message) => tom.speaks(message));

// Trigger
bill.emit('says', 'Hello!');
tom.emit('says', 'Hi!');
