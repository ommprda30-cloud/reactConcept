import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import MainPage from './components/MainPage'
import Home from './pages/Home'
import About from './pages/About'
// import Projects from './pages/Project'
import Contact from './pages/Contact'
import Project from './pages/Project'
import Login from './pages/Login'

const RouterLayout = () => {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainPage />,
      children: [
        {
          path: "/home",
          element: <Home />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/project",
          element: <Project />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/login",
          element: <Login />
        },
        {
          path: "/dashboard",
          element: <Dashboard />
        }
      ]
    }
  ])

  return <RouterProvider router={routes} />
}

export default RouterLayout