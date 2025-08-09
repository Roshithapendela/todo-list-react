import { useState } from 'react'
import './App.css'
import TaskItem from './Components/taskItem'
function App() {
  const [newTask,setNewTask]=useState("")
  const [myTasks,setNewTasks]=useState(["React Js","Python"]);
  const [completedTasks,setCompletedTasks]=useState([]);
  function handleAddTask(e) {
    let newValue=e.target.value;
    setNewTask(newValue); 
  }
  function addTask(){
    console.log(newTask);
  setNewTasks(prev=>[...prev,newTask]);
  console.log(myTasks);
  setNewTask("")
   }
   function deleteTask(taskName){
    let afterdeletion=myTasks.filter(x=>x!=taskName);
    setNewTasks(afterdeletion)
   }
   function completeTask(taskName){
    let completed=myTasks.filter(x=>x==taskName);
    setCompletedTasks(prev=>[...prev,completed[0]])
    setNewTasks(prev => prev.filter(x => x !== taskName)); 

   }
  
 
  return (
    <div className="main-body d-flex justify-content-center align-items-center ">
     <div className="todo-maincontainer ">
        <h2 className="d-flex justify-content-center align-items-center text-decoration-underline"> To-Do List</h2>
        <div>
          <div className="todo-container-input-div">
          <div className="form-floating w-75">
              <label  htmlFor="exampleFormControlInput1"></label>
              <input type="text" className="form-control" id="exampleFormControlInput1"  onChange={(e)=>{
                 handleAddTask(e)
              }} value={newTask} placeholder="Enter item"/>
          </div>
          <button className=" btn btn-primary " id="add-button" onClick={(e)=>{addTask(e)}}> Add item </button>
          </div> 
          <h4>To be Completed</h4>
          <ul className="unordered-list">
            {
              myTasks.map((task,index)=>
                <TaskItem taskName={task} key={index} deleteTask={deleteTask} completeTask={completeTask}/>
              )
            }
            
            
          </ul>
          <hr/>
          <h4>Completed</h4>
          <ul className="unordered-list">
            {
              completedTasks.map((task,index)=>
                <TaskItem taskName={task} key={index} deleteTask={deleteTask} completeTask={completeTask}/>
              )
            }
            
            
          </ul>
        </div>
     </div>
    </div>
  )
}

export default App
