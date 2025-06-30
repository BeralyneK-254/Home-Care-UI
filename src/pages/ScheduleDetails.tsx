import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {ArrowLeft, Calendar, Clock, Mail, Phone, MapPin} from 'lucide-react';
import Header from '../components/Header';
import {Button} from '../components/ui-setup/button';
import {Card, CardContent, CardHeader, CardTitle} from '../components/ui-setup/card';
import {Avatar, AvatarFallback} from '../components/ui-setup/avatar';
import {Badge} from '../components/ui-setup/badge';
import {Schedule} from '../types/schedule';
import {getScheduleById, startVisit} from '../services/mockData';
import {useToast} from '../hooks/use-toast';
import TimeDisplayModal from "@/components/clockout/TimeDisplayModal.tsx";
import {VisitLocationRequest} from "@/services/scheduleService.ts";
import {useGeolocation} from "@/hooks/useGeolocation.tsx";
import LocationDisplay from "@/components/clockout/LocationDisplay.tsx";

const ScheduleDetails: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {toast} = useToast();
    const [schedule, setSchedule] = useState<Schedule | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [location, setLocation] = useState<VisitLocationRequest | null>(null);
    const {latitude, longitude, error, loading, getCurrentLocation} = useGeolocation();

    useEffect(() => {
        const loadSchedule = async () => {
            if (!id) return;

            try {
                const scheduleData = await getScheduleById(id);
                setSchedule(scheduleData || null);
                await getCurrentLocation()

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

    const handleClockIn = async () => {

        try {
            await startVisit(schedule.id, latitude, longitude);
            toast({
                title: "Clock In Successful",
                description: "You have successfully clocked in to this schedule.",
            });
        } catch (error) {
            console.error(error);

        }
        // Simulate clock in by updating status
        if (schedule) {
            const updatedSchedule = {...schedule, status: 'in-progress' as const};
            setSchedule(updatedSchedule);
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

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <div className="mb-6">
                    <Button
                        onClick={() => navigate('/')}
                        variant="ghost"
                        className="mb-4 p-2"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2"/>
                        <span className="hidden sm:inline">Schedule Details</span>
                        <span className="sm:hidden">Back</span>
                    </Button>
                </div>

                {/* Schedule Header */}
                <Card className="mb-6">
                    <CardHeader className="bg-careviah-light-blue p-4 sm:p-6">
                        <CardTitle className="text-center text-careviah-green text-lg sm:text-xl">
                            {schedule.serviceName}
                        </CardTitle>
                        <div className="flex items-center justify-center space-x-4 mt-4">
                            <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                                <AvatarFallback className="bg-careviah-green text-white text-sm">
                                    {schedule.client_name.split(' ').map(n => n[0]).join('')}
                                    {/*{schedule.caregiverName}*/}
                                </AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-sm sm:text-base">{schedule.caregiverName}</span>
                        </div>

                        <TimeDisplayModal shift_time={schedule.shift_time}/>
                        {/*<div*/}
                        {/*    className="flex flex-col sm:flex-row items-center justify-center sm:space-x-6 space-y-2 sm:space-y-0 mt-4 text-sm">*/}
                        {/*    <div className="flex items-center space-x-1 text-careviah-cyan">*/}
                        {/*        <Calendar className="w-4 h-4"/>*/}
                        {/*        <span>{schedule.date}</span>*/}
                        {/*    </div>*/}
                        {/*    <div className="flex items-center space-x-1 text-careviah-cyan">*/}
                        {/*        <Clock className="w-4 h-4"/>*/}
                        {/*        <span>{schedule.time}</span>*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                    </CardHeader>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    {/* Client Contact & Address */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base sm:text-lg">Client Contact:</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-gray-500 flex-shrink-0"/>
                                <span className="text-sm break-all">{schedule.client_name}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-gray-500 flex-shrink-0"/>
                                {/*<span className="text-sm">{schedule.clientContact.phone}</span>*/}
                            </div>

                            <div className="mt-6">
                                <h4 className="font-semibold mb-2 text-sm sm:text-base">Address:</h4>
                                <p className="text-sm text-gray-600 leading-relaxed">{schedule.location}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Tasks */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base sm:text-lg">Tasks:</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {schedule.tasks.map((task, index) => (
                                <div key={task.id} className="border-b pb-4 last:border-b-0">
                                    <h5 className="font-medium text-careviah-green mb-2 text-sm sm:text-base">{task.name}</h5>
                                    <p className="text-xs sm:text-sm text-gray-600 mb-3 leading-relaxed">{task.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Service Notes */}
                <Card className="mt-4 sm:mt-6">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base sm:text-lg">Service Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 leading-relaxed">{schedule.serviceNotes}</p>
                    </CardContent>
                </Card>

                {/* Clock-in Location */}
                {/*<LocationDisplay latitude={latitude} longitude={longitude} showMap={true}*/}
                {/*                 address={"location"} key={schedule.id}/>*/}
                {/*<Card className="mt-4 sm:mt-6">*/}
                {/*    <CardHeader className="pb-4">*/}
                {/*        <CardTitle className="text-base sm:text-lg">Clock-In Location</CardTitle>*/}
                {/*    </CardHeader>*/}
                {/*    <CardContent>*/}
                {/*        <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">*/}
                {/*            <div*/}
                {/*                className="w-full sm:w-32 h-24 bg-gray-200 rounded-lg flex items-center justify-center">*/}
                {/*                <MapPin className="w-8 h-8 text-gray-400"/>*/}
                {/*            </div>*/}
                {/*            <div className="flex-1">*/}
                {/*                <p className="text-sm text-gray-600 leading-relaxed">{schedule.address}</p>*/}
                {/*                <p className="text-xs text-gray-500 mt-1">*/}
                {/*                    Location verification will be handled by the backend*/}
                {/*                </p>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </CardContent>*/}
                {/*</Card>*/}

                {/* Action Button */}
                <div className="mt-6 sm:mt-8">
                    {schedule.status === 'scheduled' ? (
                        <Button
                            onClick={handleClockIn}
                            className="w-full bg-careviah-green hover:bg-careviah-green/90 text-white py-3 h-12 text-base"
                        >
                            Clock-in Now
                        </Button>
                    ) : schedule.status === 'in_progress' ? (
                        <Button
                            onClick={() => navigate(`/clock-out/${schedule.id}`)}
                            className="w-full bg-careviah-green hover:bg-careviah-green/90 text-white py-3 h-12 text-base"
                        >
                            Clock Out Now
                        </Button>
                    ) : (
                        <div className="text-center">
                            <Badge className="px-4 py-2 text-sm">
                                Schedule {schedule.status}
                            </Badge>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ScheduleDetails;
