function TodoItem({task, index, deleteTask, toggle, editIndex, editText, setEditText, saveEdit, startEdit}) {
  return (
    <li>
          {editIndex === task._id? (
            <>
            <input
             autoFocus
             value={editText}
             onChange={(e) => setEditText(e.target.value)}
            />
            <button onClick={() => saveEdit(task._id)} disabled={!editText}>Save</button>
            </>
          
          ) : (
            <span onClick={() => toggle(task._id)}
            className={task.done? "done" :  ""}>
              {task.text}
            </span>
          )}
          <div>
            <button onClick={() => {startEdit(task)}}>Edit</button>

            <button className="delete-btn" onClick={(e) =>{
            e.stopPropagation();
             deleteTask(task._id);
             }} 
             >Delete</button>
          </div>
          
          </li>
  );
}

export default TodoItem;