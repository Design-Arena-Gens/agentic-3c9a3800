'use client'

import { useState, useEffect } from 'react'
import { Employee, Task, UrgentMeeting } from './types'
import EmployeeManager from './components/EmployeeManager'
import TaskScheduler from './components/TaskScheduler'
import UrgentMeetingHandler from './components/UrgentMeetingHandler'
import TaskBoard from './components/TaskBoard'
import DailyReport from './components/DailyReport'

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [activeTab, setActiveTab] = useState<'employees' | 'schedule' | 'urgent' | 'board' | 'report'>('employees')

  useEffect(() => {
    const savedEmployees = localStorage.getItem('employees')
    const savedTasks = localStorage.getItem('tasks')

    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees))
    }
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addEmployee = (employee: Employee) => {
    setEmployees([...employees, employee])
  }

  const addTask = (task: Task) => {
    setTasks([...tasks, task])
  }

  const handleUrgentMeeting = async (meeting: UrgentMeeting) => {
    const response = await fetch('/api/schedule-urgent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ meeting, tasks, employees })
    })

    const result = await response.json()
    if (result.success) {
      setTasks(result.rescheduledTasks)
      alert('✅ Meeting scheduled and tasks rescheduled successfully!')
    }
  }

  const updateTaskStatus = async (taskId: string, status: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, status: status as 'pending' | 'in-progress' | 'completed' } : task
    )
    setTasks(updatedTasks)
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🤖 AI Team Task Scheduler</h1>
        <p style={styles.subtitle}>Intelligent scheduling with auto-rescheduling and notifications</p>
      </header>

      <nav style={styles.nav}>
        <button
          style={activeTab === 'employees' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          onClick={() => setActiveTab('employees')}
        >
          👥 Employees
        </button>
        <button
          style={activeTab === 'schedule' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          onClick={() => setActiveTab('schedule')}
        >
          📅 Schedule Tasks
        </button>
        <button
          style={activeTab === 'urgent' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          onClick={() => setActiveTab('urgent')}
        >
          ⚡ Urgent Meeting
        </button>
        <button
          style={activeTab === 'board' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          onClick={() => setActiveTab('board')}
        >
          📊 Task Board
        </button>
        <button
          style={activeTab === 'report' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          onClick={() => setActiveTab('report')}
        >
          📈 Daily Report
        </button>
      </nav>

      <main style={styles.main}>
        {activeTab === 'employees' && (
          <EmployeeManager employees={employees} onAddEmployee={addEmployee} />
        )}
        {activeTab === 'schedule' && (
          <TaskScheduler
            employees={employees}
            tasks={tasks}
            onAddTask={addTask}
          />
        )}
        {activeTab === 'urgent' && (
          <UrgentMeetingHandler
            employees={employees}
            onScheduleMeeting={handleUrgentMeeting}
          />
        )}
        {activeTab === 'board' && (
          <TaskBoard
            tasks={tasks}
            employees={employees}
            onUpdateStatus={updateTaskStatus}
          />
        )}
        {activeTab === 'report' && (
          <DailyReport
            tasks={tasks}
            employees={employees}
          />
        )}
      </main>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '20px',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '30px',
    color: 'white',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.9,
  },
  nav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap' as const,
  },
  navButton: {
    padding: '12px 24px',
    background: 'rgba(255,255,255,0.2)',
    border: '2px solid rgba(255,255,255,0.3)',
    borderRadius: '10px',
    color: 'white',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s',
  },
  navButtonActive: {
    background: 'white',
    color: '#667eea',
    borderColor: 'white',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
}
