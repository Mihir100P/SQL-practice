const express = require("express");
const uuid = require("uuid");
const mysql = require("mysql2");
const path = require("path");
const methodOverride = require('method-override');
const app = express();
const { v4: uuidv4 } = require('uuid');

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'apnacollege',
    password:'Mihir1052003'
});
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(methodOverride('_method'));

app.listen(2000,()=>{
    console.log("port is running at 2000");
});

app.get("/",(req,res)=>{
let q = "SELECT COUNT(*) FROM USER";
try{
    connection.query(q,(err,result)=>{
        if(err) throw err;
        let count = result[0]["COUNT(*)"]; 
        res.render("home.ejs",{count});
    });
}
catch(err){
    res.send("some error occured please try again!");
}
    
});
app.get("/show",(req,res)=>{
    let q = "SELECT id,username,email FROM USER ";
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err; 
            res.render("show.ejs",{result});
        });
    }
    catch(err){
        res.send("some error occured please try again!");
    }
        
    });
app.get("/edit/:id",(req,res)=>{
    let {id} = req.params;
    let q = `select * from user where id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err; 
            let data = result[0];
           res.render("edit.ejs",{data});
        });
    }
    catch(err){
        res.send("some error occured please try again!");
    }
        
 });

 app.patch("/show/:id",(req,res)=>{
    let {id} = req.params;
    let {username,password} = req.body;
    let q = `select password from user where id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let storedPassword = result[0].password;
            if(storedPassword!==password){
                return res.send("<script>alert('Wrong password!'); window.location='/show';</script>");
            }
                                let q2 = `update user set username='${username}' where password='${password}'`;
                                    try{
                                        connection.query(q2,(err,result)=>{
                                        if(err) throw err;
                                        res.redirect("/show");
                                            });
                                                }
                                    catch(err){
                                        res.send("some error occured please try again!");
                                    }
                        });
                    }
    catch(err){
        res.send("some error occured please try again!");
    }
    });

app.get("/delete/:id",(req,res)=>{
    let {id} = req.params;
    let q = `select * from user where id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err; 
            let data = result[0];
           res.render("delete.ejs",{data});
        });
    }
    catch(err){
        res.send("some error occured please try again!");
    }
});

app.delete("/show/:id",(req,res)=>{
    let {id} = req.params;
    let {password,email} = req.body;
    let q = `select password,email from user where id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let storedPassword = result[0].password;
            let storedemail = result[0].email;
            if(storedPassword!==password || storedemail!==email){
                return res.send("<script>alert('Wrong password or email'); window.location='/show';</script>");
            }
                                let q2 = `delete from user where password='${password}'`;
                                    try{
                                        connection.query(q2,(err,result)=>{
                                        if(err) throw err;
                                        res.redirect("/show");
                                            });
                                                }
                                    catch(err){
                                        res.send("some error occured please try again!");
                                    }
                        });
                    }
    catch(err){
        res.send("some error occured please try again!");
    }
    });

app.get("/add",(req,res)=>{
    res.render("add.ejs");
});
app.post("/show",(req,res)=>{
    let id = uuidv4();
    let data =[id, req.body.username, req.body.email , req.body.password];
    let q = `insert into user(id,username,email,password) values (?,?,?,?)`;
    try{
        connection.query(q,data,(err,result)=>{
            if(err) throw err;
            res.redirect("/show");
        });
    }
    catch(err){
        res.send("some error occured please try again!");
    }

});
// connection.end();