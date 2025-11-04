import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { meeting, tasks, employees } = await request.json()

    // AI Logic: Reschedule conflicting tasks
    const meetingStart = new Date(meeting.date)
    const meetingEnd = new Date(meetingStart.getTime() + meeting.duration * 60 * 60 * 1000)

    const rescheduledTasks = tasks.map((task: any) => {
      // Check if task conflicts with meeting
      const taskStart = new Date(task.startDate)
      const taskEnd = new Date(task.deadline)

      const isAttendee = meeting.attendees.includes(task.assignedTo)
      const hasConflict = isAttendee &&
        taskStart < meetingEnd &&
        taskEnd > meetingStart

      if (hasConflict && task.priority !== 'urgent') {
        // Reschedule task: push deadline by meeting duration
        const newDeadline = new Date(taskEnd.getTime() + meeting.duration * 60 * 60 * 1000)

        return {
          ...task,
          deadline: newDeadline.toISOString().split('T')[0],
          rescheduled: true
        }
      }

      return task
    })

    // Send notifications to affected employees
    const affectedEmployees = employees.filter((emp: any) =>
      meeting.attendees.includes(emp.id)
    )

    for (const employee of affectedEmployees) {
      await fetch(`${request.url.split('/api')[0]}/api/send-notification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee,
          meeting,
          type: 'urgent_meeting'
        })
      })
    }

    return NextResponse.json({
      success: true,
      rescheduledTasks,
      message: 'Meeting scheduled and tasks rescheduled successfully'
    })
  } catch (error) {
    console.error('Error scheduling urgent meeting:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to schedule meeting' },
      { status: 500 }
    )
  }
}
