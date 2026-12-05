import {Routes, Route } from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoute} from "./routes/ProtectedRoutes.tsx";
import SetupOrganization from "./pages/SetupOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";

function App() {
  return (
      <Routes>
            <Route path={'/login'} element={<LoginPage />}/>
            <Route path={'/register'} element={<Register />} />

          <Route element={<ProtectedRoute allowNoOrg/>}>
              <Route path={'/new'} element={<SetupOrganization />} />
          </Route>

              <Route element={<ProtectedRoute />}>
                  <Route element={<AppLayout />}>
                    <Route index path={'/'} element={<Dashboard />} />
                      <Route path={'/projects'} element={<Dashboard />} />
                      <Route path={'*'} element={<Dashboard />} />
                  </Route>
              </Route>


      </Routes>
  )
}

export default App
