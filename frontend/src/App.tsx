import {Routes, Route} from 'react-router'
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoute} from "./routes/ProtectedRoutes.tsx";
import SetupOrganization from "./pages/SetupOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";
import {ThemeProvider} from "./context/ThemeContext.tsx";
import RedirectRoute from "./routes/RedirectRoute.tsx";

function App() {
    return (
        <ThemeProvider>
            <Routes>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/register' element={<Register/>}/>

                <Route element={<ProtectedRoute allowNoOrg/>}>
                    <Route path='/new' element={<SetupOrganization/>}/>
                </Route>

                <Route element={<ProtectedRoute/>}>
                    <Route path='/' element={<RedirectRoute/>}/>

                    <Route path={"/:slang"} element={<AppLayout/>}>
                        <Route index path="dashboard" element={<Dashboard />} />
                        <Route path='projects' element={<Dashboard/>}/>
                        <Route path='*' element={<Dashboard/>}/>
                    </Route>
                </Route>
            </Routes>
        </ThemeProvider>
    )
}

export default App
