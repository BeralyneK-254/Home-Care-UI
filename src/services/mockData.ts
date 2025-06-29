import { Schedule, DashboardStats } from '../types/schedule';
import { scheduleService } from './scheduleService';

// Keep the mock stats for now since we don't have a specific endpoint for stats
export const mockStats: DashboardStats = {
  missedScheduled: 0,
  upcomingToday: 0,
  completedToday: 0
};

export const getSchedules = async (): Promise<Schedule[]> => {
  try {
    return await scheduleService.getAllSchedules();
  } catch (error) {
    console.error('Error fetching schedules:', error);
    throw error;
  }
};

export const getScheduleById = async (id: string): Promise<Schedule | undefined> => {
  try {
    const schedule = await scheduleService.getScheduleById(id);
    return schedule;
  } catch (error) {
    console.error('Error fetching schedule:', error);
    return undefined;
  }
};

export const getStats = async (): Promise<DashboardStats> => {
  try {
    // For now, we'll calculate stats from the schedules
    // You can create a dedicated endpoint for this later
    const schedules = await scheduleService.getTodaySchedules();
    
    const todaySchedules = schedules.filter(s => {
      const today = new Date().toDateString();
      const scheduleDate = new Date(s.date).toDateString();
      return today === scheduleDate;
    });
    
    const stats: DashboardStats = {
      missedScheduled: todaySchedules.filter(s => s.status === 'cancelled').length,
      upcomingToday: todaySchedules.filter(s => s.status === 'scheduled').length,
      completedToday: todaySchedules.filter(s => s.status === 'completed').length,
    };
    
    return stats;
  } catch (error) {
    console.error('Error calculating stats:', error);
    return mockStats;
  }
};

// Location utility functions for clock-in/out
export const startVisit = async (scheduleId: string, latitude: number, longitude: number) => {
  try {
    return await scheduleService.startVisit(scheduleId, { latitude, longitude });
  } catch (error) {
    console.error('Error starting visit:', error);
    throw error;
  }
};

export const endVisit = async (scheduleId: string, latitude: number, longitude: number) => {
  try {
    return await scheduleService.endVisit(scheduleId, { latitude, longitude });
  } catch (error) {
    console.error('Error ending visit:', error);
    throw error;
  }
};
