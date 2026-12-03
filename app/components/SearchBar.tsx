"use client";

type SearchBarProps = {
  filterText: string;
  onFilterTextChange: (text: string) => void;
};


export default function SearchBar({ filterText, onFilterTextChange }: SearchBarProps) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search products by title..."
      value={filterText}
      onChange={(e) => onFilterTextChange(e.target.value)}
    />
  );
}
