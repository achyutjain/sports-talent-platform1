import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import DrillRecorder from './pages/DrillRecorder'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App/>}>
          <Route index element={<Feed/>} />
          <Route path='profile' element={<Profile/>} />
          <Route path='record' element={<DrillRecorder/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
