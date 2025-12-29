const EventEmitter = require('events');
const util = require('util');

// Constructor
function Person(name) {
  this.name = name;
}

// Trashëgo EventEmitter
util.inherits(Person, EventEmitter);

// Method
Person.prototype.speaks = function(message) {
  console.log(this.name + ' says: ' + message);
};

// Objects
const bill = new Person('Bill');
const tom = new Person('Tom');

// Event
bill.on('says', bill.speaks.bind(bill));
tom.on('says', tom.speaks.bind(tom));

// Trigger
bill.emit('says', 'Hello!');
tom.emit('says', 'Hi!');
