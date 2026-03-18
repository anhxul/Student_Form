import React, { useState } from 'react'
import './App.css'

const SUBJECTS = {
  math: 'Mathematics',
  science: 'Science',
  english: 'English',
  hindi: 'Hindi',
  social: 'Social Science',
}

const getGrade = (pct) => {
  if (pct >= 90) return { grade: 'A+', label: 'Outstanding', color: '#22c55e' }
  if (pct >= 75) return { grade: 'A',  label: 'Excellent',   color: '#3b82f6' }
  if (pct >= 60) return { grade: 'B',  label: 'Good',        color: '#8b5cf6' }
  if (pct >= 45) return { grade: 'C',  label: 'Average',     color: '#f59e0b' }
  return           { grade: 'D',  label: 'Needs Improvement', color: '#ef4444' }
}

const App = () => {
  const [name,      setName]      = useState('')
  const [age,       setAge]       = useState('')
  const [rollNo,    setRollNo]    = useState('')
  const [className, setClassName] = useState('')
  const [marks,     setMarks]     = useState({ math: '', science: '', english: '', hindi: '', social: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleMarks = (subject, value) => {
    setMarks(prev => ({ ...prev, [subject]: value }))
  }

  const totalMarks  = Object.values(marks).reduce((sum, m) => sum + (Number(m) || 0), 0)
  const percentage  = ((totalMarks / 500) * 100).toFixed(1)
  const gradeInfo   = getGrade(Number(percentage))

  const handleSubmit = () => {
    if (!name || !age || !rollNo || !className) {
      alert('Please fill in all personal details!')
      return
    }
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setName(''); setAge(''); setRollNo(''); setClassName('')
    setMarks({ math: '', science: '', english: '', hindi: '', social: '' })
  }

  /* ─────────────── FORM VIEW ─────────────── */
  if (!submitted) {
    return (
      <div className="page">
        <div className="card">
          <div className="card-header">
            <span className="badge">Student Portal</span>
            <h1 className="card-title">Report Card Form</h1>
            <p className="card-sub">Fill in the details below to generate your report</p>
          </div>

          {/* Personal Info */}
          <section className="section">
            <div className="section-label">
              <span>Personal Details</span>
              <span className="section-line" />
            </div>
            <div className="grid-2">
              <div className="field">
                <label>Full Name</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
              <div className="field">
                <label>Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  placeholder="16"
                />
              </div>
              <div className="field">
                <label>Roll Number</label>
                <input
                  type="number"
                  value={rollNo}
                  onChange={e => setRollNo(e.target.value)}
                  placeholder="21"
                />
              </div>
              <div className="field">
                <label>Class</label>
                <input
                  value={className}
                  onChange={e => setClassName(e.target.value)}
                  placeholder="10th - A"
                />
              </div>
            </div>
          </section>

          {/* Marks */}
          <section className="section">
            <div className="section-label">
              <span>Marks (out of 100)</span>
              <span className="section-line" />
            </div>
            {Object.entries(SUBJECTS).map(([key, subjectName]) => (
              <div key={key} className="subject-row">
                <span className="subject-name">{subjectName}</span>
                <input
                  className="marks-input"
                  type="number"
                  min="0"
                  max="100"
                  value={marks[key]}
                  onChange={e => handleMarks(key, e.target.value)}
                  placeholder="0"
                />
              </div>
            ))}
          </section>

          <button className="btn-primary" onClick={handleSubmit}>
            Generate Report Card →
          </button>
        </div>
      </div>
    )
  }

  /* ─────────────── REPORT VIEW ─────────────── */
  return (
    <div className="page">
      <div className="report-card">

        {/* Report Header */}
        <div className="report-header">
          <p className="report-school">Kendriya Vidyalaya · Academic Year 2025–26</p>
          <h2 className="report-title">Student Progress Report</h2>
          <div
            className="grade-circle"
            style={{ borderColor: gradeInfo.color }}
          >
            <span className="grade-letter" style={{ color: gradeInfo.color }}>
              {gradeInfo.grade}
            </span>
            <span className="grade-label">{gradeInfo.label}</span>
          </div>
        </div>

        <div className="report-body">

          {/* Student Info */}
          <div className="info-grid">
            <div className="info-item">
              <span className="info-key">Name</span>
              <span className="info-val">{name}</span>
            </div>
            <div className="info-item">
              <span className="info-key">Roll No.</span>
              <span className="info-val">{rollNo}</span>
            </div>
            <div className="info-item">
              <span className="info-key">Age</span>
              <span className="info-val">{age} Years</span>
            </div>
            <div className="info-item">
              <span className="info-key">Class</span>
              <span className="info-val">{className}</span>
            </div>
          </div>

          {/* Marks Table */}
          <table className="marks-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks Obtained</th>
                <th>Total Marks</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(SUBJECTS).map(([key, subjectName], i) => (
                <tr key={key} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
                  <td>{subjectName}</td>
                  <td className="marks-obtained">{marks[key] || 0}</td>
                  <td className="marks-total">100</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Result Summary */}
          <div className="result-box">
            <div className="result-item">
              <span className="result-key">Total Marks</span>
              <span className="result-val">{totalMarks} / 500</span>
            </div>
            <div className="result-divider" />
            <div className="result-item">
              <span className="result-key">Percentage</span>
              <span className="result-val">{percentage}%</span>
            </div>
            <div className="result-divider" />
            <div className="result-item">
              <span className="result-key">Final Grade</span>
              <span className="result-val" style={{ color: gradeInfo.color }}>
                {gradeInfo.grade}
              </span>
            </div>
          </div>

          <button className="btn-back" onClick={handleReset}>
            ← Edit Form
          </button>
        </div>

        <div className="report-footer">
          COMPUTER GENERATED REPORT · NO SIGNATURE REQUIRED
        </div>
      </div>
    </div>
  )
}

export default App