import React from 'react'
export default function Feed(){
  const posts = [{id:1,title:'Inter-school Football Trials',body:'Open to U16'}]
  return (
    <div>
      <h2 className='text-xl font-semibold mb-3'>Feed</h2>
      <div className='space-y-3'>
        {posts.map(p=> (
          <div key={p.id} className='bg-white p-4 rounded shadow-sm'>
            <div className='font-semibold'>{p.title}</div>
            <div className='text-sm text-slate-600'>{p.body}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
