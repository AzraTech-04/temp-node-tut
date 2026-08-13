const http = require('http'); //req - incoming request ,, web server keep on listening the rqsts

const server = http.createServer((req,res)=> {
  res.write('welcome to our homepage')
  res.end()
})

server.listen(5000)