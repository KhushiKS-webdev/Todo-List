import './Todo.css'
import {useState} from 'react'
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoDateTime from './TodoDateTime';
import { getLocalStorageTodoData, setLocalStorageTodoData } from './TodoLocalstorage';


const Todo = () => {
    const [task,setTask]=useState(()=>getLocalStorageTodoData())
    
    const handleFormSubmit=(inputValue)=>{
        const {id ,content,checked}=inputValue

        if(!content) return;

        const ifTodoMatched=task.find((curElem)=>
            curElem.content === content
            
        )
        if(ifTodoMatched) return;

        setTask((prev)=>[...prev, {id,content,checked}])    
    }
    //todo  Add to localStorage
    setLocalStorageTodoData(task)

     //todo delete btn
    const handleDeleteBtn=(value)=>{
        const updatedTask=task.filter((curElem)=> curElem.content !== value)
        setTask(updatedTask)
     } 
    //todo check btn
     const handleCheckBtn=(value)=>{
        const updateCheck=task.map((curElem)=>
        curElem.content===value 
          ? {...curElem, checked: !curElem.checked}
           :curElem   
        );
        setTask(updateCheck);
     };
     //todo Clear btn
     const handleClearBtn=()=>{
        setTask([])
     }

     

  return (
    <section className='todo-container'>
        <header>
            <h1>Todo List</h1>
            <TodoDateTime/>
        </header>
        <TodoForm onAddForm={handleFormSubmit}/>
        <section className='my-list'>
            <ul className='todo-list'>
                {
                    task.map((curElem)=>{
                        return(
                            <TodoList 
                             key={curElem.id}
                             data={curElem.content} 
                             checked={curElem.checked}
                             onhandleDeleteBtn={handleDeleteBtn}
                             onhandleCheckBtn={handleCheckBtn}
                             />
                        )
                    })
                }
            </ul>
        </section>
        <section>
             <button className='clear-btn' onClick={handleClearBtn}>Clear all</button>

        </section>

    </section>
  )
}

export default Todo
