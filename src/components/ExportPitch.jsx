import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabaseClient'
import jsPDF from 'jspdf'
import './ExportPitch.css'

export default function ExportPitch(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [pitch, setPitch] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    async function load(){
      if(id){
        setLoading(true)
        try{
          const { data, error } = await supabase.from('pitches').select('pitch, idea, created_at').eq('id', id).single()
          if(error) {
            console.error(error)
            const local = localStorage.getItem('generatedPitch') || ''
            setPitch(local)
          } else {
            setPitch(typeof data.pitch === 'string' ? data.pitch : JSON.stringify(data.pitch, null, 2))
          }
        }catch(e){
          console.error(e)
          setPitch(localStorage.getItem('generatedPitch') || '')
        }finally{
          setLoading(false)
        }
      } else {
        setPitch(localStorage.getItem('generatedPitch') || '')
      }
    }
    load()
  },[id])

  function downloadTxt(){
    const blob = new Blob([pitch || ''], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'PitchCraft.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  function downloadPdf(){
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })
    const left = 40
    const top = 60
    const maxLineWidth = 510
    const lines = doc.splitTextToSize(pitch || '', maxLineWidth)
    doc.setFontSize(12)
    doc.text(lines, left, top)
    doc.save('PitchCraft.pdf')
  }

  return (
    <div className="export-container">
      <h1>Export Pitch</h1>
      {loading ? <p>Loading...</p> : pitch ? (
        <>
          <div className="export-preview">
            <h3>Preview</h3>
            <pre className="export-text">{pitch}</pre>
          </div>
          <div className="export-actions">
            <button onClick={downloadPdf}>Download as PDF</button>
            <button onClick={downloadTxt}>Download as TXT</button>
            <button onClick={()=>navigate(-1)} className="secondary">Back</button>
          </div>
        </>
      ) : (
        <>
          <p>No pitch found. Create one first.</p>
          <div className="export-actions">
            <button onClick={()=>navigate('/create')}>Create Pitch</button>
          </div>
        </>
      )}
    </div>
  )
}
