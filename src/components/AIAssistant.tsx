import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Lightbulb, TrendingUp, AlertCircle, CheckCircle, Clock, Users, BookOpen } from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'suggestion' | 'alert' | 'insight' | 'trend';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

interface AIAssistantProps {
  role: 'admin' | 'staff' | 'student';
}

export function AIAssistant({ role }: AIAssistantProps) {
  const [insights] = useState<AIInsight[]>(() => {
    const baseInsights: Record<string, AIInsight[]> = {
      admin: [
        {
          id: '1',
          type: 'alert',
          title: 'High Fee Defaults Detected',
          description: '15% increase in fee defaults this month. Consider implementing payment plans.',
          priority: 'high',
          category: 'Finance'
        },
        {
          id: '2',
          type: 'trend',
          title: 'Enrollment Trending Up',
          description: 'Student enrollment is 23% higher than last year. Plan for infrastructure expansion.',
          priority: 'medium',
          category: 'Admissions'
        },
        {
          id: '3',
          type: 'suggestion',
          title: 'Optimize Staff Allocation',
          description: 'Based on workload analysis, consider redistributing tasks between departments.',
          priority: 'low',
          category: 'HR'
        }
      ],
      staff: [
        {
          id: '1',
          type: 'suggestion',
          title: 'Batch Process Fee Updates',
          description: 'Process pending fee updates in batches during low-traffic hours for better efficiency.',
          priority: 'medium',
          category: 'Operations'
        },
        {
          id: '2',
          type: 'insight',
          title: 'Peak Activity Times',
          description: 'Most student queries occur between 2-4 PM. Schedule accordingly.',
          priority: 'low',
          category: 'Support'
        }
      ],
      student: [
        {
          id: '1',
          type: 'alert',
          title: 'Fee Payment Due Soon',
          description: 'Your next fee payment is due in 7 days. Pay early to avoid late fees.',
          priority: 'high',
          category: 'Finance'
        },
        {
          id: '2',
          type: 'suggestion',
          title: 'Study Schedule Optimization',
          description: 'Based on your exam schedule, focus on Mathematics and Science this week.',
          priority: 'medium',
          category: 'Academics'
        },
        {
          id: '3',
          type: 'insight',
          title: 'Library Usage Pattern',
          description: 'You study most effectively in the evening. Reserve evening slots for important subjects.',
          priority: 'low',
          category: 'Productivity'
        }
      ]
    };

    return baseInsights[role] || [];
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle className="h-4 w-4" />;
      case 'suggestion': return <Lightbulb className="h-4 w-4" />;
      case 'trend': return <TrendingUp className="h-4 w-4" />;
      case 'insight': return <Brain className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Brain className="h-5 w-5 text-primary" />
          AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="mt-0.5 text-muted-foreground">
              {getIcon(insight.type)}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium">{insight.title}</h4>
                <Badge variant={getPriorityColor(insight.priority)} className="text-xs">
                  {insight.priority}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{insight.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="outline" className="text-xs">
                  {insight.category}
                </Badge>
                <Clock className="h-3 w-3" />
                <span>2 min ago</span>
              </div>
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full mt-3" size="sm">
          <Brain className="h-4 w-4 mr-2" />
          View All Insights
        </Button>
      </CardContent>
    </Card>
  );
}