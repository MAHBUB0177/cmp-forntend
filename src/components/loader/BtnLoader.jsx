import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";

const BtnLoader = ({ className }) => {
  return <Loader className={cn("h-5 w-5 animate-spin", className)} />;
};

export default BtnLoader;
