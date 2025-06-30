import {apiRequest, API_ENDPOINTS} from './api';
import {Schedule, Task, task} from '../types/schedule';

export interface VisitLocationRequest {
    latitude: number;
    longitude: number;
}


export const scheduleService = {
    async getAllSchedules(): Promise<Schedule[]> {
        const response = await apiRequest(API_ENDPOINTS.ALL_SCHEDULES);
        return response.schedules;
    },

    async getTodaySchedules(): Promise<Schedule[]> {
        const response = await apiRequest(API_ENDPOINTS.TODAY_SCHEDULES);
        return response.schedules;
    },

    async getScheduleById(id: string): Promise<Schedule> {
        const response = await apiRequest(`${API_ENDPOINTS.SCHEDULE_DETAILS}/${id}`);
        return response;
    },

    async startVisit(id: string, location: VisitLocationRequest): Promise<{ message: string }> {
        const response = await apiRequest(`${API_ENDPOINTS.START_VISIT}/${id}/start`, {
            method: 'POST',
            body: JSON.stringify(location),
        });
        return response;
    },

    async endVisit(id: string, location: VisitLocationRequest): Promise<{ message: string }> {
        const response = await apiRequest(`${API_ENDPOINTS.END_VISIT}/${id}/end`, {
            method: 'POST',
            body: JSON.stringify(location),
        });
        return response;
    },

    async cancelVisit(id: string, location: VisitLocationRequest): Promise<{ message: string }> {
        const response = await apiRequest(`${API_ENDPOINTS.END_VISIT}/${id}/cancel-start`, {
            method: 'POST',
            body: JSON.stringify(location)
        })
        return response;
    },

    async addTask(task: task): Promise<{ message: string }> {
        const response = await apiRequest(`${API_ENDPOINTS.TASK}`, {
            method: 'POST',
            body: task,
        })

        console.log("Error found", JSON.stringify(response))
        return response;
    }
};
