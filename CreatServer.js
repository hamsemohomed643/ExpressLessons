const http=require('http');
const server =http.createServer((req,res)=>{
res.end("waxaaan ahay hamse mohamed ahmed  ege")
})
server.listen(9000,()=>{
    console.log("server is running on port 9000")
})