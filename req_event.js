//on - listen for an event
//emit - emits an event

const EventEmitter = require('events')

const customEmitter = new EventEmitter()

customEmitter.on('response', (name, age) => {
    console.log(`data recieved sucessfully! Name: ${name}, Age: ${age}`)
})

customEmitter.on('response', () => {
    console.log('some other logic here')
})

customEmitter.emit('response', 'aditi', 21)