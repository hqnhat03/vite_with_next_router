export interface MockTest {
  id: number;
  name: string;
  level_id: number;
  duration_minutes: number;
  status: number;
  questions_count: number;
  created_at: string;
  updated_at: string;
}

export interface GetMockTestsParams {
  name?: string;
  level_id?: number;
  page?: number;
  pagination?: number;
}

/**
 * Metadata-only response from GET /v1/student/mock-tests/detail
 * Only returns Published mock tests (status = 2). Does NOT include question list.
 */
export interface MockTestDetail {
  id: number;
  name: string;
  duration_minutes: number;
  questions_count: number;
  submissions_count: number;
}

export interface GetMockTestDetailParams {
  id: number;
}

export interface MockTestAttempt {
  id: number;
  mock_test_id: number | string;
  student_id: number;
  created_at: string;
  updated_at: string;
}

export interface StartMockTestPayload {
  id: number;
}

export interface StartMockTestResponse {
  test_attempt: MockTestAttempt;
}
