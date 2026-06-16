import { useQuery } from '@tanstack/react-query';
import { studentApi } from '../api';
import type { StudentDetail } from '../student.dataHelper';
import type { ApiResponse } from '@/lib/axios';

export const useStudentDetail = () => {
  return useQuery<ApiResponse<StudentDetail>, Error>({
    queryKey: ['student-detail'],
    queryFn: () => studentApi.getStudentDetail(),
  });
};
