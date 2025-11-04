'use client'

import { useState } from 'react'
import { Employee } from '../types'
import { v4 as uuidv4 } from 'uuid'

interface Props {
  employees: Employee[]
  onAddEmployee: (employee: Employee) => void
}

export default function EmployeeManager({ employees, onAddEmployee }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !phone) {
      alert('Please fill in all fields')
      return
    }

    const newEmployee: Employee = {
      id: uuidv4(),
      name,
      email,
      phone,
      role: role || 'Team Member'
    }

    onAddEmployee(newEmployee)
    setName('')
    setEmail('')
    setPhone('')
    setRole('')
    alert('✅ Employee added successfully!')
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Add Team Member</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              placeholder="John Doe"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="john@company.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Phone Number *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={styles.input}
              placeholder="+1234567890"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.input}
              placeholder="Developer, Designer, etc."
            />
          </div>

          <button type="submit" style={styles.submitButton}>
            Add Employee
          </button>
        </form>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Team Members ({employees.length})</h2>
        <div style={styles.employeeList}>
          {employees.length === 0 ? (
            <p style={styles.emptyState}>No employees added yet. Add your first team member above!</p>
          ) : (
            employees.map((employee) => (
              <div key={employee.id} style={styles.employeeCard}>
                <div style={styles.employeeHeader}>
                  <h3 style={styles.employeeName}>{employee.name}</h3>
                  <span style={styles.employeeRole}>{employee.role}</span>
                </div>
                <div style={styles.employeeDetails}>
                  <p>📧 {employee.email}</p>
                  <p>📱 {employee.phone}</p>
                </div>
              </div>
            ))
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
    transition: 'border-color 0.3s',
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
  employeeList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
    maxHeight: '500px',
    overflowY: 'auto' as const,
  },
  employeeCard: {
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '10px',
    border: '1px solid #e0e0e0',
  },
  employeeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  employeeName: {
    fontSize: '1.1rem',
    color: '#333',
  },
  employeeRole: {
    padding: '4px 12px',
    background: '#667eea',
    color: 'white',
    borderRadius: '20px',
    fontSize: '0.85rem',
  },
  employeeDetails: {
    fontSize: '0.9rem',
    color: '#666',
  },
  emptyState: {
    textAlign: 'center' as const,
    color: '#999',
    padding: '40px 20px',
  },
}
