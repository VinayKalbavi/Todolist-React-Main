import './App.css'
import { useState, useEffect} from "react";
import TodoItem from './components/TodoItem';
import TodoInput from './components/TodoInput';
import Header from './components/Header';
import { useRef } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  // const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const inputRef = useRef();

   const addTask = () => {
        if(task.trim() === "") {
          setError("Please enter your Todo!!");
          return;
        };

        setTasks([...tasks, {text: task, done: false}]);
        setTask("");
        setError("")
      }

    const deleteTask = (index) => {
      const newTasks = tasks.filter((_, i) => i !== index);
      setTasks(newTasks);
    }

    const toggle = (index) => {
      const newTasks = [...tasks];
      newTasks[index].done = !newTasks[index].done;
      setTasks(newTasks);
    }

      // useEffect(() => {
      //   fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      //   .then((res) => res.json())
      //   .then((data) => {
      //     const formatted = data.map((item) => ({
      //       text: item.title,
      //       done: item.completed
      //     }));
      //     setTasks(formatted);
      //     setLoading(false);
      //   })
      //   .catch((err) => {
      //     console.error("Error fetching tasks:", err);
      //   })
      // }, []);

      useEffect(() => {
        // console.log("Saving tasks to localStorage:", tasks);
        localStorage.setItem("tasks", 
          JSON.stringify(tasks));
      }, [tasks])

      const startEdit = (index) => {
        setEditIndex(index);
        setEditText(tasks[index].text)
      };

      const saveEdit = () => {
        const newTasks = [...tasks];
        newTasks[editIndex].text = editText;
        setTasks(newTasks);
        setEditIndex(null);
        setEditText("");
      };

      const markAllDone = () => {
        setTasks(tasks.map(t => ({...t, done:true })))
      }

      const DeletedCompleted = () => {
        setTasks(tasks.filter(t => !t.done))
      }

      useEffect(() => {
        inputRef.current.focus();
      }, []);


  return (
    <div className="container">
      
      <Header 
      total={tasks.length} 
      tasks={tasks}
      markAllDone={markAllDone}
      DeletedCompleted={DeletedCompleted}
      />
      <TodoInput
      inputRef={inputRef}
      task={task}
      setTask={setTask}
      setTasks={setTasks}
      addTask={addTask}
      />


      {error && <p style={{color: "red"}}
      >{error}</p>}
      {tasks.length === 0 && (
        <p style={{color: "gray"}}>No tasks yet</p>
      )}
      {/* {loading && <p>Loading...</p>} */}

      <ul>

        {tasks.map((t, index) => (
          <TodoItem
          key={index}
          task={t}
          index={index}
          deleteTask={deleteTask}
          toggle={toggle}
          editIndex={editIndex}
          editText={editText}
          setEditText={setEditText}
          saveEdit={saveEdit}
          startEdit={startEdit}
          />
        )
        )}
      </ul>      
    </div>
  );
}

export default App;