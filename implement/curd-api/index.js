const express = require ('express');

const app = express();

app.use(express.json());

let students = [
    {id:1 , name : "Abhay" , course : "CSE"},
    {id:2 , name : "Aman" , course : "CSE"},
    {id:3 , name : "Ajay" , course : "CSE"}
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students',(req,res)=>{
    const student = req.body;
    student.push(students);
    res.send("student added ")

});
app.put('/students/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const student =students.find(s => s.id === id );
    if(student){
        student.name=req.body.name;
        res.send("studnets updated ");
    }
    else{
        res.status(404).send("Not Found");
    }
});
app.delete('/students/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    students = students.filter(s=>s.id!==id);
    res.send("student deleted ")
});
app.listen(3000 , () =>{
    console.log("server running at 3000")
});