const http = require('http')

//using event emiiter API
const server = http.createServer()

//emits request event
//subscribing to it / listening for it / responding to it

server.on('request', (req, res) => {
    res.end('Welcome')
})

server.listen(5000)