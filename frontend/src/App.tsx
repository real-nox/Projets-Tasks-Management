import {BrowserRouter, Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/login'} element={<LoginPage />}/>
        <Route path={'/register'} element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
