import { useState } from 'react'
import NameForm from './components/example1.jsx'
import LoginForm from './components/example2.jsx'
import PreferenceForm from './components/example3.jsx'
import SimpleForm from './components/task1.jsx'
import ValidationForm from './components/task2.jsx'
import OrderForm from './components/task3.jsx'
import TodoList from './components/homework1.jsx'
import RegistrationForm from './components/homework2.jsx'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='forms-container'>  
      <SimpleForm/>
      {/* 
      <ValidationForm/>
      <OrderForm/>

      <NameForm/>
      <LoginForm/>
      <PreferenceForm/> 
      
      <TodoList/>
      <RegistrationForm/>
      */}
    </div>
    </>
  )
}

export default App
