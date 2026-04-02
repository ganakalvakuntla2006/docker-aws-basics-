import express from "express"
import {createServer} from "http"
import {Server} from "socket.io"
import {YSocketIO} from "y-socket.io/dist/server"



const app = express();
const httpserver = createServer(app);

app.get("/",(req,res)=>{
    res.status(200).json({
        message : "hello-world",
        success : "true"
    })
})

httpserver.listen(3000,()=>{
    console.log("Server is running on the port 3000");
})