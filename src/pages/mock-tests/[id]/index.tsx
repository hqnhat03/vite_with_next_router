import { ROUTERS } from "@/constants";
import { useMockTestDetail } from "@/features/mock-test/hook";
import MockTestDetailPage from "@/features/mock-test/pages/mock-test-detail-page";
import { useUserStore } from "@/store/useUserStore";
import { Navigate, useLocation, useParams } from "react-router";

function MockTestDetail() {
  const { id } = useParams();
  const location = useLocation();
  const accessToken = useUserStore((state) => state.access_token);

  const mockTestId = Number(id);
  const isAuthenticated = !!accessToken;
  const isValidMockTestId = Number.isFinite(mockTestId) && mockTestId > 0;
  const directTo = `${location.pathname}${location.search}`;

  const { data: response, isLoading, isError } = useMockTestDetail(
    { id: mockTestId },
    isAuthenticated && isValidMockTestId,
  );

  if (!isAuthenticated) {
    return (
      <Navigate
        replace
        to={`${ROUTERS.LOGIN}?direct-to=${encodeURIComponent(directTo)}`}
      />
    );
  }

  return (
    <MockTestDetailPage
      mockTestId={mockTestId}
      detail={response?.data}
      isLoading={isLoading}
      isError={isError || !isValidMockTestId}
    />
  );
}

export default MockTestDetail;
