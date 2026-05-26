const todokey='reactTodo';

export const getLocalStorageTodoData = () => {
  const rawData=localStorage.getItem(todokey)
    if(!rawData) return [];
    return JSON.parse(rawData)
}

export const setLocalStorageTodoData=(task)=>{
  return localStorage.setItem(todokey, JSON.stringify(task))

}