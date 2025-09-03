import React from 'react'
import { Link, Outlet } from 'react-router-dom'
export default function App(){
  return (
    <div className='min-h-screen'>
      <header className='bg-white shadow'>
        <div className='max-w-5xl mx-auto p-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 rounded bg-blue-600 text-white flex items-center justify-center font-bold'>ST</div>
            <div>
              <div className='font-semibold'>SportsTalent</div>
              <div className='text-xs text-slate-500'>Discover · Train · Shortlist</div>
            </div>
          </div>
          <nav className='flex gap-4'>
            <Link to='/'>Feed</Link>
            <Link to='/record'>Record Drill</Link>
            <Link to='/profile'>Profile</Link>
          </nav>
        </div>
      </header>
      <main className='p-4 max-w-5xl mx-auto'>
        <Outlet />
      </main>
    </div>
  )
}
