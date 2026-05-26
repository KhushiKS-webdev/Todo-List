import React from 'react'
import {useState} from 'react'
const TodoDateTime = () => {
    const [dateTime,setDateTime]=useState('')
    setInterval(() => {   
       const now=new Date();
       const formattedDate=now.toLocaleDateString();
       const formattedTime=now.toLocaleTimeString();
       setDateTime(`${formattedDate} - ${formattedTime}`)

     }, 1000);
  return (
    <header>
        <h2 className='date-time'>{dateTime}</h2>
    </header>
  )
}

export default TodoDateTime

