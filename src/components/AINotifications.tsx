import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  BellRing, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  Brain,
  Zap,
  X 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AINotification {
  id: string;
  title: string;
  message: string;
  type: 'reminder' | 'alert' | 'suggestion' | 'achievement';
  priority: 'low' | 'medium' | 'high';
  timestamp: Date;
  read: boolean;
  actionable?: boolean;
}

interface AINotificationsProps {
  userRole: 'admin' | 'staff' | 'student';
}

const AINotifications: React.FC<AINotificationsProps> = ({ userRole }) => {
  const [notifications, setNotifications] = useState<AINotification[]>([]);
  const [showAll, setShowAll] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Generate AI-powered notifications based on user role
    generateNotifications();
    
    // Set up periodic notification generation
    const interval = setInterval(() => {
      generateNotifications();
    }, 30000); // Every 30 seconds

    return () => clearInterval(interval);
  }, [userRole]);

  const generateNotifications = () => {
    const roleBasedNotifications = {
      admin: [
        {
          title: "System Performance Alert",
          message: "Database query performance has decreased by 15%. Consider optimizing queries.",
          type: 'alert' as const,
          priority: 'high' as const,
          actionable: true
        },
        {
          title: "Fee Collection Reminder",
          message: "142 students have pending fee payments due this week. Send automated reminders?",
          type: 'reminder' as const,
          priority: 'medium' as const,
          actionable: true
        },
        {
          title: "AI Suggestion: Staff Scheduling",
          message: "Based on patterns, consider adding 2 more staff members during peak hours (10-12 AM).",
          type: 'suggestion' as const,
          priority: 'low' as const,
          actionable: false
        }
      ],
      staff: [
        {
          title: "Document Processing Reminder",
          message: "15 admission applications require your review before 5 PM today.",
          type: 'reminder' as const,
          priority: 'high' as const,
          actionable: true
        },
        {
          title: "AI Insight: Student Performance",
          message: "Students in Section A show 23% better performance this semester. Great work!",
          type: 'achievement' as const,
          priority: 'low' as const,
          actionable: false
        },
        {
          title: "Upcoming Deadline",
          message: "Grade submission deadline is in 2 days. 3 subjects still pending.",
          type: 'alert' as const,
          priority: 'medium' as const,
          actionable: true
        }
      ],
      student: [
        {
          title: "Fee Payment Due",
          message: "Your semester fee payment is due in 3 days. Pay now to avoid late fees.",
          type: 'reminder' as const,
          priority: 'high' as const,
          actionable: true
        },
        {
          title: "AI Study Suggestion",
          message: "Based on your performance, focus 30% more time on Mathematics this week.",
          type: 'suggestion' as const,
          priority: 'medium' as const,
          actionable: false
        },
        {
          title: "Achievement Unlocked!",
          message: "Congratulations! You've improved your overall grade by 12% this semester.",
          type: 'achievement' as const,
          priority: 'low' as const,
          actionable: false
        }
      ]
    };

    const newNotifications = roleBasedNotifications[userRole].map(notif => ({
      id: Math.random().toString(36).substr(2, 9),
      ...notif,
      timestamp: new Date(),
      read: false
    }));

    setNotifications(prev => [...newNotifications, ...prev.slice(0, 5)]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'reminder': return <Clock className="h-4 w-4" />;
      case 'alert': return <AlertCircle className="h-4 w-4" />;
      case 'suggestion': return <Brain className="h-4 w-4" />;
      case 'achievement': return <CheckCircle className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'reminder': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'alert': return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'suggestion': return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      case 'achievement': return 'bg-green-500/10 text-green-600 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const displayNotifications = showAll ? notifications : notifications.slice(0, 3);

  return (
    <Card className="w-full animate-scale-in">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <div className="relative">
              <BellRing className="h-5 w-5 text-primary" />
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full animate-pulse-glow" />
              )}
            </div>
            <span>AI Notifications</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {unreadCount} new
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            className="text-xs"
          >
            {showAll ? 'Show Less' : 'View All'}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {displayNotifications.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No notifications</p>
          </div>
        ) : (
          displayNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`relative p-3 rounded-lg border transition-all duration-300 hover:shadow-md ${
                notification.read ? 'bg-muted/30' : 'bg-background shadow-sm'
              } ${getTypeColor(notification.type)}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 flex-1">
                  <div className="mt-0.5">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate">
                        {notification.title}
                      </h4>
                      <Badge 
                        variant={getPriorityColor(notification.priority)} 
                        className="text-xs"
                      >
                        {notification.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">
                        {notification.timestamp.toLocaleTimeString()}
                      </span>
                      {notification.actionable && (
                        <Button 
                          size="sm" 
                          className="text-xs h-6"
                          onClick={() => {
                            markAsRead(notification.id);
                            toast({
                              title: "Action Noted",
                              description: "We'll help you handle this task.",
                            });
                          }}
                        >
                          <Zap className="h-3 w-3 mr-1" />
                          Take Action
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-50 hover:opacity-100"
                  onClick={() => dismissNotification(notification.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              
              {!notification.read && (
                <div className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full animate-pulse-glow" />
              )}
            </div>
          ))
        )}
        
        {notifications.length > 3 && !showAll && (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full" 
            onClick={() => setShowAll(true)}
          >
            View {notifications.length - 3} more notifications
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default AINotifications;