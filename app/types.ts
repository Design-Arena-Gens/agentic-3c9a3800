export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  role: string
}

export interface Task {
  id: string
  title: string
  description: string
  assignedTo: string
  startDate: string
  deadline: string
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  estimatedHours: number
}

export interface UrgentMeeting {
  title: string
  date: string
  duration: number
  attendees: string[]
  description: string
}

export interface Notification {
  type: 'whatsapp' | 'sms' | 'email'
  recipient: string
  message: string
}

export interface DailyReportData {
  date: string
  completedTasks: Task[]
  incompleteTasks: Task[]
  employeePerformance: {
    employeeId: string
    completionRate: number
    tasksCompleted: number
    tasksTotal: number
  }[]
}
