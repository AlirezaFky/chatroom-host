// base imports
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // creating pages 

// page imports
import Layout from './pages/Layout';
import Home from './pages/Home';
import ServerList from './pages/ServerList';
import CreateServer from './pages/CreateServer';
import Profile from './pages/Profile';
import Chatroom from './pages/Chatroom';


function App()
{
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/serverlist" element={<ServerList />} />
          <Route path="/create-server" element={<CreateServer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/room" element={<Chatroom />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

