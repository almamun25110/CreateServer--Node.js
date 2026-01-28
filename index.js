let http = require('http');

let server = http.createServer((req, res)=>{
    if(req.url=="/news"){
        let obj = {
            status:1,
            data:[
                {
                    newsTitile: 'ws',
                    newsDes: "Ws Hello"
                },
                {
                    newsTitile: 'IIP',
                    newsDes: "IIP Hello"
                }
            ]
        }
        res.end(JSON.stringify(obj))
    }
    if(req.url=="/about"){
         res.end("About Page")
        
    }
    if(req.url=="/"){
        res.end("Welcome to my fist server")
        
    }
})


server.listen('3000')//http://localhost:3000