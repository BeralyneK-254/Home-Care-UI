import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import MobileBottomNav from '../components/MobileBottomNav';
import {Button} from '../components/ui-setup/button';
import {Card, CardContent, CardHeader, CardTitle} from '../components/ui-setup/card';
import {Avatar, AvatarFallback} from '../components/ui-setup/avatar';
import {Badge} from '../components/ui-setup/badge';
import {Calendar, Clock, MapPin, User, Phone, Mail, MoreHorizontal} from 'lucide-react';
import {Schedule, DashboardStats} from '../types/schedule';
import {getSchedules, getStats} from '../services/mockData';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '../components/ui-setup/dialog';
import {useAuth} from '../contexts/AuthContext';
import {useDateTime} from '../hooks/useDateTime';
import {useIsMobile} from '../hooks/use-mobile';
import TimeDisplayModal from "@/components/clockout/TimeDisplayModal.tsx";
import ActiveTimeDisplay from "@/components/clockout/ActiveTimeDisplay.tsx";


const useElapsedTime = (startTimeString: string | null) => {
    const [elapsedTime, setElapsedTime] = useState('00:00:00');

    useEffect(() => {
        if (!startTimeString) return;

        const updateElapsedTime = () => {
            try {
                const startTime = new Date(startTimeString);
                if (isNaN(startTime.getTime())) {
                    setElapsedTime('00:00:00');
                    return;
                }

                const now = new Date();
                const elapsedMs = now.getTime() - startTime.getTime();

                // Handle negative time (if clock is off)
                const absoluteMs = Math.max(0, elapsedMs);

                const seconds = Math.floor((absoluteMs / 1000) % 60);
                const minutes = Math.floor((absoluteMs / (1000 * 60)) % 60);
                const hours = Math.floor(absoluteMs / (1000 * 60 * 60));

                setElapsedTime(
                    `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
                );
            } catch (error) {
                console.error('Error calculating elapsed time:', error);
                setElapsedTime('00:00:00');
            }
        };

        // Update immediately
        updateElapsedTime();

        // Then update every second
        const interval = setInterval(updateElapsedTime, 1000);

        return () => clearInterval(interval);
    }, [startTimeString]);

    return elapsedTime;
};

const Dashboard: React.FC = () => {
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [stats, setStats] = useState<DashboardStats>({missedScheduled: 0, upcomingToday: 0, completedToday: 0});
    const [isLoading, setIsLoading] = useState(true);
    const [showCompletionModal, setShowCompletionModal] = useState(false);
    const [completedSchedule, setCompletedSchedule] = useState<Schedule | null>(null);
    const [activeSchedule, setActiveSchedule] = useState<Schedule | null>(null);
    const navigate = useNavigate();
    const {user} = useAuth();
    const {formatDateTime} = useDateTime();
    const isMobile = useIsMobile();

    useEffect(() => {
        const loadData = async () => {
            try {
                const [schedulesData, statsData] = await Promise.all([
                    getSchedules(),
                    getStats()
                ]);
                setSchedules(schedulesData);
                setStats(statsData);
                // Find active schedule for the timer display
                const inProgressSchedule = schedulesData.find(s => s.status === 'in_progress');
                setActiveSchedule(inProgressSchedule || null);
            } catch (error) {
                console.error('Failed to load dashboard data:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);


    const elapsedTime = useElapsedTime(activeSchedule?.start_time || null);

    const getStatusColor = (status: Schedule['status']) => {
        switch (status) {
            case 'scheduled':
                return 'bg-gray-100 text-gray-800';
            case 'in_progress':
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
                        className="bg-careviah-green hover:bg-careviah-green/90 text-white h-10 px-6 text-sm font-medium rounded-full w-full"
                    >
                        Clock-In Now
                    </Button>
                );
            case 'in_progress':
                return (
                    <div className={`flex ${isMobile ? 'flex-row gap-2' : 'flex-col gap-2'} w-full`}>
                        <Button
                            variant="outline"
                            onClick={() => navigate(`/schedule/${schedule.id}`)}
                            className="h-10 px-4 text-sm font-medium rounded-full flex-1"
                        >
                            View Progress
                        </Button>
                        <Button
                            onClick={() => navigate(`/clock-out/${schedule.id}`)}
                            className="bg-careviah-green hover:bg-careviah-green/90 text-white h-10 px-4 text-sm font-medium rounded-full flex-1"
                        >
                            Clock-Out Now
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
                        className="h-10 px-6 text-sm font-medium rounded-full w-full"
                    >
                        View Report
                    </Button>
                );
            case 'cancelled':
                return (
                    <Badge variant="secondary" className="bg-red-100 text-red-800 px-3 py-1">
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
                <Header/>
                <div className="flex items-center justify-center h-96">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-careviah-green"></div>
                </div>
                <MobileBottomNav/>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header/>

            <main className={`max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 ${isMobile ? 'pb-20' : ''}`}>
                {/* Welcome Message with Date/Time */}
                <div className="mb-4 sm:mb-6">
                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                        Welcome {user?.name || 'Admin A'}!
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">{formatDateTime()}</p>
                </div>

                {/* Active Schedule Timer - Mobile Priority */}
                {activeSchedule && (
                    <Card className="mb-4 sm:mb-6 bg-careviah-green text-white">
                        <CardContent className="p-4 sm:p-6">
                            <div className="text-center">
                                <div className="text-2xl sm:text-3xl font-bold mb-2"> {
                                    elapsedTime
                                }</div>
                                <div className="flex items-center  space-x-3 mb-4">
                                    <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                                        <AvatarFallback className="bg-white text-careviah-green text-sm">
                                            {/*{activeSchedule.caregiverName}*/}
                                            {activeSchedule.client_name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="text-left">
                                        <p className="font-medium text-sm sm:text-base">{activeSchedule.caregiverName}</p>
                                        <p className="text-xs sm:text-sm opacity-90">{activeSchedule.location}</p>
                                    </div>
                                </div>
                                <div className="text-xs sm:text-sm opacity-90 mb-4">
                                    {isMobile ? <ActiveTimeDisplay
                                        shift_time={activeSchedule.shift_time}/> : '10:30 - 12:30 SGT'}
                                </div>
                                <Button
                                    onClick={() => navigate(`/clock-out/${activeSchedule.id}`)}
                                    variant="outline"
                                    className="bg-white text-careviah-green border-white hover:bg-gray-100 h-10 px-6 rounded-full w-full sm:w-auto"
                                >
                                    Clock-Out
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-4 sm:mb-6">
                    <Card className="text-center">
                        <CardContent className="p-3 sm:p-6">
                            <div
                                className="text-xl sm:text-3xl font-bold text-red-600 mb-1">{stats.missedScheduled}</div>
                            <p className="text-xs sm:text-sm text-gray-600 leading-tight">Missed Scheduled</p>
                        </CardContent>
                    </Card>

                    <Card className="text-center">
                        <CardContent className="p-3 sm:p-6">
                            <div
                                className="text-xl sm:text-3xl font-bold text-orange-600 mb-1">{stats.upcomingToday}</div>
                            <p className="text-xs sm:text-sm text-gray-600 leading-tight">Upcoming Today's Schedule</p>
                        </CardContent>
                    </Card>

                    <Card className="text-center">
                        <CardContent className="p-3 sm:p-6">
                            <div
                                className="text-xl sm:text-3xl font-bold text-green-600 mb-1">{stats.completedToday}</div>
                            <p className="text-xs sm:text-sm text-gray-600 leading-tight">Today's Completed Schedule</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Schedule List */}
                <Card>
                    <CardHeader className="pb-3 sm:pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                                <span>Schedule</span>
                                <div
                                    className="w-5 h-5 sm:w-6 sm:h-6 bg-careviah-cyan rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs font-bold">{schedules.length}</span>
                                </div>
                            </CardTitle>
                            <button className="text-careviah-green text-sm font-medium">See All</button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="space-y-0">
                            {schedules.map((schedule, index) => (
                                <div
                                    key={schedule.id}
                                    className={`p-4 ${index !== schedules.length - 1 ? 'border-b border-gray-100' : ''}`}
                                >
                                    {/* Status Badge */}
                                    <div className="flex items-center justify-between mb-3">
                                        <Badge
                                            className={`${getStatusColor(schedule.status)} text-xs px-2 py-1 rounded-full`}>
                                            {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                                        </Badge>
                                        <button className="text-gray-400">
                                            <MoreHorizontal className="w-4 h-4"/>
                                        </button>
                                    </div>

                                    {/* Schedule Info */}
                                    <div className="flex items-start space-x-3 mb-3">
                                        <Avatar className="h-10 w-10 flex-shrink-0">
                                            <AvatarFallback className="bg-careviah-green text-white text-sm">
                                                {schedule.client_name.split(' ').map(n => n[0]).join('')}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 text-sm sm:text-base">{schedule.client_name}</p>
                                            <p className="text-xs sm:text-sm text-gray-600 mb-2">{schedule.serviceName}</p>
                                            <div
                                                className="flex items-center space-x-1 text-xs sm:text-sm text-gray-500 mb-2">
                                                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"/>
                                                <span className="truncate">{schedule.location}</span>
                                            </div>
                                            <TimeDisplayModal shift_time={schedule.shift_time}/>
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <div className="w-full">
                                        {getActionButton(schedule)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </main>

            {/* Mobile Bottom Navigation */}
            <MobileBottomNav/>

            {/* Completion Modal */}
            <Dialog open={showCompletionModal} onOpenChange={setShowCompletionModal}>
                <DialogContent className="sm:max-w-md mx-4">
                    <DialogHeader className="text-center">
                        <div
                            className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">✓</span>
                            </div>
                        </div>
                        <DialogTitle className="text-xl">Schedule Completed</DialogTitle>

                        <TimeDisplayModal shift_time={completedSchedule?.shift_time}/>
                        {/*<DialogDescription className="space-y-2">*/}
                        {/*    <div className="flex items-center justify-center space-x-1">*/}
                        {/*        <Calendar className="w-4 h-4"/>*/}
                        {/*        <span>{completedSchedule?.date}</span>*/}
                        {/*    </div>*/}
                        {/*    <div className="flex items-center justify-center space-x-1">*/}
                        {/*        <Clock className="w-4 h-4"/>*/}
                        {/*        <span>{completedSchedule?.time}</span>*/}
                        {/*    </div>*/}
                        {/*</DialogDescription>*/}
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            onClick={() => setShowCompletionModal(false)}
                            className="w-full bg-careviah-green hover:bg-careviah-green/90 rounded-full"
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
