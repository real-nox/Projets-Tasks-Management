import {Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoute} from "./routes/ProtectedRoutes.tsx";
import SetupOrganization from "./pages/SetupOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";

function App() {
  return (
      <Routes>
            <Route path={'/login'} element={<LoginPage />}/>
            <Route path={'/register'} element={<Register />} />

          <Route element={<ProtectedRoute allowNoOrg roles={undefined}/>}>
              <Route path={'/new'} element={<SetupOrganization />} />
          </Route>

              <Route element={<ProtectedRoute roles={undefined} />}>
                  <Route path={'/dashboard'} element={<Dashboard />} />
              </Route>


      </Routes>
  )
}

export default App
