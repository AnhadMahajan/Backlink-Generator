"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { Search } from "lucide-react";
import type { Prospect } from "@/types/app";
import { Input } from "@/components/ui/input";
import { cn, formatScore } from "@/lib/utils";

type ProspectsTableProps = {
  prospects: Prospect[];
};

const columns: ColumnDef<Prospect>[] = [
  {
    accessorKey: "domain",
    header: "Domain",
    cell: ({ row }) => (
      <div>
        <div className="font-medium text-white">{row.original.domain}</div>
        <div className="text-xs text-white/38">{row.original.sourceUrl}</div>
      </div>
    ),
  },
  {
    accessorKey: "overallScore",
    header: "Score",
    cell: ({ row }) => (
      <div className="font-display text-xl text-acid-300">{formatScore(row.original.overallScore)}</div>
    ),
  },
  {
    accessorKey: "decisionMaker",
    header: "Contact",
    cell: ({ row }) => (
      <div>
        <div className="text-white">{row.original.decisionMaker}</div>
        <div className="text-xs text-white/38">{row.original.role}</div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={cn(
          "inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize",
          row.original.status === "won"
            ? "bg-acid-400/14 text-acid-300"
            : row.original.status === "in_progress"
              ? "bg-teal-400/12 text-teal-400"
              : "bg-white/8 text-white/60",
        )}
      >
        {row.original.status.replace("_", " ")}
      </span>
    ),
  },
];

export function ProspectsTable({ prospects }: ProspectsTableProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(() => {
    if (!deferredQuery) {
      return prospects;
    }

    return prospects.filter((prospect) => {
      const haystack = `${prospect.domain} ${prospect.decisionMaker} ${prospect.status}`.toLowerCase();
      return haystack.includes(deferredQuery.toLowerCase());
    });
  }, [deferredQuery, prospects]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filtered,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="surface-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-2xl text-white">Prospect queue</h3>
          <p className="mt-1 text-sm text-white/48">
            Filter the highest-fit backlink opportunities by score, contact owner, and status.
          </p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/32" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search domains or owners"
            className="pl-11"
          />
        </div>
      </div>
      <ScrollArea.Root className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/16">
        <ScrollArea.Viewport className="w-full">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-white/8 bg-white/4 text-white/38">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-5 py-4 font-medium">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="border-b border-white/6 last:border-b-0">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-5 py-4 text-white/76">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="px-5 py-10 text-center text-sm text-white/46">
                    No prospects match the current search or no prospects have been seeded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="horizontal" className="h-2 bg-transparent">
          <ScrollArea.Thumb className="rounded-full bg-white/10" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  );
}
