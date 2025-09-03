import React, {useState} from 'react'
import API from '../lib/api'

export default function DrillRecorder(){
  const [type,setType]=useState('run')
  const [value,setValue]=useState('')
  const [result,setResult]=useState(null)

  async function submit(){
    try{
      const payload = { sport: 'football', drillType: type, value: Number(value), units: type==='run'?'seconds':'count' }
      const res = await API.post('/drills', payload)
      setResult(res.data)
    }catch(e){ console.error(e); alert('Failed') }
  }

  return (
    <div>
      <h2 className='text-xl font-semibold mb-3'>Record Drill</h2>
      <div className='bg-white p-4 rounded shadow-sm space-y-3'>
        <select value={type} onChange={e=>setType(e.target.value)} className='border p-2 rounded'>
          <option value='run'>Run (s)</option>
          <option value='jump'>Jump (cm)</option>
          <option value='pushups'>Push-ups (count)</option>
        </select>
        <input value={value} onChange={e=>setValue(e.target.value)} className='border p-2 rounded' placeholder='value' />
        <button onClick={submit} className='px-4 py-2 bg-blue-600 text-white rounded'>Submit</button>
        {result && (
          <div className='mt-3 p-3 border rounded'>
            <div className='font-medium'>Normalized Score: {result.normalized_score}</div>
            <div className='text-sm text-slate-600'>Recommendation: {result.recommendation}</div>
          </div>
        )}
      </div>
    </div>
  )
}
