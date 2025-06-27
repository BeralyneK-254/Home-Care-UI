
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Calendar, Clock, MapPin, User, Phone, Mail } from 'lucide-react';
import { Schedule, DashboardStats } from '../types/schedule';
import { getSchedules, getStats } from '../services/mockData';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../components/ui/dialog';

const Dashboard: React.FC = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [stats, setStats] = useState<DashboardStats>({ missedScheduled: 0, upcomingToday: 0, completedToday: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [completedSchedule, setCompletedSchedule] = useState<Schedule | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [schedulesData, statsData] = await Promise.all([
          getSchedules(),
          getStats()
        ]);
        setSchedules(schedulesData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const getStatusColor = (status: Schedule['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-gray-100 text-gray-800';
      case 'in-progress':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionButton = (schedule: Schedule) => {
    switch (schedule.status) {
      case 'scheduled':
        return (
          <Button
            onClick={() => navigate(`/schedule/${schedule.id}`)}
            className="bg-careviah-green hover:bg-careviah-green/90 text-white h-9 px-4 text-sm"
          >
            Clock In Now
          </Button>
        );
      case 'in-progress':
        return (
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => navigate(`/schedule/${schedule.id}`)}
              className="h-9 px-3 text-sm"
            >
              View Progress
            </Button>
            <Button
              onClick={() => navigate(`/clock-out/${schedule.id}`)}
              className="bg-careviah-green hover:bg-careviah-green/90 text-white h-9 px-3 text-sm"
            >
              Clock Out Now
            </Button>
          </div>
        );
      case 'completed':
        return (
          <Button
            variant="outline"
            onClick={() => {
              setCompletedSchedule(schedule);
              setShowCompletionModal(true);
            }}
            className="h-9 px-4 text-sm"
          >
            View Report
          </Button>
        );
      case 'cancelled':
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-800">
            Cancelled
          </Badge>
        );
      default:
        return null;
    }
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-red-600">{stats.missedScheduled}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Missed Scheduled</p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-orange-600">{stats.upcomingToday}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Upcoming Today's Schedule</p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{stats.completedToday}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Today's Completed Schedule</p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schedule List */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
              <span>Schedule</span>
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-careviah-cyan rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{schedules.length}</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {schedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b last:border-b-0 hover:bg-gray-50 transition-colors gap-3"
                >
                  <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 flex-1">
                    <Badge className={`${getStatusColor(schedule.status)} text-xs px-2 py-1 flex-shrink-0`}>
                      {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                    </Badge>
                    
                    <Avatar className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0">
                      <AvatarFallback className="bg-careviah-green text-white text-xs sm:text-sm">
                        {schedule.caregiverName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col space-y-2">
                        <div>
                          <p className="font-semibold text-gray-900 text-sm sm:text-base truncate">{schedule.caregiverName}</p>
                          <p className="text-xs sm:text-sm text-gray-600 truncate">{schedule.serviceName}</p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0">
                          <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-600">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            <span className="truncate">{schedule.location}</span>
                          </div>
                          
                          <div className="flex items-center space-x-3 text-xs sm:text-sm">
                            <div className="flex items-center space-x-1 text-careviah-cyan">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{schedule.date}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-careviah-cyan">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{schedule.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-end sm:justify-start">
                    {getActionButton(schedule)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Completion Modal */}
      <Dialog open={showCompletionModal} onOpenChange={setShowCompletionModal}>
        <DialogContent className="sm:max-w-md mx-4">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
            </div>
            <DialogTitle className="text-xl">Schedule Completed</DialogTitle>
            <DialogDescription className="space-y-2">
              <div className="flex items-center justify-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{completedSchedule?.date}</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{completedSchedule?.time}</span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setShowCompletionModal(false)}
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

export default Dashboard;
