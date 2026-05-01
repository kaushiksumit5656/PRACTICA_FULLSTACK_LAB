const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {

  if (req.url === '/Update_user' && methood=='GET') {
    fs.appendFile('log.txt', new Date(), () => {})
    res.end('done')
  }

  else if (req.url === '/saveLog'&& methood=='GET') {
    fs.readFile('log.txt', 'utf-8', () => {
      res.end("file reading out")
    })
  }

  else if (req.url === '/backUp'&& methood=='POST') {
    fs.copyFile('log.txt', 'backup.txt', () => {})
    res.end('backup done')
  }

  else if (req.url === '/ClearLog' && methood=='GET') {
    fs.writeFile('log.txt', '', () => {})
    res.end('cleared')
  }

  else if (req.url === '/serverInfo'&& methood=='GET') {
    res.end(JSON.stringify(process.memoryUsage()))
  }

});

server.listen(3000)
