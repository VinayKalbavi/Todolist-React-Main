import { useState, useEffect} from "react";
import { useNavigate, Link } from "react-router-dom";
import TodoItem from '../components/TodoItem';
import TodoInput from '../components/TodoInput';
import Header from '../components/Header';
import { useRef } from 'react';
import '../App.css'

const Home = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [adding, setAdding] = useState(false);
  const inputRef = useRef();
  const navigate = useNavigate();
  // const [editId, setEditId] = useState(null);


  useEffect(() => {
    const token = localStorage.getItem("token");
  
    fetch("http://localhost:5000/todos", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      });
  }, [navigate]);

  const addTask = async () => {
    const token = localStorage.getItem("token");
  
    try {
      const res = await fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` // 🔥 ADD THIS
        },
        body: JSON.stringify({ text: task })
      });
  
      const data = await res.json();
      setTasks([...tasks, data]);
      
      setTask("");
  
    } catch (err) {
      console.log(err);
    }
    setAdding(false);
  };
    const deleteTask = async (id) => {
      const token = localStorage.getItem("token");

      try{
        await fetch(`http://localhost:5000/todos/${id}`, 
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setTasks(tasks.filter(t => t._id !== id));
      } catch(err) {
        setError("Failed to delete task")
      }
      
    }

    const toggle = async (id) => {
      const token = localStorage.getItem("token");

      try{
        await fetch(`http://localhost:5000/todos/${id}/toggle`, 
      {
        method: "PUT",
        headers: {
        Authorization: `Bearer ${token} `
        }
      });

      setTasks(tasks.map(t => t._id === id? {...t, done: !t.done} : t ));
      } catch(err) {
        setError("Failed to update Task")
      }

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

      const startEdit = (task) => {
        setEditIndex(task._id);
        setEditText(task.text)
      };

      const saveEdit = async (id) => {
        // const id = tasks[editIndex]._id;
        const token = localStorage.getItem("token");

        const res = await fetch(`http://localhost:5000/todos/${id}/edit`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({text: editText})
        })

        const updated = await res.json();
        // const newTasks = [...tasks];
        // newTasks[editIndex] = updated;

       setTasks(tasks.map((t) => t._id === id? updated : t))
        // setTasks(newTasks)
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
    <div>
      
      <nav style={{background: "white", padding:"10px"}}>
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link>
      </nav>

    <div className="container">
      {/* <button onClick={() => navigate("/login")}>go to login</button> */}
      <button 
        className="logout-btn"
        onClick={()=> {
        localStorage.removeItem("token");
        // navigate("/login")
        window.location.href = "/login"
      }}>Logout</button>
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
      adding={adding}
      />


      {error && <p style={{color: "red"}}
      >{error}</p>}
      {tasks.length === 0 && !loading && (
        <p style={{color: "gray"}}>No tasks yet</p>
      )}
      {loading && <p>Loading...</p>}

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
    </div>
  );
}

export default Home;