import { PageLoading } from "@/components/ui/page-loading";
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { useAttemptResult } from '@/features/attempt/hook';
import AttemptResultPage from '@/features/attempt/page/attempt-result-page';
import { useParams } from 'react-router';

function AttemptResult() {
  const { id } = useParams();
  const attemptId = Number(id);

  const { data: response, isLoading, isError } = useAttemptResult(
    { test_submission_id: attemptId },
    Number.isFinite(attemptId) && attemptId > 0,
  );

  const attemptResult = response?.data;

  if (isLoading) {
    return <PageLoading fullScreen />;
  }

  if (isError || !attemptResult) {
    return <div>Khong tim thay ket qua bai lam.</div>;
  }

  return (
    <>
      <Header />
      <main>
        <AttemptResultPage attemptResult={attemptResult} />
      </main>
      <Footer />
    </>
  );
}

export default AttemptResult;
