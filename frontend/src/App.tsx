import {BrowserRouter, Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoutes, RequireOrg} from "./components/ProtectedRoutes.tsx";
import CreateOrganization from "./pages/organization/CreateOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path={'/login'} element={<LoginPage />}/>
          <Route path={'/register'} element={<Register />} />

          <Route element={<ProtectedRoutes />}>
              <Route element={<RequireOrg />}>
                  <Route path={'/new'} element={<CreateOrganization />} />
              </Route>
              <Route path={'/dashboard'} element={<Dashboard />} />
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
