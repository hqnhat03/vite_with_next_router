import { useQuery } from '@tanstack/react-query';
import { subjectApi } from '../api/subject';
import type { Subject } from '../dataHelper/subject.dataHelper';
import type { ApiResponse } from '@/lib/axios';

export const useSubjects = () => {
  return useQuery<ApiResponse<Subject[]>, Error>({
    queryKey: ['subjects'],
    queryFn: () => subjectApi.getSubjects(),
  });
};
