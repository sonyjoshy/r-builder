import { Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import Resumesteps from './Pages/Resumesteps'
import { Route } from 'react-router-dom'
import Resumeform from './Pages/Resumeform'
import View from './Pages/View'
import Allresume from './Pages/Allresume'
import Downloads from './Pages/Downloads'
import Pnf from './Pages/Pnf'
import { ToastContainer } from 'react-toastify'




function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/steps' element={<Resumesteps/>} />
      <Route path='/form' element={<Resumeform/>} />
      <Route path='/view/:id' element={<View/>} />
      <Route path='/all-resumes' element={<Allresume/>} />
      <Route path='/downloads' element={<Downloads/>} />

      {/*redirect to pnf according to invalid url */}
      <Route path='/*' element={<Pnf/>} />
    </Routes>
    <ToastContainer position='top-right' autoClose={3000} theme='colored'/>
    
    </>
  )
}

export default App