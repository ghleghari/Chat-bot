import { Link } from 'react-router-dom'
import './Dashboard.css'
import { supabase } from '../services/supabaseClient'
import { useState, useEffect } from 'react'

export default function Dashboard(){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    supabase.auth.getUser().then(({ data })=>{
      setUser(data.user)
    })
  },[])

  return (
    <div className="dashboard-container">
      <h1>Welcome to Pitch Craft</h1>
      <p>Hi, {user?.email || 'user'} — create pitches or view previous ones.</p>
      <nav>
        <Link to="/create">Create Pitch</Link>
        <Link to="/result">Last Generated</Link>
        <Link to="/export">Export</Link>
      </nav>
    </div>
  )
}
