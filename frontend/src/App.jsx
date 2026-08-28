import React from 'react'
import {Route, Routes } from "react-router";

// Importing all pages here, to tie to routes.
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetailPage from './pages/NoteDetailPage';

import toast from "react-hot-toast";



const App = () => {
  return (
    <div>
      <button onClick={() => toast.success("congrats")} className="text-red-500 p-4 bg-pink-300">Click me</button>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>
      
    </div>
  );
};

export default App;
