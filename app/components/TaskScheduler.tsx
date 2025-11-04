'use client'

import { useState } from 'react'
import { Employee, Task } from '../types'
import { v4 as uuidv4 } from 'uuid'

interface Props {
  employees: Employee[]
  tasks: Task[]
  onAddTask: (task: Task) => void
}

export default function TaskScheduler({ employees, tasks, onAddTask }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [assignedTo, setAssignedTo] = useState('')
  const [startDate, setStartDate] = useState('')
  const [deadline, setDeadline] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium')
  const [estimatedHours, setEstimatedHours] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !assignedTo || !startDate || !deadline) {
      alert('Please fill in all required fields')
      return
    }

    const newTask: Task = {
      id: uuidv4(),
      title,
      description,
      assignedTo,
      startDate,
      deadline,
      status: 'pending',
      priority,
      estimatedHours
    }

    onAddTask(newTask)

    // Send notifications
    const employee = employees.find(e => e.id === assignedTo)
    if (employee) {
      await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee,
          task: newTask,
          type: 'new_task'
        })
      })
    }

    setTitle('')
    setDescription('')
    setAssignedTo('')
    setStartDate('')
    setDeadline('')
    setPriority('medium')
    setEstimatedHours(0)
    alert('✅ Task scheduled and notifications sent!')
  }

  const handleBulkSchedule = async () => {
    const response = await fetch('/api/ai-schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasks, employees })
    })

    const result = await response.json()
    alert(result.message || '✅ AI has optimized the schedule!')
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Schedule New Task</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Task Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              placeholder="Implement login feature"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{...styles.input, minHeight: '80px'}}
              placeholder="Task details..."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Assign To *</label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              style={styles.input}
            >
              <option value="">Select employee</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} - {emp.role}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Start Date *</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Deadline *</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                style={styles.input}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Estimated Hours</label>
              <input
                type="number"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(Number(e.target.value))}
                style={styles.input}
                min="0"
              />
            </div>
          </div>

          <button type="submit" style={styles.submitButton}>
            Schedule Task
          </button>
        </form>

        <button onClick={handleBulkSchedule} style={styles.aiButton}>
          🤖 Optimize Schedule with AI
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Scheduled Tasks ({tasks.length})</h2>
        <div style={styles.taskList}>
          {tasks.length === 0 ? (
            <p style={styles.emptyState}>No tasks scheduled yet. Create your first task!</p>
          ) : (
            tasks.map((task) => {
              const employee = employees.find(e => e.id === task.assignedTo)
              return (
                <div key={task.id} style={styles.taskCard}>
                  <div style={styles.taskHeader}>
                    <h3 style={styles.taskTitle}>{task.title}</h3>
                    <span style={{
                      ...styles.priorityBadge,
                      background: task.priority === 'urgent' ? '#ff4757' :
                                 task.priority === 'high' ? '#ffa502' :
                                 task.priority === 'medium' ? '#1e90ff' : '#95afc0'
                    }}>
                      {task.priority}
                    </span>
                  </div>
                  <p style={styles.taskDescription}>{task.description}</p>
                  <div style={styles.taskMeta}>
                    <p>👤 {employee?.name || 'Unknown'}</p>
                    <p>📅 {new Date(task.startDate).toLocaleDateString()} - {new Date(task.deadline).toLocaleDateString()}</p>
                    <p>⏱️ {task.estimatedHours}h</p>
                    <p>Status: <strong>{task.status}</strong></p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    color: '#667eea',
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
    flex: 1,
  },
  row: {
    display: 'flex',
    gap: '15px',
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
  submitButton: {
    padding: '12px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '10px',
  },
  aiButton: {
    padding: '12px',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '15px',
    width: '100%',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
    maxHeight: '600px',
    overflowY: 'auto' as const,
  },
  taskCard: {
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '10px',
    border: '1px solid #e0e0e0',
  },
  taskHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  taskTitle: {
    fontSize: '1.1rem',
    color: '#333',
  },
  priorityBadge: {
    padding: '4px 12px',
    color: 'white',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  taskDescription: {
    fontSize: '0.9rem',
    color: '#666',
    marginBottom: '10px',
  },
  taskMeta: {
    fontSize: '0.85rem',
    color: '#888',
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap' as const,
  },
  emptyState: {
    textAlign: 'center' as const,
    color: '#999',
    padding: '40px 20px',
  },
}
