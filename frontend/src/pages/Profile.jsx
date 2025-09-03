import React from 'react'
export default function Profile(){
  return (
    <div>
      <h2 className='text-xl font-semibold mb-3'>My Profile</h2>
      <div className='bg-white p-4 rounded shadow-sm'>
        <div className='font-medium'>Athlete — Demo User</div>
        <div className='text-sm text-slate-600 mt-2'>Age: 16 • Sports: Football, Athletics</div>
      </div>
    </div>
  )
}
