import React, {useMemo} from 'react';
import {Calendar, Clock} from 'lucide-react';

interface TimeDisplayModalProps {
    shift_time: string;
}

const ActiveTimeDisplay: React.FC<TimeDisplayModalProps> = ({shift_time}) => {
    const schedule = useMemo(() => {
        const dateObj = new Date(shift_time);

        if (isNaN(dateObj.getTime())) {
            return {date: 'Invalid Date', time: 'Invalid Time'};
        }

        return {
            date: dateObj.toLocaleDateString('en-GB', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }),
            time: dateObj.toLocaleTimeString('en-GB', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
                timeZoneName: 'short',
            }),
        };
    }, [shift_time]);
    return (
        <div className="flex flex-col  space-y-4 text-xs sm:text-sm">
            <div className="flex items-center space-x-1 text-white">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4"/>
                <span>{schedule.date}</span>
            </div>
            <div className="flex items-center space-x-1 text-white">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4"/>
                <span>{schedule.time}</span>
            </div>
        </div>
    );
};

export default ActiveTimeDisplay;
