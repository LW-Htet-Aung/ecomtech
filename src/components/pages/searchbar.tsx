import { Search } from "lucide-react";
import React from "react";
import { Input } from "../ui/input";

type Props = {};

const SearchBar = (props: Props) => {
  return (
    <div className="hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md">
      <Search className="size-4 text-gray-500" />
      <Input className="border-none !ring-0 shadow-none outline-none" placeholder="Search" />
    </div>
  );
};

export default SearchBar;
