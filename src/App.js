import logo from './logo.svg';
import './App.css';
import Signup from './components/Signup';
import Login from './components/Login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/protected-route/ProtectedRoute';
import Dashboard from './components/Dashboard';
import Home from './Pages/Home';
import AddItem from './Pages/AddItem.JS';
import ViewItems from './Pages/ViewItems.JS';

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
  <Route path="/dashboard" element={
    <ProtectedRoute>
      <Dashboard>
        <Home />
      </Dashboard>
    </ProtectedRoute>
  } />

  <Route path="/dashboard/add" element={
    <ProtectedRoute>
      <Dashboard>
        <AddItem />
      </Dashboard>
    </ProtectedRoute>
  } />

  <Route path="/dashboard/view" element={
    <ProtectedRoute>
      <Dashboard>
        <ViewItems />
      </Dashboard>
    </ProtectedRoute>
  } />




        <Route path="/" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
    </Routes>
    </BrowserRouter>
    
        
    </>

  );
}

export default App;
