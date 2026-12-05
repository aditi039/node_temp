const {readFileSync , writeFileSync} = require('fs')
console.log('start')

const first = readFileSync('./content/subfolder/first.txt', 'utf8')
const second = readFileSync('./content/subfolder/second.txt', 'utf8')

console.log(first, second)

writeFileSync(
    './content/subfolder/result.txt',
    `Here is the result: ${first}, ${second}`,
    {flag: 'a'}
)
console.log('done with the given task!')
console.log('starting a new task...')