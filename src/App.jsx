import { useState ,useEffect} from 'react'
 import { v4 as uuidv4 } from 'uuid';
  import './App.css'
   function App() { 
    const [todo, settodo] = useState("")
     const [todos, settodos] = useState([])
    useEffect(() => {
  const todostring = localStorage.getItem("todos");
  if (todostring) {
    let savetodos = JSON.parse(todostring);
    settodos(savetodos);
  }
}, []);

const savetodo = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};
      const handleAdd=()=>{
          if (todo.trim() === "") return;
         settodos([...todos, {id:uuidv4(), todo, iscomplete: false}])
       settodo("")
      savetodo(); }
       const handleChange=(e)=>{ settodo(e.target.value) } 
       const handleToggle=(e)=>{ 
        const id=e.target.name;
         const index=todos.findIndex(item=>item.id===id);
          const newtodos=[...todos];
           newtodos[index].iscomplete=!newtodos[index].iscomplete; 
           settodos(newtodos);
          savetodo(); } 
           const handleDelete=(e,id)=>{
       
         const index=todos.findIndex(item=>item.id===id);
          const newtodos=todos.filter((item)=>item.id!==id);
          settodos(newtodos);
          savetodo();
           }
           const handleEdit=(e,id)=>{

          const t=todos.filter(item=>item.id==id);
         settodo(t[0].todo);
         const index=todos.findIndex(item=>item.id===id);
          const newtodos=todos.filter((item)=>item.id!==id);
          settodos(newtodos);
          savetodo();
           }
           
           return ( 
           <> 
           <div className='coinatiner'>
           <input className='search' onChange={handleChange}  value={todo} type="text" /> <button onClick={handleAdd}>add</button>
            <div className='todos'>
              {todos.length===0 && <div>no todo availble</div>} 
              {todos.map(items=>{ return( <div key={items.id}
               className="todo">
             <div className='flex
             '> <input
              type="checkbox"
              name={items.id}
              checked={items.iscomplete}
              onChange={handleToggle}
             
            />
            <div  className={items.iscomplete ? "line-through" : ""}>
              {items.todo}
            </div></div> 
            <div className="buttons">
              <button onClick={(e)=>{handleDelete(e,items.id)}}>delete</button>
              <button onClick={(e)=>{handleEdit(e,items.id)}} >edit</button>
            </div>
                  </div> 
                  ) 
                  })}
                   </div> 
                   </div>
                   </> 
                   ) 
                  } 
                   export default App