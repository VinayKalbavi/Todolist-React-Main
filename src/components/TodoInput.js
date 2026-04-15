function TodoInput({task, setTask, addTask, setTasks, inputRef}) {
  return (
    <div className='input-group'>
            <input 
            ref={inputRef}
            value={task}
            onChange={ (e) => {
              setTask(e.target.value)}}  
            onKeyDown={(e) => {
              if(e.key === "Enter") addTask();
            }}
            type="text" placeholder="Enter your work"/>
            <button className="add-btn" onClick={addTask} disabled={!task.trim()}>Add Todo</button>
            <button className='clear-btn' onClick={() => setTasks([])}>Clear all tasks</button>
          </div>
  );
}

export default TodoInput