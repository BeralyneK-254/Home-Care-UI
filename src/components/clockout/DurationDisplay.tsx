import React, {useEffect, useState} from 'react';
import {Card, CardContent} from '../ui-setup/card';
import {Avatar, AvatarFallback} from '../ui-setup/avatar';
import TimeDisplayModal from "@/components/clockout/TimeDisplayModal.tsx";

interface DurationDisplayProps {
    duration: string;
    serviceName: string;
    client_name: string;
    start_time: string;
    shift_time: string
}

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

const DurationDisplay: React.FC<DurationDisplayProps> = ({
                                                             duration,
                                                             shift_time,
                                                             serviceName,
                                                             client_name,
                                                             start_time
                                                         }) => {


    const elapsedTime = useElapsedTime(start_time || null);


    return (
        <Card className="mb-4 sm:mb-6">
            <CardContent className="p-4 sm:p-6 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                    {elapsedTime || '01:35:40'}
                </div>
                <div className="text-base sm:text-lg font-semibold text-careviah-green mb-2">
                    {serviceName}
                </div>
                <div className="flex items-center space-x-3 my-3">
                    <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                        <AvatarFallback className="bg-careviah-green text-white text-sm">
                            {client_name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-medium text-sm sm:text-base">{client_name}</p>
                    </div>
                </div>
                <TimeDisplayModal shift_time={shift_time}  />
            </CardContent>
        </Card>
    );
};

export default DurationDisplay;
