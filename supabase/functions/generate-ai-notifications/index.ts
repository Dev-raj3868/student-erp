import "https://deno.land/x/xhr@0.1.0/mod.ts"
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { userRole, currentTime, context } = await req.json()
    
    console.log(`Generating AI notifications for ${userRole} at ${currentTime}`)

    const currentDate = new Date(currentTime)
    const currentHour = currentDate.getHours()
    const dayOfWeek = currentDate.getDay()
    
    // Create context-aware prompts based on user role and current time
    const roleSpecificPrompts = {
      admin: `You are an AI assistant for a school administrator. Based on the current time (${currentHour}:00 on ${dayOfWeek === 0 ? 'Sunday' : dayOfWeek === 1 ? 'Monday' : dayOfWeek === 2 ? 'Tuesday' : dayOfWeek === 3 ? 'Wednesday' : dayOfWeek === 4 ? 'Thursday' : dayOfWeek === 5 ? 'Friday' : 'Saturday'}), generate 2-3 relevant notifications and reminders for school administration tasks.`,
      staff: `You are an AI assistant for school staff. Based on the current time (${currentHour}:00 on ${dayOfWeek === 0 ? 'Sunday' : dayOfWeek === 1 ? 'Monday' : dayOfWeek === 2 ? 'Tuesday' : dayOfWeek === 3 ? 'Wednesday' : dayOfWeek === 4 ? 'Thursday' : dayOfWeek === 5 ? 'Friday' : 'Saturday'}), generate 2-3 relevant notifications for data entry, student management, and daily staff tasks.`,
      student: `You are an AI assistant for students. Based on the current time (${currentHour}:00 on ${dayOfWeek === 0 ? 'Sunday' : dayOfWeek === 1 ? 'Monday' : dayOfWeek === 2 ? 'Tuesday' : dayOfWeek === 3 ? 'Wednesday' : dayOfWeek === 4 ? 'Thursday' : dayOfWeek === 5 ? 'Friday' : 'Saturday'}), generate 2-3 relevant notifications for academic tasks, deadlines, and student activities.`
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `${roleSpecificPrompts[userRole as keyof typeof roleSpecificPrompts]} 

Return a JSON object with a "notifications" array. Each notification should have:
- type: "reminder", "alert", "info", or "success"
- title: Short, descriptive title (max 50 characters)
- message: Detailed message (max 150 characters)
- priority: "low", "medium", or "high"

Make notifications contextually relevant to the time of day and day of week. For example:
- Morning: Preparation reminders, daily planning
- Afternoon: Task progress, deadlines
- Evening: Next day preparation, report reviews
- Weekends: Weekly planning, system maintenance

Ensure notifications are practical, actionable, and vary based on the time context.`
          },
          {
            role: 'user',
            content: `Generate contextual notifications for a ${userRole} user right now.`
          }
        ],
        max_tokens: 800,
        temperature: 0.7
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('OpenAI API error:', errorText)
      throw new Error(`OpenAI API error: ${errorText}`)
    }

    const result = await response.json()
    let notifications = []
    
    try {
      const content = result.choices[0]?.message?.content || '{}'
      const parsed = JSON.parse(content)
      notifications = parsed.notifications || []
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError)
      // Fallback notifications
      notifications = [
        {
          type: 'info',
          title: 'System Active',
          message: 'Your dashboard is ready and monitoring for updates.',
          priority: 'low'
        }
      ]
    }

    console.log(`Generated ${notifications.length} notifications for ${userRole}`)

    return new Response(
      JSON.stringify({ notifications }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in generate-ai-notifications function:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})