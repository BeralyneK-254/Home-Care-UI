import React, {useMemo} from 'react';
import {Calendar, Clock} from 'lucide-react';

interface TimeDisplayModalProps {
    shift_time: string;
}

const TimeDisplayModal: React.FC<TimeDisplayModalProps> = ({shift_time}) => {
    const schedule = useMemo(() => {
        const dateObj = new Date(shift_time);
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
        <div className="flex items-center space-x-4 text-xs sm:text-sm">
            <div className="flex items-center space-x-1 text-careviah-cyan">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4"/>
                <span>{schedule.date}</span>
            </div>
            <div className="flex items-center space-x-1 text-careviah-cyan">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4"/>
                <span>{schedule.time}</span>
            </div>
        </div>
    );
};

export default TimeDisplayModal;
