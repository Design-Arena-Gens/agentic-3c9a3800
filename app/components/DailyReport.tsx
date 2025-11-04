'use client'

import { useState } from 'react'
import { Task, Employee } from '../types'

interface Props {
  tasks: Task[]
  employees: Employee[]
}

export default function DailyReport({ tasks, employees }: Props) {
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0])

  const getReportData = () => {
    const completedTasks = tasks.filter(t => t.status === 'completed')
    const incompleteTasks = tasks.filter(t => t.status !== 'completed')

    const employeeStats = employees.map(employee => {
      const employeeTasks = tasks.filter(t => t.assignedTo === employee.id)
      const employeeCompleted = employeeTasks.filter(t => t.status === 'completed')

      return {
        employee,
        totalTasks: employeeTasks.length,
        completedTasks: employeeCompleted.length,
        pendingTasks: employeeTasks.filter(t => t.status === 'pending').length,
        inProgressTasks: employeeTasks.filter(t => t.status === 'in-progress').length,
        completionRate: employeeTasks.length > 0
          ? Math.round((employeeCompleted.length / employeeTasks.length) * 100)
          : 0
      }
    })

    return { completedTasks, incompleteTasks, employeeStats }
  }

  const { completedTasks, incompleteTasks, employeeStats } = getReportData()

  const handleSendReport = async () => {
    const response = await fetch('/api/send-daily-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: reportDate,
        completedTasks,
        incompleteTasks,
        employeeStats,
        employees
      })
    })

    const result = await response.json()
    alert(result.message || '✅ Daily report sent to all team members!')
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📈 Daily Work Report</h2>
        <div style={styles.dateSelector}>
          <label style={styles.label}>Report Date:</label>
          <input
            type="date"
            value={reportDate}
            onChange={(e) => setReportDate(e.target.value)}
            style={styles.dateInput}
          />
          <button onClick={handleSendReport} style={styles.sendButton}>
            📤 Send Report to Team
          </button>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>✅</div>
          <div style={styles.statValue}>{completedTasks.length}</div>
          <div style={styles.statLabel}>Tasks Completed</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>⏳</div>
          <div style={styles.statValue}>{incompleteTasks.length}</div>
          <div style={styles.statLabel}>Tasks Remaining</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>👥</div>
          <div style={styles.statValue}>{employees.length}</div>
          <div style={styles.statLabel}>Team Members</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>📊</div>
          <div style={styles.statValue}>
            {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
          </div>
          <div style={styles.statLabel}>Overall Progress</div>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Team Performance</h3>
        <div style={styles.employeeGrid}>
          {employeeStats.map(stat => (
            <div key={stat.employee.id} style={styles.employeeCard}>
              <div style={styles.employeeHeader}>
                <div>
                  <h4 style={styles.employeeName}>{stat.employee.name}</h4>
                  <p style={styles.employeeRole}>{stat.employee.role}</p>
                </div>
                <div style={styles.completionRate}>
                  <div style={styles.completionValue}>{stat.completionRate}%</div>
                  <div style={styles.completionLabel}>Completion</div>
                </div>
              </div>
              <div style={styles.employeeStats}>
                <div style={styles.miniStat}>
                  <span>Total: {stat.totalTasks}</span>
                </div>
                <div style={styles.miniStat}>
                  <span style={{color: '#48c774'}}>✓ {stat.completedTasks}</span>
                </div>
                <div style={styles.miniStat}>
                  <span style={{color: '#3273dc'}}>⚡ {stat.inProgressTasks}</span>
                </div>
                <div style={styles.miniStat}>
                  <span style={{color: '#ffdd57', filter: 'brightness(0.8)'}}>⏳ {stat.pendingTasks}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.tasksSection}>
        <div style={styles.taskColumn}>
          <h3 style={styles.sectionTitle}>✅ Completed Today ({completedTasks.length})</h3>
          <div style={styles.taskList}>
            {completedTasks.map(task => {
              const employee = employees.find(e => e.id === task.assignedTo)
              return (
                <div key={task.id} style={styles.taskItem}>
                  <div style={styles.taskItemHeader}>
                    <strong>{task.title}</strong>
                    <span style={styles.taskEmployee}>👤 {employee?.name}</span>
                  </div>
                  <p style={styles.taskItemDesc}>{task.description}</p>
                </div>
              )
            })}
            {completedTasks.length === 0 && (
              <p style={styles.emptyState}>No tasks completed yet</p>
            )}
          </div>
        </div>

        <div style={styles.taskColumn}>
          <h3 style={styles.sectionTitle}>⏳ Not Done ({incompleteTasks.length})</h3>
          <div style={styles.taskList}>
            {incompleteTasks.map(task => {
              const employee = employees.find(e => e.id === task.assignedTo)
              return (
                <div key={task.id} style={styles.taskItem}>
                  <div style={styles.taskItemHeader}>
                    <strong>{task.title}</strong>
                    <span style={styles.taskEmployee}>👤 {employee?.name}</span>
                  </div>
                  <p style={styles.taskItemDesc}>{task.description}</p>
                  <span style={{
                    ...styles.statusBadge,
                    background: task.status === 'in-progress' ? '#3273dc' : '#ffdd57',
                    color: task.status === 'in-progress' ? 'white' : '#333'
                  }}>
                    {task.status}
                  </span>
                </div>
              )
            })}
            {incompleteTasks.length === 0 && (
              <p style={styles.emptyState}>All tasks completed! 🎉</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  header: {
    marginBottom: '30px',
  },
  title: {
    fontSize: '2rem',
    color: '#667eea',
    marginBottom: '15px',
  },
  dateSelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  dateInput: {
    padding: '10px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '1rem',
  },
  sendButton: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    padding: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '12px',
    color: 'white',
    textAlign: 'center' as const,
  },
  statIcon: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  statValue: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  statLabel: {
    fontSize: '0.9rem',
    opacity: 0.9,
  },
  section: {
    marginBottom: '30px',
  },
  sectionTitle: {
    fontSize: '1.3rem',
    color: '#333',
    marginBottom: '15px',
  },
  employeeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '15px',
  },
  employeeCard: {
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '10px',
    border: '2px solid #e0e0e0',
  },
  employeeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '15px',
  },
  employeeName: {
    fontSize: '1.1rem',
    color: '#333',
    marginBottom: '3px',
  },
  employeeRole: {
    fontSize: '0.85rem',
    color: '#888',
  },
  completionRate: {
    textAlign: 'center' as const,
  },
  completionValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  completionLabel: {
    fontSize: '0.7rem',
    color: '#888',
  },
  employeeStats: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'space-between',
  },
  miniStat: {
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  tasksSection: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  taskColumn: {
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: '10px',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
    maxHeight: '400px',
    overflowY: 'auto' as const,
  },
  taskItem: {
    padding: '12px',
    background: 'white',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
  taskItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '5px',
    fontSize: '0.95rem',
  },
  taskItemDesc: {
    fontSize: '0.85rem',
    color: '#666',
    marginBottom: '8px',
  },
  taskEmployee: {
    fontSize: '0.85rem',
    color: '#888',
  },
  statusBadge: {
    padding: '3px 10px',
    borderRadius: '15px',
    fontSize: '0.75rem',
    fontWeight: '600',
    display: 'inline-block',
  },
  emptyState: {
    textAlign: 'center' as const,
    color: '#999',
    padding: '20px',
  },
}
