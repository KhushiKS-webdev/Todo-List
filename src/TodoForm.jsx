
import {useState} from 'react'
const TodoForm = ({onAddForm}) => {
    const [inputValue,setInputValue]=useState({})

    const handleInput=(value)=>{
        setInputValue({id:value,content:value,checked:false})
    }
    const handleFormSubmit=(event)=>{
        event.preventDefault();
        onAddForm(inputValue)
        setInputValue({id:"",content:"",checked:""})
    }
  return (
    <section>
            <form onSubmit={handleFormSubmit}>
                <div>
                   <input type='text'
                   value={inputValue.content}
                   autoComplete='off'
                   onChange={(e)=>handleInput(e.target.value)}>

                   </input>
                </div> 
                <div>
                    <button >Add Task</button>
                </div>
            </form>  
    </section>
  )
}

export default TodoForm
