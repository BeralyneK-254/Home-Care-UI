
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, X, Check } from 'lucide-react';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Checkbox } from '../components/ui/checkbox';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Schedule, Task } from '../types/schedule';
import { getScheduleById } from '../services/mockData';
import { useToast } from '../hooks/use-toast';

const ClockOut: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    const loadSchedule = async () => {
      if (!id) return;
      
      try {
        const scheduleData = await getScheduleById(id);
        if (scheduleData) {
          setSchedule(scheduleData);
          setTasks(scheduleData.tasks.map(task => ({ ...task })));
        }
      } catch (error) {
        console.error('Failed to load schedule:', error);
        toast({
          title: "Error",
          description: "Failed to load schedule details",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadSchedule();
  }, [id, toast]);

  const handleTaskComplete = (taskId: string, completed: boolean) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed } : task
      )
    );
  };

  const handleTaskReason = (taskId: string, reason: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, reason } : task
      )
    );
  };

  const handleClockOut = () => {
    // Show completion modal
    setShowCompletionModal(true);
  };

  const handleConfirmCompletion = () => {
    setShowCompletionModal(false);
    toast({
      title: "Schedule Completed",
      description: "You have successfully completed this schedule.",
    });
    navigate('/');
  };

  const handleCancelClockIn = () => {
    toast({
      title: "Clock-in Cancelled",
      description: "Your clock-in has been cancelled.",
    });
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-careviah-green"></div>
        </div>
      </div>
    );
  }

  if (!schedule) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Schedule Not Found</h1>
            <Button onClick={() => navigate('/')} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Clock-Out
          </Button>
        </div>

        {/* Duration Display */}
        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <div className="text-4xl font-bold text-careviah-green mb-2">
              {schedule.duration || '01:35:40'}
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-careviah-green text-white">
                  {schedule.caregiverName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{schedule.caregiverName}</p>
                <p className="text-sm text-gray-600">{schedule.serviceName}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Tasks:</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="border-b pb-4 last:border-b-0">
                <h5 className="font-medium text-careviah-green mb-2">{task.name}</h5>
                <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`task-yes-${task.id}`}
                      checked={task.completed}
                      onCheckedChange={(checked) => handleTaskComplete(task.id, checked as boolean)}
                    />
                    <label htmlFor={`task-yes-${task.id}`} className="text-sm text-green-600 flex items-center">
                      <Check className="w-4 h-4 mr-1" />
                      Yes
                    </label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`task-no-${task.id}`}
                      checked={!task.completed}
                      onCheckedChange={(checked) => handleTaskComplete(task.id, !(checked as boolean))}
                    />
                    <label htmlFor={`task-no-${task.id}`} className="text-sm text-red-600 flex items-center">
                      <X className="w-4 h-4 mr-1" />
                      No
                    </label>
                  </div>
                </div>
                
                {!task.completed && (
                  <Textarea
                    placeholder="Add reason..."
                    value={task.reason || ''}
                    onChange={(e) => handleTaskReason(task.id, e.target.value)}
                    className="mt-2"
                  />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Clock-In Location */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Clock-In Location</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start space-x-4">
              <div className="w-32 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                <MapPin className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{schedule.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Notes */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Service Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 leading-relaxed">{schedule.serviceNotes}</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Button
            onClick={handleCancelClockIn}
            variant="outline"
            className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
          >
            Cancel Clock-In
          </Button>
          <Button
            onClick={handleClockOut}
            className="flex-1 bg-careviah-green hover:bg-careviah-green/90 text-white"
          >
            Clock Out
          </Button>
        </div>
      </main>

      {/* Completion Modal */}
      <Dialog open={showCompletionModal} onOpenChange={setShowCompletionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
            </div>
            <DialogTitle className="text-xl">Schedule Completed</DialogTitle>
            <DialogDescription className="space-y-2">
              <div className="flex items-center justify-center space-x-1">
                <span>Mon, 15 January 2025</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>10:30 - 11:30 SGT</span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={handleConfirmCompletion}
              className="w-full bg-careviah-green hover:bg-careviah-green/90"
            >
              Go to Home
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ClockOut;
