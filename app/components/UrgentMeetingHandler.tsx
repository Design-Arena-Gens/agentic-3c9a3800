'use client'

import { useState } from 'react'
import { Employee, UrgentMeeting } from '../types'

interface Props {
  employees: Employee[]
  onScheduleMeeting: (meeting: UrgentMeeting) => void
}

export default function UrgentMeetingHandler({ employees, onScheduleMeeting }: Props) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [duration, setDuration] = useState(1)
  const [selectedAttendees, setSelectedAttendees] = useState<string[]>([])
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !date || selectedAttendees.length === 0) {
      alert('Please fill in all required fields')
      return
    }

    const meeting: UrgentMeeting = {
      title,
      date,
      duration,
      attendees: selectedAttendees,
      description
    }

    onScheduleMeeting(meeting)
    setTitle('')
    setDate('')
    setDuration(1)
    setSelectedAttendees([])
    setDescription('')
  }

  const toggleAttendee = (employeeId: string) => {
    if (selectedAttendees.includes(employeeId)) {
      setSelectedAttendees(selectedAttendees.filter(id => id !== employeeId))
    } else {
      setSelectedAttendees([...selectedAttendees, employeeId])
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.urgentHeader}>
          <h2 style={styles.cardTitle}>⚡ Schedule Urgent Meeting</h2>
          <p style={styles.subtitle}>AI will automatically reschedule conflicting tasks</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Meeting Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              placeholder="Emergency client meeting"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Date & Time *</label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Duration (hours) *</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              style={styles.input}
              min="0.5"
              step="0.5"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{...styles.input, minHeight: '80px'}}
              placeholder="Meeting agenda and details..."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Select Attendees *</label>
            <div style={styles.attendeeGrid}>
              {employees.map(employee => (
                <div
                  key={employee.id}
                  style={{
                    ...styles.attendeeCard,
                    ...(selectedAttendees.includes(employee.id) ? styles.attendeeCardSelected : {})
                  }}
                  onClick={() => toggleAttendee(employee.id)}
                >
                  <div style={styles.checkbox}>
                    {selectedAttendees.includes(employee.id) && '✓'}
                  </div>
                  <div>
                    <div style={styles.attendeeName}>{employee.name}</div>
                    <div style={styles.attendeeRole}>{employee.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" style={styles.submitButton}>
            🚀 Schedule & Auto-Reschedule Tasks
          </button>
        </form>
      </div>

      <div style={styles.infoCard}>
        <h3 style={styles.infoTitle}>How it works:</h3>
        <ul style={styles.infoList}>
          <li>✅ AI analyzes all existing tasks for selected attendees</li>
          <li>✅ Identifies conflicts with the urgent meeting time</li>
          <li>✅ Automatically reschedules conflicting tasks</li>
          <li>✅ Adjusts deadlines while respecting dependencies</li>
          <li>✅ Sends notifications to all affected employees</li>
          <li>✅ Creates meeting invites via email/SMS/WhatsApp</li>
        </ul>

        <div style={styles.warningBox}>
          <strong>⚠️ Note:</strong> Non-urgent tasks will be rescheduled first. High-priority tasks may need manual review if conflicts cannot be automatically resolved.
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  urgentHeader: {
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '1.8rem',
    marginBottom: '5px',
    color: '#ff4757',
  },
  subtitle: {
    color: '#666',
    fontSize: '0.9rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '5px',
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  input: {
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '1rem',
  },
  attendeeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '10px',
    marginTop: '10px',
  },
  attendeeCard: {
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  attendeeCardSelected: {
    borderColor: '#667eea',
    background: '#f0f3ff',
  },
  checkbox: {
    width: '24px',
    height: '24px',
    border: '2px solid #667eea',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#667eea',
    fontWeight: 'bold',
  },
  attendeeName: {
    fontWeight: '600',
    color: '#333',
    fontSize: '0.9rem',
  },
  attendeeRole: {
    fontSize: '0.8rem',
    color: '#888',
  },
  submitButton: {
    padding: '15px',
    background: 'linear-gradient(135deg, #ff4757 0%, #ff6348 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    marginTop: '10px',
  },
  infoCard: {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  infoTitle: {
    fontSize: '1.3rem',
    marginBottom: '15px',
    color: '#667eea',
  },
  infoList: {
    listStyle: 'none',
    padding: 0,
    lineHeight: '2',
  },
  warningBox: {
    marginTop: '20px',
    padding: '15px',
    background: '#fff3cd',
    border: '1px solid #ffc107',
    borderRadius: '8px',
    fontSize: '0.9rem',
  },
}
