export interface Schedule {
    start_lon: any;
    start_lat: any;
    shift_time: string;
    client_name: string;
    id: string;
    caregiverName: string;
    caregiverId: string;
    serviceName: string;
    location: string;
    date: string;
    time: string;
    status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
    clientContact: {
        email: string;
        phone: string;
    };
    address: string;
    tasks: Task[];
    serviceNotes: string;
    clockInTime?: string;
    clockOutTime?: string;
    duration?: string;
}

export interface Task {
    id: string;
    name: string;
    description: string;
    completed: boolean;
    reason?: string;
}

export interface DashboardStats {
    missedScheduled: number;
    upcomingToday: number;
    completedToday: number;
}

export interface task {
    description: string,
    schedule_id: number,
    status: string,
    reason: string,
}



