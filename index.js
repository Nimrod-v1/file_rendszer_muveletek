const { error } = require('console');
const http = require('http');
const host = '127.0.0.1';
const port = 7000;
const fs = require('fs');

const server = http.createServer((req, res)=>{
    switch (true) {
        case 
            req.url === '/' && req.method === 'GET':
            res.setHeader('content-type','application/json; charset: utf-8');
            res.writeHead(200);
            res.end(JSON.stringify({message: 'Hello'}))
            break;

        case 
            req.url === '/actors' && req.method === 'GET':
            fs.readFile('./actors.json',(err, file)=>{
                if (err){
                    res.setHeader('content-type','application/json; charset: utf-8');
                    res.writeHead(500);
                     res.end(JSON.stringify({message: 'Szerver Hiba'}))

                     return;
                }
                res.setHeader('content-type','application/json; charset: utf-8');
                res.writeHead(200);
                res.end(file);
            });


            break;
        case 
        req.url === '/actors' && req.method === 'POST':
            let body = '';
            req.on('data',(chunk)=> {
                body += chunk.toString();
            });

            req.on('end',()=>{
                if (!body.trim()){
                    res.statusCode = 400;
                    res.end(JSON.stringify({error: 'Hiányzó Body'}))
                }
                const newActor =  JSON.parse(body);
                

                fs.readFile('./actors.json', (err,file) =>{
                    if(err){
                        res.setHeader('content-type','application/json; charset=utf-8')
                        res.statusCode = 500;
                        res.end(JSON.stringify({
                            error: 'Szerver hiba'
                        }));
                        return;
                        
                    }
                    const actors = JSON.parse(file);

                    let maxID = 1;
                    for (const actor of actors) {
                        if (actor.id> maxID){
                            maxID = actor.id;
                        }
                    }

                    newActor.id = maxID+1;
                    actors.push(newActor);

                    fs.writeFile('./acotrs.json', JSON.stringify(actors),() =>{
                        res.setHeader('content-type','application/json; charset=utf-8')
                        res.end(JSON.stringify(newActor))
                    })
                });
            });
            
        break;
    
        default:
            res.setHeader('content-type','application/json; charset: utf-8')
            res.end(JSON.stringify({error:'404 - Nem található'}))
    }
});

server.listen(port,host,()=>{
    console.log(`A szerver itt fut: http://${host}:${port}`);
    
})