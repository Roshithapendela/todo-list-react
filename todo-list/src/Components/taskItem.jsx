import React from "react";

function TaskItem({taskName, deleteTask , completeTask}) {
    return(
      <>
       <li className="task d-flex justify-content-between"> {taskName}
              <div className="two-buttons">
                <button className="btn btn-success btn-sm" onClick={()=>{
                    completeTask(taskName)
                }}>Complete</button>
                <button className="btn btn-danger btn-sm" onClick={()=>{deleteTask(taskName)}}> Delete</button>
              </div>
        </li>
      </>
    )
}

export default TaskItem;

