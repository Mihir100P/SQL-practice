const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'apnacollege',
    password:'Mihir1052003'
});
let createRandomUser = () =>{
    // return random details in array form
    return [
      faker.string.uuid(),
      faker.internet.username(), 
      faker.internet.email(),
      faker.internet.password()
    ]
  }
//let q = "SHOW TABLES";
//let q = "CREATE TABLE user (id int(10) primary key ,username varchar(100) not null , email varchar(100) not null,password varchar(100) not null)";

 // insert single value
//let q = "INSERT INTO user (id,username,email,password) VALUES(?,?,?,?)";
//let data = [734,"Mihir","prajapt@gmail.com","Mihir@123"];

//insert many data
let q = "INSERT INTO user (id,username,email,password) VALUES ?";
data=[]; //for multiple insert array inside array
for(i=1;i<=100;i++){ //taking faker data in array form 
    data.push(createRandomUser());
}
try{
    connection.query(q,[data],(err,result)=>{
        if(err) throw err;
        console.log(result);
    });
}
catch(err){
    console.log(err);
}
connection.end();
//console.log(createRandomUser());