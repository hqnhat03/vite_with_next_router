import axiosInstance, { type ApiResponse } from '@/lib/axios';
import { type Subject } from '../dataHelper/subject.dataHelper';

export const subjectApi = {
  getSubjects: async (): Promise<ApiResponse<Subject[]>> => {
    return axiosInstance.get('/common/subjects');
  },
};
