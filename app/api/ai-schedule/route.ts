import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { tasks, employees } = await request.json()

    // AI Logic for optimizing schedule:
    // 1. Balance workload across employees
    // 2. Respect priorities and deadlines
    // 3. Avoid conflicts
    // 4. Optimize for efficiency

    const employeeWorkload = employees.map((emp: any) => {
      const empTasks = tasks.filter((t: any) => t.assignedTo === emp.id)
      const totalHours = empTasks.reduce((sum: number, t: any) => sum + (t.estimatedHours || 0), 0)

      return {
        employeeId: emp.id,
        name: emp.name,
        totalHours,
        taskCount: empTasks.length
      }
    })

    // Sort by workload (least to most)
    employeeWorkload.sort((a: any, b: any) => a.totalHours - b.totalHours)

    // In a real implementation, this would use OpenAI or similar AI to:
    // - Analyze task dependencies
    // - Predict task duration based on historical data
    // - Suggest optimal task distribution
    // - Identify potential bottlenecks
    // - Recommend deadline adjustments

    const recommendations = []

    // Check for overloaded employees
    const avgWorkload = employeeWorkload.reduce((sum: number, e: any) => sum + e.totalHours, 0) / employeeWorkload.length
    for (const emp of employeeWorkload) {
      if (emp.totalHours > avgWorkload * 1.5) {
        recommendations.push({
          type: 'warning',
          message: `${emp.name} has ${emp.totalHours}h of work (${emp.taskCount} tasks), which is above average. Consider redistributing tasks.`
        })
      }
    }

    // Check for idle employees
    for (const emp of employeeWorkload) {
      if (emp.totalHours < avgWorkload * 0.5 && avgWorkload > 0) {
        recommendations.push({
          type: 'info',
          message: `${emp.name} has capacity for more tasks (${emp.totalHours}h assigned).`
        })
      }
    }

    // Check for deadline conflicts
    const urgentTasks = tasks.filter((t: any) => t.priority === 'urgent')
    if (urgentTasks.length > 0) {
      recommendations.push({
        type: 'urgent',
        message: `${urgentTasks.length} urgent task(s) require immediate attention.`
      })
    }

    console.log('=== AI SCHEDULE OPTIMIZATION ===')
    console.log('Employee Workload:', employeeWorkload)
    console.log('Recommendations:', recommendations)
    console.log('================================')

    return NextResponse.json({
      success: true,
      workload: employeeWorkload,
      recommendations,
      message: `Schedule analyzed. ${recommendations.length} recommendations generated.`
    })
  } catch (error) {
    console.error('Error optimizing schedule:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to optimize schedule' },
      { status: 500 }
    )
  }
}

/*
// In production, integrate with OpenAI for advanced AI scheduling:

import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function aiScheduleOptimization(tasks: any[], employees: any[]) {
  const prompt = `
    You are an AI scheduling assistant. Analyze the following tasks and employees:

    Employees: ${JSON.stringify(employees)}
    Tasks: ${JSON.stringify(tasks)}

    Provide recommendations for:
    1. Optimal task distribution
    2. Deadline adjustments
    3. Priority conflicts
    4. Workload balancing
    5. Efficiency improvements

    Return as JSON with recommendations array.
  `

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  })

  return JSON.parse(response.choices[0].message.content || '{}')
}
*/
