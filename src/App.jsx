import Navbar from './components/Navbar';
import { useState } from 'react';

function App() {
  const [todo,setTodo]=useState("");//input state for todo
  const [todos,setTodos]=useState([]);//array of todos

  function handleAdd() {
    setTodos([...todos, {todo,isCompleted:false}]); // Add the new todo to the list
    setTodo(""); // Clear the input field after adding
  }
    function handleEdit() {
    
  }
    function handleDelete(i) {
      let newtodos=[...todos];
      newtodos.splice(i,1);
      setTodos(newtodos); // Update the todos state after deletion
  }
  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  return (
    <>
    <Navbar/>
      <div className="container mx-auto my-5 bg-violet-100 min-h-[70vh] rounded-xl">
      <div className="addTodo">
        <h2 className="text-lg font-bold">Add a Todo</h2>
        <input type="text" onChange={handleChange} value={todo} className='w-80 border-e-amber-200'/>
    
        <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 font-bold text-white rounded-md mx-6'>save</button>
        
      </div>
        <h2 className='text-lg font-bold'> Your Todos</h2>
        <div className="todos">
         {todos.map((item,i)=>{
          
         return <div key={i} className="todo flex">
            <div >{item.todo} </div>
            <div className="buttons">
              <button onClick={handleEdit} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 font-bold text-white rounded-md mx-2'>edit</button>
                <button onClick={()=>handleDelete(i)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 font-bold text-white rounded-md mx-2'>delete</button>
            </div>
          </div>
})}
          
        </div>
      
      </div>
      

    </>
  )
  
}

export default App;
