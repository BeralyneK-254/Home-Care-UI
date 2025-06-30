import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import Header from '../components/Header';
import {Button} from '../components/ui-setup/button';
import DurationDisplay from '../components/clockout/DurationDisplay';
import TasksSection from '../components/clockout/TasksSection';
import LocationDisplay from '../components/clockout/LocationDisplay';
import ServiceNotes from '../components/clockout/ServiceNotes';
import CompletionModal from '../components/clockout/CompletionModal';
import {Schedule, Task} from '../types/schedule';
import {endVisit, getScheduleById, stopVisit} from '../services/mockData';
import {useToast} from '../hooks/use-toast';
import {useGeolocation} from "@/hooks/useGeolocation.tsx";

const ClockOut: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {toast} = useToast();
    const [schedule, setSchedule] = useState<Schedule | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showCompletionModal, setShowCompletionModal] = useState(false);

    const {latitude, longitude, error, loading, getCurrentLocation} = useGeolocation();

    useEffect(() => {
        const loadSchedule = async () => {
            if (!id) return;

            try {
                getCurrentLocation()
                const scheduleData = await getScheduleById(id);
                if (scheduleData) {
                    setSchedule(scheduleData);

                    setTasks(scheduleData.tasks.map(task => ({...task})));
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

        loadSchedule().then(r => console.log("Loading Schedule", r));
    }, [id, toast]);


    const handleTaskComplete = (taskId: string, completed: boolean) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ? {...task, completed} : task
            )
        );
    };

    const handleTaskReason = (taskId: string, reason: string) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ? {...task, reason} : task
            )
        );
    };

    const handleClockOut = () => {
        setShowCompletionModal(true);
    };

    const handleConfirmCompletion = async () => {
        try {
            await endVisit(schedule.id, latitude, longitude)
        } catch (error) {
            toast({
                title: "Schedule Failed to Complete",
                description: "Failed to load schedule details",
            })
        }
        toast({
            title: "Schedule Completed",
            description: "You have successfully completed this schedule.",
        });
        navigate('/');
    };

    const handleCancelClockIn = async () => {
        try {
            await stopVisit(schedule.id, latitude, longitude);
            toast({
                title: "Clock-in Cancelled",
                description: "Your clock-in has been cancelled.",
            });
            navigate('/');

        } catch (error) {
            console.error(error);
        }

    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header/>
                <div className="flex items-center justify-center h-96">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-careviah-green"></div>
                </div>
            </div>
        );
    }

    if (!schedule) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header/>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                    <div className="text-center">
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Schedule Not Found</h1>
                        <Button onClick={() => navigate('/')} variant="outline">
                            <ArrowLeft className="w-4 h-4 mr-2"/>
                            Back to Dashboard
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header/>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
                <div className="mb-4 sm:mb-6">
                    <Button
                        onClick={() => navigate('/')}
                        variant="ghost"
                        className="mb-4 p-2"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2"/>
                        <span className="text-sm sm:text-base">Clock-Out</span>
                    </Button>
                </div>

                <DurationDisplay
                    shift_time={schedule.shift_time}
                    duration={schedule.duration}
                    start_time={schedule.start_time}
                    serviceName={schedule.serviceName}
                    client_name={schedule.client_name}
                />

                <TasksSection
                    schedule={schedule}
                    tasks={tasks}
                    onTaskComplete={handleTaskComplete}
                    onTaskReason={handleTaskReason}
                />

                <LocationDisplay latitude={schedule.start_lat} longitude={schedule.start_lon} showMap={true}
                                 address={"location"} key={schedule.id}/>

                <ServiceNotes serviceNotes={schedule.serviceNotes}/>

                <div className="flex justify-center space-x-3 sm:space-y-4">
                    <Button
                        onClick={handleCancelClockIn}
                        variant="outline"
                        className="w-full border-red-300 text-red-600 hover:bg-red-50 h-12 sm:h-14 text-base font-medium rounded-full"
                    >
                        Cancel Clock-In
                    </Button>

                    <Button
                        onClick={handleClockOut}
                        className="w-full bg-careviah-green hover:bg-careviah-green/90 text-white h-12 sm:h-14 text-base font-medium rounded-full"
                    >
                        Clock-Out
                    </Button>

                </div>
            </main>

            <CompletionModal
                isOpen={showCompletionModal}
                schedule={schedule}
                onClose={() => setShowCompletionModal(false)}
                onConfirm={handleConfirmCompletion}
            />
        </div>
    );
};

export default ClockOut;
