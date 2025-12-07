import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Login from "./pages/Auth/Login"
import SignUp from "./pages/Auth/SignUp"
import Home from "./pages/Dashboard/Home"
import Expense from "./pages/Dashboard/Expense"
import Income from "./pages/Dashboard/Income"
import Root from "./components/Root"
import ProtectedRoute from "./components/ProtectedRoute"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element = {<Root/>}/>
        <Route path='/login' element = {<Login/>}/>
        <Route path='/signUp' element = {<SignUp/>}/>

        <Route path='/dashboard' element = {
          <ProtectedRoute>
            <Home/>
          </ProtectedRoute>
        }/>

        <Route path='/income' element = {
          <ProtectedRoute>
            <Income/>
          </ProtectedRoute>
        }/>

        <Route path='/expense' element = {
          <ProtectedRoute>
            <Expense/>
          </ProtectedRoute>
        }/>
      </Routes>
    </div>
  )
}

export default App


