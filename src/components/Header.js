function Header({total, tasks, markAllDone, DeletedCompleted}) {
  return (
    <div>
      <h1>Todo App</h1>
    <p>Total Tasks: {total} </p>

    <button onClick={markAllDone} 
    style={{background: "green", color: "white", marginBottom: "14px" }}>Mark All Done</button>

    <button onClick={DeletedCompleted}
    style={{background: "red", color: "white", marginBottom: "14px", marginLeft: "10px" }}>Deleted completed</button>
    
    <div style={{marginBottom: "20px"}}>
      <span style={{color: "green"}}>Number of completed Task: {tasks.filter(t => t.done).length}</span>
      <span style={{color: "yellow", marginLeft: "75px"}}>Number of Remaining Task: {tasks.filter(t => !t.done).length}</span>
    </div>

    </div> 
  );
}

export default Header