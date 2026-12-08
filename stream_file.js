const { createReadStream } = require('fs')

const stream = createReadStream('./content/subfolder/big.txt')

stream.on('data', (result) => {
    console.log(result)
})

//default 64kb
//last buffer - remainder
//highWaterMark - control size
//const stream = createReadStream('./content/subfolder/big.txt', { highWaterMark: 90000})
//const stream = createReadStream('./content/subfolder/big.txt', { encoding: 'utf8'})