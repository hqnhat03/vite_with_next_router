import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageLoading } from "@/components/ui/page-loading";
import Pagination from "@/components/Pagination";
import { Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { MockTestFilters } from "@/features/mock-test/components/mock-test-filters";
import { MockTestTable } from "@/features/mock-test/components/mock-test-table";
import { useMockTests } from "@/features/mock-test/hook";
import { useSubjects } from "@/shared/hooks/useSubject";

export default function MockTestPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | "All">("All");
  const [selectedLevelId, setSelectedLevelId] = useState<number | "All">("All");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const { data: subjectsResponse } = useSubjects();
  const subjects = subjectsResponse?.data || [];

  const { data: mockTestsResponse, isLoading } = useMockTests({
    name: searchQuery || undefined,
    level_id: selectedLevelId !== "All" ? selectedLevelId : undefined,
    page: page,
    pagination: perPage,
  });

  const mockTestsData = mockTestsResponse?.data;
  const mockTests = mockTestsData?.data || [];
  const currentPage = mockTestsData?.current_page || 1;
  const totalPages = mockTestsData?.last_page || 1;
  const totalItems = mockTestsData?.total || 0;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />

      <section className="pt-32 pb-16 px-6 relative overflow-hidden flex-none">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {t("mockTestsPage.title", "Mock Tests")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-10">
            {t("mockTestsPage.subtitle", "Practice with our standard tests to improve your score.")}
          </p>

          <MockTestFilters 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedSubjectId={selectedSubjectId}
            setSelectedSubjectId={setSelectedSubjectId}
            selectedLevelId={selectedLevelId}
            setSelectedLevelId={setSelectedLevelId}
          />
        </div>
      </section>

      <section className="py-16 px-6 flex-grow bg-background">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <PageLoading
              message={t("mockTestsPage.loading", "Loading mock tests...")}
            />
          ) : mockTests.length > 0 ? (
            <div className="flex flex-col gap-6">
              <MockTestTable mockTests={mockTests} subjects={subjects} />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
                perPage={perPage}
                onPerPageChange={(newPerPage) => {
                  setPerPage(newPerPage);
                  setPage(1); // Reset to first page when changing page size
                }}
                totalItems={totalItems}
              />
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {t("mockTestsPage.emptyTitle", "No tests found")}
              </h3>
              <p className="text-muted-foreground">
                {t(
                  "mockTestsPage.emptySubtitle",
                  "Try adjusting your search or filters.",
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
