import { Suspense } from "react";
import TalentDirectory from "@/components/talent/talent-directory";

export const metadata = {
  title: "Discover Creative Talent | Company",
  description:
    "Search and shortlist verified creative professionals across Bangladesh.",
};

function DirectoryLoading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f7f7f4]">
      <div className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#ff6846]" />
    </div>
  );
}

export default function TalentPage() {
  return (
    <Suspense fallback={<DirectoryLoading />}>
      <TalentDirectory />
    </Suspense>
  );
}
