import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import HomePage from './pages/Home'
import ExperiencePage from './pages/Experience'
import ProjectsPage from './pages/Projects'
import CaseStudy from './pages/CaseStudy'
import AboutPage from './pages/About'
import ContactPage from './pages/Contact'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([{
  element: <App />,
  children: [
    { index: true, element: <HomePage /> },
    { path: 'experience', element: <ExperiencePage /> },
    { path: 'projects', element: <ProjectsPage /> },
    { path: 'projects/:slug', element: <CaseStudy /> },
    { path: 'about', element: <AboutPage /> },
    { path: 'contact', element: <ContactPage /> },
    { path: '*', element: <NotFound /> },
  ],
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
