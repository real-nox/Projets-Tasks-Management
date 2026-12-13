import {Routes, Route, Navigate} from 'react-router-dom';
import LoginPage from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import {ProtectedRoute} from "./routes/ProtectedRoutes.tsx";
import SetupOrganization from "./pages/SetupOrganization.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";
import {ThemeProvider} from "./context/ThemeContext.tsx";
import RedirectRoute from "./routes/RedirectRoute.tsx";
import VerifyEmail from "./pages/VerifyEmail.tsx";
import OrganizationCreated from "./components/organization/OrganizationCreated.tsx";
import Project from "./pages/ProjectPage.tsx";
import {Tasks} from "./pages/Tasks.tsx";
import Projects from "./pages/Projects.tsx";

function App() {
    return (
        <ThemeProvider>
            <Routes>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/register' element={<Register/>}/>

                <Route element={<ProtectedRoute allowNoOrg allowUnverified/>}>
                    <Route path='/verify' element={<VerifyEmail/>}/>
                </Route>

                <Route element={<ProtectedRoute allowNoOrg/>}>
                    <Route path='/new' element={<SetupOrganization/>}/>
                </Route>

                <Route element={<ProtectedRoute/>}>
                    <Route path='/created' element={<OrganizationCreated />} />
                    <Route path='/' element={<RedirectRoute/>}/>

                    <Route path='/:slang' element={<AppLayout/>}>
                        <Route index path="dashboard" element={<Dashboard/>}/>
                        <Route path='projects' element={<Projects/>}/>
                        <Route path='tasks' element={<Tasks/>}/>
                        <Route path='notifications' element={<Dashboard/>}/>
                        <Route path='team' element={<Dashboard/>}/>
                        <Route path='organization' element={<Dashboard/>}/>
                        <Route path='organization/settings' element={<Dashboard/>}/>
                        <Route path='me/settings' element={<Dashboard/>}/>

                        { /* Projects */}
                        <Route path='projects/:id' element={<Project />} />
                    </Route>
                </Route>

                <Route path='*' element={<Navigate to="/404" replace />} />
                <Route path="/404" element={<div><p>ERROR 404</p></div>}/>
            </Routes>
        </ThemeProvider>
    )
}

export default App;