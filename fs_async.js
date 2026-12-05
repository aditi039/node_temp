
const{readFile, writeFile} = require('fs')

console.log('start');
readFile('./content/subfolder/first.txt', 'utf8', (err, first) => {
    if(err){
        console.log(err)
        return
    }   
    console.log(first);
    
    readFile('./content/subfolder/second.txt', 'utf8', (err, second) => {
        if(err){
            console.log(err)
            return
        }
        console.log(second)
        writeFile(
            './content/subfolder/result_async.txt',
            `Here is the result: ${first}, ${second}`,
            (err, result) => {
                if(err){
                    console.log(err)
                    return
                }
                console.log('done with the task')
            }
        );
    });
});
console.log('starting a new task...');