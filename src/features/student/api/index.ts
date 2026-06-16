import axiosInstance, { type ApiResponse } from '@/lib/axios';
import { type StudentDetail } from '../student.dataHelper';

export const studentApi = {
  getStudentDetail: async (): Promise<ApiResponse<StudentDetail>> => {
    return axiosInstance.get('/student/detail');
  },
};
