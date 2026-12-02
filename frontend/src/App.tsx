import {BrowserRouter, Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoutes, RequireNoOrg, RequireOrg} from "./components/ProtectedRoutes.tsx";
import CreateOrganization from "./pages/organization/CreateOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import PublicRoutes from "./components/PublicRoutes.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route element={<PublicRoutes />}>
            <Route path={'/login'} element={<LoginPage />}/>
            <Route path={'/register'} element={<Register />} />
          </Route>
          <Route element={<ProtectedRoutes />}>
              <Route element={<RequireNoOrg />}>
                  <Route path={'/new'} element={<CreateOrganization />} />
              </Route>
              <Route element={<RequireOrg />}>
                  <Route path={'/dashboard'} element={<Dashboard />} />
              </Route>

          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
