import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddStudents from './pages/AddStudents'
import AddMark from './pages/AddMark'
import AllStudents from './pages/AllStudents'
import Login from './pages/LoginPage'
import Attendence from './pages/Attendence'
import { AppContextProvider } from './context/AppContext'
import ViewDetailStudent from './pages/ViewDetailStudent'

function App() {

  return (
    <>
      <AppContextProvider>
        <Navbar />

        {/* Routing */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/addstudents' element={<AddStudents />} />
          <Route path='/addmark' element={<AddMark />} />
          <Route path='/allstudents' element={<AllStudents />} />
          <Route path='/allstudents/:id' element={<ViewDetailStudent />} />
          <Route path='/login' element={<Login />} />
          <Route path='/attendance' element={<Attendence />} />
        </Routes>

      </AppContextProvider>
    </>
  )
}

export default App
