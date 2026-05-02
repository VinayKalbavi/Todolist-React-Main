import './App.css'
import {Routes, Route} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <>
    

      <Routes>
        <Route 
          path="/" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }/>
        <Route path="/about" element={<About/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
    
    </>
  );
}

export default App;