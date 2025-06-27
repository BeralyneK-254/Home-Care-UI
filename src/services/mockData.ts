
import { Schedule, DashboardStats } from '../types/schedule';

export const mockSchedules: Schedule[] = [
  {
    id: '1',
    caregiverName: 'Melissa Adam',
    caregiverId: '1',
    serviceName: 'Service Name A',
    location: 'Casa Grande Apartment',
    date: 'Mon, 15 Jan 2025',
    time: '09:00 - 10:00',
    status: 'scheduled',
    clientContact: {
      email: 'melissa@gmail.com',
      phone: '+44 1232 212 3233'
    },
    address: '4333 Willson Street, Minneapolis, MN, 55415',
    serviceNotes: 'Lorem ipsum dolor sit amet consectetur. Present adipiscing molestudas est vestibulum leo tempus sociis. Sodales libero mauris eu donec tempor in sagittis urna turpis. Vitae et vestibulum convallis volutpat commodd blandit in fusce viverra. Semper magna amet ipsum massa turpis non tortor. Etiam diam neque tristique nulla. Ipsum duis praesent sed a mattis mauris morbi aliquam. Enim quam amet oras nibh. Amet eget malesuada ac in ultrices. Viverra sagittis senean vulputate at orci aliquam enim.',
    tasks: [
      {
        id: '1',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.',
        completed: false
      },
      {
        id: '2',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.',
        completed: false
      },
      {
        id: '3',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.',
        completed: false
      },
      {
        id: '4',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.',
        completed: false
      }
    ]
  },
  {
    id: '2',
    caregiverName: 'Melissa Adam',
    caregiverId: '1',
    serviceName: 'Service Name A',
    location: 'Casa Grande Apartment',
    date: 'Mon, 15 Jan 2025',
    time: '09:00 - 10:00',
    status: 'in-progress',
    clientContact: {
      email: 'melissa@gmail.com',
      phone: '+44 1232 212 3233'
    },
    address: '4333 Willson Street, Minneapolis, MN, 55415',
    serviceNotes: 'Lorem ipsum dolor sit amet consectetur. Present adipiscing molestudas est vestibulum leo tempus sociis.',
    tasks: [
      {
        id: '1',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus.',
        completed: false
      }
    ],
    clockInTime: '2025-01-15T09:00:00',
    duration: '01:35:40'
  },
  {
    id: '3',
    caregiverName: 'Melissa Adam',
    caregiverId: '1',
    serviceName: 'Service Name A',
    location: 'Casa Grande Apartment',
    date: 'Mon, 15 Jan 2025',
    time: '09:00 - 10:00',
    status: 'completed',
    clientContact: {
      email: 'melissa@gmail.com',
      phone: '+44 1232 212 3233'
    },
    address: '4333 Willson Street, Minneapolis, MN, 55415',
    serviceNotes: 'Lorem ipsum dolor sit amet consectetur.',
    tasks: [
      {
        id: '1',
        name: 'Activity Name A',
        description: 'Lorem ipsum dolor sit amet consectetur.',
        completed: true
      }
    ],
    clockInTime: '2025-01-15T09:00:00',
    clockOutTime: '2025-01-15T10:00:00',
    duration: '01:00:00'
  },
  {
    id: '4',
    caregiverName: 'Melissa Adam',
    caregiverId: '1',
    serviceName: 'Service Name A',
    location: 'Casa Grande Apartment',
    date: 'Mon, 15 Jan 2025',
    time: '09:00 - 10:00',
    status: 'cancelled',
    clientContact: {
      email: 'melissa@gmail.com',
      phone: '+44 1232 212 3233'
    },
    address: '4333 Willson Street, Minneapolis, MN, 55415',
    serviceNotes: 'Lorem ipsum dolor sit amet consectetur.',
    tasks: []
  }
];

export const mockStats: DashboardStats = {
  missedScheduled: 7,
  upcomingToday: 12,
  completedToday: 5
};

export const getSchedules = (): Promise<Schedule[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(mockSchedules), 500);
  });
};

export const getScheduleById = (id: string): Promise<Schedule | undefined> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const schedule = mockSchedules.find(s => s.id === id);
      resolve(schedule);
    }, 300);
  });
};

export const getStats = (): Promise<DashboardStats> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(mockStats), 300);
  });
};
