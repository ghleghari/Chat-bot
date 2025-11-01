import jsPDF from 'jspdf'
import './GeneratedPitch.css'
import { useEffect, useState } from 'react'

export default function GeneratedPitch(){
  const [pitch, setPitch] = useState('')

  useEffect(()=>{
    const p = localStorage.getItem('generatedPitch') || ''
    setPitch(p)
  },[])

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
    <div className="generated-container">
      <h1>Generated Pitch</h1>
      {pitch ? (
        <>
          <pre className="result">{pitch}</pre>
          <div style={{marginTop:12}}>
            <button onClick={downloadPdf}>Download PDF</button>
          </div>
        </>
      ) : (
        <p>No generated pitch found. Create one first.</p>
      )}
    </div>
  )
}
