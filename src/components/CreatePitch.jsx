import { useState } from 'react'
import { generatePitch } from '../services/openaiService'
import { supabase } from '../services/supabaseClient'
import { useNavigate } from 'react-router-dom'
import './CreatePitch.css'

export default function CreatePitch(){
  const [idea,setIdea] = useState('')
  const [tone,setTone] = useState('formal')
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleGenerate(){
    if(!idea.trim()) return alert('Please enter an idea')
    setLoading(true)
    try{
      const result = await generatePitch(idea, tone)
      // save in supabase
      const { data, error } = await supabase.from('pitches').insert({ idea, pitch: result }).select().single()
      if(error){
        console.error(error)
        // fallback to localStorage
        localStorage.setItem('generatedPitch', result)
        navigate('/result')
      } else {
        // store id and go to export by id
        localStorage.setItem('generatedPitch', result)
        navigate(`/export/${data.id}`)
      }
    }catch(e){
      console.error(e)
      alert('Error generating pitch')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="create-container">
      <h1>Create Pitch</h1>
      <textarea placeholder="Describe your startup idea..." value={idea} onChange={e=>setIdea(e.target.value)} />
      <select value={tone} onChange={e=>setTone(e.target.value)}>
        <option value="formal">Formal</option>
        <option value="friendly">Friendly</option>
        <option value="fun">Fun</option>
      </select>
      <button onClick={handleGenerate} disabled={loading}>{loading ? 'Generating...' : 'Generate Pitch'}</button>
    </div>
  )
}
