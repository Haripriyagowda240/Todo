import { useState } from "react"
import "./style.css"
function Todo()
{
    let [todo,updatetodo]=useState(
        [
          {
            "tvalue":"add me",
            "tid":1
          }
        ]
    )
    let [tinc,update]=useState(2)
    function Addme()
    {
     let  tdata=document.getElementById("in1").value 
     updatetodo([
        ...todo,
        {
            "tvalue":tdata,
            "tid":tinc
        }
     ])
     update(++tinc)

    }
    function Del(delvalue)
    {
        let newtodo=todo.filter((e)=>
        {
            return e.tid!=delvalue
        })
        updatetodo(newtodo)
    }
    return(
     <div>
       <div id="search">
         <input type="email" class="form-control" id="in1" placeholder="Add a todo"></input>
        <button className="btn btn-success"onClick={()=>{Addme()}}>Add me</button>
       </div>
       <ul class="list-group">
            {
                todo.map(
                    (e)=>
                    {
                        return(
                           <div id="dd">
                             <li class="list-group-item">
                                <p>{e.tvalue}</p>
                                <button className="btn btn-danger"onClick={()=>{Del(e.tid)}}>❌</button>
                             </li>
                           </div>
                        )
                    }
                )
            }
        </ul>
     </div>
    )
}
export default Todo