'use client'

import { Task, Employee } from '../types'

interface Props {
  tasks: Task[]
  employees: Employee[]
  onUpdateStatus: (taskId: string, status: string) => void
}

export default function TaskBoard({ tasks, employees, onUpdateStatus }: Props) {
  const pendingTasks = tasks.filter(t => t.status === 'pending')
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress')
  const completedTasks = tasks.filter(t => t.status === 'completed')

  const getEmployee = (employeeId: string) => {
    return employees.find(e => e.id === employeeId)
  }

  const TaskCard = ({ task }: { task: Task }) => {
    const employee = getEmployee(task.assignedTo)

    return (
      <div style={styles.taskCard}>
        <h4 style={styles.taskTitle}>{task.title}</h4>
        <p style={styles.taskDescription}>{task.description}</p>
        <div style={styles.taskMeta}>
          <span style={styles.assignee}>👤 {employee?.name}</span>
          <span style={{
            ...styles.priorityBadge,
            background: task.priority === 'urgent' ? '#ff4757' :
                       task.priority === 'high' ? '#ffa502' :
                       task.priority === 'medium' ? '#1e90ff' : '#95afc0'
          }}>
            {task.priority}
          </span>
        </div>
        <div style={styles.deadline}>
          📅 Due: {new Date(task.deadline).toLocaleDateString()}
        </div>
        <select
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value)}
          style={styles.statusSelect}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.column}>
        <div style={styles.columnHeader}>
          <h3 style={styles.columnTitle}>📋 Pending</h3>
          <span style={styles.badge}>{pendingTasks.length}</span>
        </div>
        <div style={styles.taskList}>
          {pendingTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
          {pendingTasks.length === 0 && (
            <p style={styles.emptyState}>No pending tasks</p>
          )}
        </div>
      </div>

      <div style={styles.column}>
        <div style={styles.columnHeader}>
          <h3 style={styles.columnTitle}>⚡ In Progress</h3>
          <span style={styles.badge}>{inProgressTasks.length}</span>
        </div>
        <div style={styles.taskList}>
          {inProgressTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
          {inProgressTasks.length === 0 && (
            <p style={styles.emptyState}>No tasks in progress</p>
          )}
        </div>
      </div>

      <div style={styles.column}>
        <div style={styles.columnHeader}>
          <h3 style={styles.columnTitle}>✅ Completed</h3>
          <span style={styles.badge}>{completedTasks.length}</span>
        </div>
        <div style={styles.taskList}>
          {completedTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
          {completedTasks.length === 0 && (
            <p style={styles.emptyState}>No completed tasks</p>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
  },
  column: {
    background: 'white',
    borderRadius: '15px',
    padding: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  columnHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '15px',
    paddingBottom: '15px',
    borderBottom: '2px solid #e0e0e0',
  },
  columnTitle: {
    fontSize: '1.2rem',
    color: '#333',
  },
  badge: {
    padding: '4px 12px',
    background: '#667eea',
    color: 'white',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
    maxHeight: '70vh',
    overflowY: 'auto' as const,
  },
  taskCard: {
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '10px',
    border: '2px solid #e0e0e0',
    transition: 'transform 0.2s',
  },
  taskTitle: {
    fontSize: '1rem',
    marginBottom: '8px',
    color: '#333',
  },
  taskDescription: {
    fontSize: '0.85rem',
    color: '#666',
    marginBottom: '10px',
  },
  taskMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  assignee: {
    fontSize: '0.85rem',
    color: '#555',
  },
  priorityBadge: {
    padding: '3px 10px',
    color: 'white',
    borderRadius: '15px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  deadline: {
    fontSize: '0.8rem',
    color: '#888',
    marginBottom: '10px',
  },
  statusSelect: {
    width: '100%',
    padding: '8px',
    border: '2px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '0.85rem',
    cursor: 'pointer',
  },
  emptyState: {
    textAlign: 'center' as const,
    color: '#999',
    padding: '20px',
    fontSize: '0.9rem',
  },
}
