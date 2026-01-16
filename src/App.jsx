import {createBrowserRouter, RouterProvider} from "react-router-dom";

import AppLayout from "./layouts/app-layout";
import Landing from "./pages/landing";
import JobPage from "./pages/jobs";
import JobListing from "./pages/jobListing";
import MyJobs from "./pages/myJobs";
import Onboarding from "./pages/onboarding";
import PostJob from "./pages/postJob";
import SavedJobs from "./pages/savedJobs";

import { Button } from "./components/ui/button";

import { ThemeProvider } from "./components/ui/theme-provider";


const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children:[
      {
        path:'/',
        element: <Landing />
      },
       {
        path:'/onboarding',
        element: <Onboarding />
      },
       {
        path:'/postJob',
        element: <PostJob />
      },
       {
        path:'/savedJobs',
        element: <SavedJobs />
      },
       {
        path:'/myJobs',
        element: <MyJobs />
      },
       {
        path:'/jobListing',
        element: <JobListing />
      },
       {
        path:'/jobs/:id',
        element: <JobPage />
      },
    ]
  }
])

function App() {
  return (
       <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router}/>
    </ThemeProvider>
    
  )
}

export default App
