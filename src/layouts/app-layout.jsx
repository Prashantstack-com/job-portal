import {Outlet} from 'react-router-dom'
import Header from "@/components/header"

const AppLayout = () => {
  return (
    <div>
      <div className='grid-background'> </div>
      <main className='min-h-screen container'>
        <Header />
        <Outlet /></main>
      <div className='p-1o text-center bg-grey-800 mt-10'>Made as a PracticeProject😊</div>
    </div>
  )
}

export default AppLayout
