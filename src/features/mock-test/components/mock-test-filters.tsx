import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSubjects } from "@/shared/hooks/useSubject";
import { BookOpen, Filter, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

interface MockTestFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedSubjectId: number | "All";
  setSelectedSubjectId: (id: number | "All") => void;
  selectedLevelId: number | "All";
  setSelectedLevelId: (id: number | "All") => void;
}

export function MockTestFilters({
  searchQuery,
  setSearchQuery,
  selectedSubjectId,
  setSelectedSubjectId,
  selectedLevelId,
  setSelectedLevelId,
}: MockTestFiltersProps) {
  const { t } = useTranslation();
  const { data: subjectsResponse, isLoading } = useSubjects();

  const subjects = subjectsResponse?.data || [];

  const selectedSubject = subjects.find((subject) => subject.id === selectedSubjectId);
  const levels = selectedSubject?.subject_levels || [];

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-4 bg-background/50 backdrop-blur-md p-4 border border-border">
      <div className="flex flex-col md:flex-row items-center gap-4 w-full">
        <div className="relative w-full md:flex-1 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder={t("mockTestsPage.searchPlaceholder", "Search tests...")}
            className="pl-10 rounded-none w-full border-border bg-background focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="w-full md:w-56 shrink-0">
          <Select
            value={selectedSubjectId === "All" ? "All" : selectedSubjectId.toString()}
            onValueChange={(value) => {
              setSelectedSubjectId(value === "All" ? "All" : Number(value));
              setSelectedLevelId("All");
            }}
          >
            <SelectTrigger className="w-full px-3 rounded-none border-border bg-background focus:ring-1 focus:ring-primary h-10">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <SelectValue
                  placeholder={t("mockTestsPage.selectSubject", "Select Subject")}
                />
              </div>
            </SelectTrigger>
            <SelectContent className="rounded-none border-border">
              <SelectItem value="All">{t("mockTestsPage.filterAll", "All")}</SelectItem>
              {!isLoading &&
                subjects.map((subject) => (
                  <SelectItem key={subject.id} value={subject.id.toString()}>
                    {subject.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedSubjectId !== "All" && levels.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pt-4 border-t border-border w-full">
          <Filter className="w-4 h-4 text-muted-foreground mr-1 hidden md:block shrink-0" />
          <Button
            variant={selectedLevelId === "All" ? "default" : "outline"}
            className={`rounded-none shrink-0 ${selectedLevelId === "All" ? "shadow-none" : "hover:bg-primary/10 hover:text-primary hover:border-primary/50"}`}
            onClick={() => setSelectedLevelId("All")}
          >
            {t("mockTestsPage.filterAllLevels", "All Levels")}
          </Button>
          {levels.map((level) => (
            <Button
              key={level.id}
              variant={selectedLevelId === level.id ? "default" : "outline"}
              className={`rounded-none shrink-0 ${selectedLevelId === level.id ? "shadow-none" : "hover:bg-primary/10 hover:text-primary hover:border-primary/50"}`}
              onClick={() => setSelectedLevelId(level.id)}
            >
              {level.level}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
