export interface AttemptContentOp {
  insert: string | { formula?: string; image?: string };
  attributes?: Record<string, unknown>;
}

export interface AttemptContent {
  ops: AttemptContentOp[];
}

export interface AttemptChoice {
  id: number;
  content: AttemptContent;
  choice_no: number;
}

export interface AttemptQuestion {
  id: number;
  question_no: number;
  question_id: number;
  topic_id: number;
  content: AttemptContent;
  choices: AttemptChoice[];
  selected_choice_id: number | null;
}

export interface AttemptResultQuestion {
  question_id: number;
  topic_id: number;
  question_no: number;
  content: AttemptContent;
  choices: AttemptChoice[];
  selected_choice_id: number | null;
  correct_choice_id: number | null;
  student_result: number | null;
}

export interface AttemptDetail {
  test_submission_id: number;
  mock_test_id: number;
  mock_test_name: string;
  duration_minutes: number;
  started_at: string;
  submit_time: string | null;
  is_expired: boolean;
  questions: AttemptQuestion[];
}

export interface AttemptListItem {
  test_submission_id: number;
  mock_test_id: number;
  mock_test_name: string;
  duration_minutes: number;
  started_at: string;
  submit_time: string | null;
  score: number | null;
  time_spent_in_seconds: number | null;
  answered_questions_count: number;
  correct_count: number | null;
  total_questions: number;
  status: "submitted" | "in_progress" | "expired";
}

export interface GetAttemptListParams {
  mock_test_id?: number;
  pagination?: number;
  page?: number;
}

export interface GetAttemptParams {
  test_submission_id: number;
}

export interface GetAttemptResultParams {
  test_submission_id: number;
}

export interface SaveAttemptAnswerPayload {
  test_submission_id: number;
  answers: {
    question_id: number;
    answer: number | null;
  }[];
}

export interface SubmitAttemptPayload {
  test_submission_id: number;
}

export interface SubmitAttemptResult {
  test_submission_id: number;
  score: number;
  correct_count: number;
  total_questions: number;
  time_spent_in_seconds: number;
}

export interface AttemptResultDetail {
  test_submission_id: number;
  mock_test_id: number;
  mock_test_name: string;
  duration_minutes: number;
  started_at: string;
  submit_time: string;
  score: number;
  time_spent_in_seconds: number;
  correct_count: number;
  total_questions: number;
  questions: AttemptResultQuestion[];
}
