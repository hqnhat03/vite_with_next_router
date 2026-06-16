import Pagination from "@/components/Pagination";
import { useAttempts } from "@/features/attempt/hook";
import AttemptListPage from "@/features/attempt/page/attempt-list-page";
import { useState } from "react";

export default function Attempts() {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const { data: attemptsResponse, isLoading } = useAttempts({
    page,
    pagination: perPage,
  });

  const attemptsData = attemptsResponse?.data;

  return (
    <AttemptListPage
      attempts={attemptsData?.data || []}
      isLoading={isLoading}
      footerContent={
        <Pagination
          currentPage={attemptsData?.current_page || 1}
          totalPages={attemptsData?.last_page || 1}
          onPageChange={setPage}
          perPage={perPage}
          onPerPageChange={(newPerPage) => {
            setPerPage(newPerPage);
            setPage(1);
          }}
          totalItems={attemptsData?.total || 0}
        />
      }
    />
  );
}
