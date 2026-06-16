import { Button } from "@/components/ui/button";
import { type MockTest } from "@/features/mock-test/mock-test.dataHelper";
import { type Subject } from "@/shared/dataHelper/subject.dataHelper";
import { Link } from "@/router";
import { Clock, FileText } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface MockTestTableProps {
  mockTests: MockTest[];
  subjects: Subject[];
}

export function MockTestTable({ mockTests, subjects }: MockTestTableProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col border border-border bg-card shadow-sm">
      {/* Table Header (Desktop only) */}
      <div className="hidden md:flex items-center px-6 py-4 border-b border-border bg-muted/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <div className="w-20 flex-shrink-0">
          {t("mockTestsPage.columns.level", "Level")}
        </div>
        <div className="flex-1 px-4">
          {t("mockTestsPage.columns.testName", "Test Name")}
        </div>
        <div className="w-32 flex-shrink-0 text-center">
          {t("mockTestsPage.columns.questions", "Questions")}
        </div>
        <div className="w-32 flex-shrink-0 text-center">
          {t("mockTestsPage.columns.duration", "Duration")}
        </div>
        <div className="w-36 flex-shrink-0 text-right">
          {t("mockTestsPage.columns.action", "Action")}
        </div>
      </div>

      {/* Table Body */}
      {mockTests.map((test, index) => {
        // Find subject level logic:
        let levelName = test.level_id.toString();
        for (const subject of subjects) {
          const level = subject.subject_levels?.find((l) => l.id === test.level_id);
          if (level) {
            levelName = level.level;
            break;
          }
        }

        return (
          <div
            key={test.id}
            className={`group flex flex-col md:flex-row items-start md:items-center p-4 md:px-6 md:py-4 transition-colors duration-200 hover:bg-primary/5 ${
              index !== mockTests.length - 1 ? "border-b border-border" : ""
            }`}
          >
            {/* Level */}
            <div className="w-full md:w-20 flex-shrink-0 mb-2 md:mb-0">
              <span className="inline-flex items-center justify-center bg-primary text-primary-foreground px-2.5 py-1 text-xs font-bold rounded-sm shadow-sm">
                {levelName}
              </span>
            </div>

            {/* Title */}
            <div className="flex-1 w-full min-w-0 md:px-4 mb-3 md:mb-0">
              <h3 className="text-base font-semibold truncate group-hover:text-primary transition-colors">
                {test.name}
              </h3>
            </div>

            {/* Stats for Mobile & Desktop */}
            <div className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-0 w-full md:w-auto text-sm text-muted-foreground mb-4 md:mb-0">
              <div className="w-auto md:w-32 flex items-center md:justify-center gap-1.5 shrink-0">
                <FileText className="w-4 h-4 md:hidden text-primary/70" />
                <span>
                  {test.questions_count}{" "}
                  <span className="md:hidden">
                    {t("mockTestsPage.columns.questions", "Questions")}
                  </span>
                </span>
              </div>

              <div className="w-auto md:w-32 flex items-center md:justify-center gap-1.5 shrink-0">
                <Clock className="w-4 h-4 md:hidden text-primary/70" />
                <span>
                  {test.duration_minutes}{" "}
                  <span className="md:hidden">
                    {t("featuredExams.minutes", "Minutes")}
                  </span>
                </span>
              </div>
            </div>

            {/* Action */}
            <div className="w-full md:w-36 flex-shrink-0 flex justify-end items-center">
              <Button
                asChild
                variant="link"
                size="sm"
                className="w-full md:w-auto px-0"
              >
                <Link to="/mock-tests/:id" params={{ id: String(test.id) }}>
                  {t("mockTestsPage.viewDetails", "Xem chi tiết")}
                </Link>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
