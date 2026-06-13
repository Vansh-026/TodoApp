const express = require('express');
const app = express();
const port = 3001;
const path = require('path');
const methodOverride = require('method-override');
const { v4: uuidv4 } = require('uuid');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set("views",path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride('_method'));

let allTasks = [
  { id: uuidv4() , description: 'sleep' , completed: false },
  { id: uuidv4() , description: 'eat' , completed: false},
  { id: uuidv4() , description: 'walking' , completed: false}
];

app.get('/tasks', (req, res) => {
  res.render('index.ejs',{allTasks});
});

app.get("/tasks/new",(req,res)=>{
    res.render("new.ejs");
});

app.post('/tasks', (req, res) => {
  const { description } = req.body;
  let id = uuidv4();
  allTasks.push({id, description});
  res.redirect('/tasks');
});

app.put("/tasks/:id/completed",(req,res)=>{
    let {id}=req.params;
    let task=allTasks.find((t)=>t.id===id);
    if(task){
        task.completed=true;
    }

    res.redirect("/tasks");

});
app.delete("/tasks/:id/delete",(req,res)=>{
    let {id}=req.params;
    let task=allTasks.find((t)=>t.id===id);
    allTasks=allTasks.filter((t)=>id!==t.id);
    res.redirect("/tasks");

});



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 
