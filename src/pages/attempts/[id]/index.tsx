import { PageLoading } from "@/components/ui/page-loading";
import { useAttempt } from '@/features/attempt/hook';
import AttemptPage from '@/features/attempt/page/attempt-page';
import { useParams } from 'react-router';

function Attempt() {
  const { id } = useParams();
  const attemptId = Number(id);

  const { data: response, isLoading, isError } = useAttempt(
    { test_submission_id: attemptId },
    Number.isFinite(attemptId) && attemptId > 0,
  );

  const attempt = response?.data;

  if (isLoading) {
    return <PageLoading fullScreen />;
  }

  if (isError || !attempt) {
    return <div>Khong tim thay bai lam.</div>;
  }

  return <AttemptPage key={attempt.test_submission_id} attempt={attempt} />;
}

export default Attempt;
