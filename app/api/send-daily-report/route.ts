import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { date, completedTasks, incompleteTasks, employeeStats, employees } = await request.json()

    // Send report to each employee
    for (const employee of employees) {
      const empStats = employeeStats.find((s: any) => s.employee.id === employee.id)

      const message = `
        📊 Daily Work Report - ${new Date(date).toLocaleDateString()}

        Your Performance:
        - Total Tasks: ${empStats?.totalTasks || 0}
        - Completed: ${empStats?.completedTasks || 0}
        - In Progress: ${empStats?.inProgressTasks || 0}
        - Pending: ${empStats?.pendingTasks || 0}
        - Completion Rate: ${empStats?.completionRate || 0}%

        Team Overview:
        - Total Completed: ${completedTasks.length}
        - Total Remaining: ${incompleteTasks.length}

        Keep up the excellent work!
      `

      await fetch(`${request.url.split('/api')[0]}/api/send-notification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee,
          task: {
            completed: empStats?.completedTasks || 0,
            pending: (empStats?.pendingTasks || 0) + (empStats?.inProgressTasks || 0)
          },
          type: 'daily_report'
        })
      })
    }

    return NextResponse.json({
      success: true,
      message: `Daily report sent to ${employees.length} team members via Email, SMS, and WhatsApp`
    })
  } catch (error) {
    console.error('Error sending daily report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send daily report' },
      { status: 500 }
    )
  }
}
