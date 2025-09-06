import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, BellRing, Clock, AlertTriangle, Info, CheckCircle, X, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface AINotification {
  id: string;
  type: 'reminder' | 'alert' | 'info' | 'success';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  scheduledTime?: Date;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

interface AINotificationsProps {
  userRole: 'admin' | 'staff' | 'student';
  className?: string;
}

export const AINotifications: React.FC<AINotificationsProps> = ({ userRole, className = "" }) => {
  const [notifications, setNotifications] = useState<AINotification[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    generateAINotifications();
    const interval = setInterval(generateAINotifications, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [userRole]);

  const generateAINotifications = async () => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-ai-notifications', {
        body: { 
          userRole,
          currentTime: new Date().toISOString(),
          context: 'dashboard'
        }
      });

      if (error) throw error;

      const newNotifications = data.notifications?.map((notif: any) => ({
        ...notif,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        isRead: false
      })) || [];

      setNotifications(prev => {
        const existingIds = new Set(prev.map(n => n.title + n.message));
        const uniqueNew = newNotifications.filter((n: AINotification) => 
          !existingIds.has(n.title + n.message)
        );
        return [...prev, ...uniqueNew].slice(-20); // Keep last 20 notifications
      });

      // Show high priority notifications as toasts
      newNotifications
        .filter((n: AINotification) => n.priority === 'high')
        .forEach((n: AINotification) => {
          toast({
            title: n.title,
            description: n.message,
            variant: n.type === 'alert' ? 'destructive' : 'default'
          });
        });

    } catch (error) {
      console.error('Error generating AI notifications:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type: AINotification['type']) => {
    switch (type) {
      case 'reminder': return <Clock className="h-4 w-4" />;
      case 'alert': return <AlertTriangle className="h-4 w-4" />;
      case 'success': return <CheckCircle className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: AINotification['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-500/10 text-yellow-700 border-yellow-200';
      default: return 'bg-blue-500/10 text-blue-700 border-blue-200';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const displayNotifications = showAll ? notifications : notifications.slice(0, 5);

  return (
    <Card className={`animate-fade-in ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              {unreadCount > 0 ? (
                <BellRing className="h-5 w-5 text-primary animate-pulse" />
              ) : (
                <Bell className="h-5 w-5 text-muted-foreground" />
              )}
              {unreadCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg">AI Notifications</CardTitle>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={generateAINotifications}
              disabled={isGenerating}
              className="h-8 w-8 p-0"
            >
              <Settings className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
        <CardDescription>
          AI-powered smart notifications and reminders tailored for {userRole}s
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Bell className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No notifications yet</p>
            <p className="text-sm">AI will generate relevant reminders and alerts</p>
          </div>
        ) : (
          <>
            {displayNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-3 p-3 rounded-lg border transition-all hover:shadow-sm ${
                  notification.isRead ? 'opacity-60' : 'bg-card'
                } ${getPriorityColor(notification.priority)}`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-sm leading-tight">
                        {notification.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {notification.message}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => dismissNotification(notification.id)}
                      className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground flex-shrink-0"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={notification.priority === 'high' ? 'destructive' : 'secondary'} className="text-xs">
                      {notification.priority} priority
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {notification.createdAt.toLocaleTimeString()}
                    </span>
                    {!notification.isRead && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                        className="h-5 text-xs px-2 text-primary hover:text-primary-foreground hover:bg-primary"
                      >
                        Mark read
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {notifications.length > 5 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAll(!showAll)}
                className="w-full mt-2"
              >
                {showAll ? 'Show Less' : `Show All (${notifications.length})`}
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};