const http = require('http'); //req - incoming request ,, web server keep on listening the rqsts

const server = http.createServer((req,res)=> {
  if (req.url === '/'){
    res.end("home page")
  }else if (req.url === '/about'){
    res.end("about page")
  } else{
  res.end(`
    <h1>OOPs!!</h1>`);
  }
})

server.listen(5000)