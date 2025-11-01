import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LoginRegister from './components/LoginRegister'
import Dashboard from './components/Dashboard'
import CreatePitch from './components/CreatePitch'
import GeneratedPitch from './components/GeneratedPitch'
import ExportPitch from './components/ExportPitch'
import { supabase } from './services/supabaseClient'

export default function App(){
  const [session, setSession] = useState(null)

  useEffect(()=>{
    // check initial session
    supabase.auth.getSession().then(({ data })=>{
      setSession(data.session)
    })
    const { subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return ()=> subscription?.unsubscribe()
  },[])

  return (
    <div className="container">
      <Routes>
        <Route path="/" element={!session ? <LoginRegister/> : <Navigate to='/dashboard'/>} />
        <Route path="/dashboard" element={session ? <Dashboard/> : <Navigate to='/'/>} />
        <Route path="/create" element={session ? <CreatePitch/> : <Navigate to='/'/>} />
        <Route path="/result" element={session ? <GeneratedPitch/> : <Navigate to='/'/>} />
        <Route path="/export" element={session ? <ExportPitch/> : <Navigate to='/'/>} />
        <Route path="/export/:id" element={session ? <ExportPitch/> : <Navigate to='/'/>} />
        <Route path="*" element={<Navigate to='/'/>} />
      </Routes>
    </div>
  )
}
