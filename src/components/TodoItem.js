function TodoItem({task, index, deleteTask, toggle, editIndex, editText, setEditText, saveEdit, startEdit}) {
  return (
    <li>
          {editIndex === index? (
            <>
            <input
             autoFocus
             value={editText}
             onChange={(e) => setEditText(e.target.value)}
            />
            <button onClick={saveEdit}>Save</button>
            </>
          
          ) : (
            <span onClick={() => toggle(index)}
            className={task.done? "done" :  ""}>
              {task.text}
            </span>
          )}
          <div>
            <button onClick={() => startEdit(index)}>Edit</button>

            <button className="delete-btn" onClick={(e) =>{
            e.stopPropagation();
             deleteTask(index);
             }} 
             >Delete</button>
          </div>
          
          </li>
  );
}

export default TodoItem;