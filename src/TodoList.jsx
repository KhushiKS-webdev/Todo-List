import React from 'react'
import { MdCheck,MdDeleteForever  } from "react-icons/md";
const TodoList = ({data,onhandleDeleteBtn,onhandleCheckBtn,checked}) => {
  return (

      <li  className='todo-item'>
        <span className={checked ? "checkedlist" : "notCheckedList"}>{data}</span>
        <button className="check-btn" onClick={()=>onhandleCheckBtn(data)}>
            <MdCheck/>
        </button>
        <button className='delete-btn' onClick={()=>onhandleDeleteBtn(data)}>
            <MdDeleteForever />
        </button>

        </li>
    
  )
  
}

export default TodoList
