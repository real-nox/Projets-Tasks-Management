import {BrowserRouter, Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {useAuth} from "./hooks/UseAuth.tsx";
import ProtectedRoutes from "./components/ProtectedRoutes.tsx";

function App() {
    const { user } = useAuth();
    const isAuthenticated = Boolean(user)

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/login'} element={<LoginPage />}/>
        <Route path={'/register'} element={<Register />} />

          <Route element={<ProtectedRoutes isAuthenticated={isAuthenticated} isCompleted={!user?.id_org}/>}>
              <Route path={'*'} />
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
