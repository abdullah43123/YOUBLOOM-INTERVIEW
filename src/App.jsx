import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import MainPage from './pages/MainPage'
import DetailPage from './pages/DetailPage'
import SessionWrapper from './sessionChecker/SessionWrapper'
import LoginGuard from './sessionChecker/LoginGuard'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<><LoginGuard><Login /></LoginGuard></>} />
        <Route path='/login' element={<><LoginGuard><Login /></LoginGuard></>} />
        <Route path='/home' element={<><SessionWrapper><MainPage /></SessionWrapper></>} />
        <Route path='/user/:id' element={<><SessionWrapper><DetailPage /></SessionWrapper></>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
