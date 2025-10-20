import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { OpenAPI } from "./api/core/OpenAPI";
import { LogsService } from "./api/services/LogsService";

// OpenAPI.BASE = "https://localhost:7053";
//OpenAPI.BASE = import.meta.env.VITE_API_BASE || "";
OpenAPI.BASE = import.meta.env.VITE_API_BASE || "";
console.log("API BASE URL:", OpenAPI.BASE);

type Filters = {
  sourceContext?: string;
  workItemId?: number;
  revision?: number;
  employee?: string;
  limit: number;
  offset: number;
};

function useDebounced<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export default function App() {
  // UI state for filters + paging
  const [filters, setFilters] = useState<Filters>({
    sourceContext: "",
    workItemId: undefined,
    revision: undefined,
    employee: "",
    limit: 25,
    offset: 0,
  });

  // React Query: refetches when filters change
  const { data, error, isLoading, isFetching } = useQuery({
    queryKey: ["logs", filters],
    queryFn: () =>
      LogsService.getLogsQuery({
        offset: filters.offset,
        limit: filters.limit,
        sourceContext: blankToUndef(filters.sourceContext),
        workItemId: filters.workItemId,
        revision: filters.revision,
        employee: blankToUndef(filters.employee),
      }),
    placeholderData: (prev) => prev, // keep previous data while fetching
  });

  const rows = Array.isArray(data) ? data : [];
  const hasNext = rows.length === filters.limit;
  const start = filters.offset + 1;
  const end = filters.offset + rows.length;
  const page = Math.floor(filters.offset / filters.limit) + 1;

  // // Helpers to update form state
  // const setField = <K extends keyof Filters>(key: K, value: Filters[K]) =>
  //   setFilters((s) => ({ ...s, [key]: value }));

  // Pagination handlers
  const nextPage = () =>
    setFilters((s) => ({ ...s, offset: s.offset + s.limit }));
  const prevPage = () =>
    setFilters((s) => ({ ...s, offset: Math.max(0, s.offset - s.limit) }));

  // // When submitting filters, reset offset to 0
  // const applyFilters = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setFilters((s) => ({ ...s, offset: 0 }));
  // };

  // local states for text inputs
  const [sourceContextRaw, setSourceContextRaw] = useState(
    filters.sourceContext ?? ""
  );
  const [employeeRaw, setEmployeeRaw] = useState(filters.employee ?? "");

  // debounced values
  const sourceContextDeb = useDebounced(sourceContextRaw, 300);
  const employeeDeb = useDebounced(employeeRaw, 300);

  // whenever debounced text changes, update filters + reset offset
  useEffect(() => {
    setFilters((s) => ({ ...s, sourceContext: sourceContextDeb, offset: 0 }));
  }, [sourceContextDeb]);

  useEffect(() => {
    setFilters((s) => ({ ...s, employee: employeeDeb, offset: 0 }));
  }, [employeeDeb]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Milestones Admin — Logs</h1>
      {/* Filter form */}
      // ...inside your component render, replace the <form>...</form> block
      with:
      <div className="grid gap-3 md:grid-cols-6">
        <Input
          label="Source Context"
          value={sourceContextRaw}
          onChange={(v) => setSourceContextRaw(v)}
        />
        <Input
          label="Work Item Id"
          type="number"
          value={filters.workItemId?.toString() ?? ""}
          onChange={(v) =>
            setFilters((s) => ({
              ...s,
              workItemId: toNumOrUndef(v),
              offset: 0,
            }))
          }
        />
        <Input
          label="Revision"
          type="number"
          value={filters.revision?.toString() ?? ""}
          onChange={(v) =>
            setFilters((s) => ({ ...s, revision: toNumOrUndef(v), offset: 0 }))
          }
        />
        <Input
          label="Employee"
          value={employeeRaw}
          onChange={(v) => setEmployeeRaw(v)}
        />
        <Select
          label="Limit"
          value={filters.limit.toString()}
          options={["10", "25", "50", "100"]}
          onChange={(v) =>
            setFilters((s) => ({ ...s, limit: parseInt(v, 10), offset: 0 }))
          }
        />
        <div className="flex items-end">
          <button
            className="h-10 rounded border px-4 text-sm font-medium hover:bg-gray-50"
            onClick={() => {
              setSourceContextRaw("");
              setEmployeeRaw("");
              setFilters({
                sourceContext: "",
                workItemId: undefined,
                revision: undefined,
                employee: "",
                limit: 25,
                offset: 0,
              });
            }}
          >
            Reset
          </button>
        </div>
      </div>
      {/* Paging controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          onClick={prevPage}
          disabled={filters.offset === 0 || isFetching}
        >
          ◀ Prev
        </button>

        <span className="text-sm">
          Page <b>{page}</b> • Showing <b>{rows.length ? start : 0}</b>–
          <b>{end}</b>
        </span>

        <button
          className="rounded border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          onClick={nextPage}
          disabled={!hasNext || isFetching}
        >
          Next ▶
        </button>

        {/* Go to page */}
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const input = form.elements.namedItem("pg") as HTMLInputElement;
            const pg = Math.max(1, parseInt(input.value || "1", 10));
            const newOffset = (pg - 1) * filters.limit;
            setFilters((s) => ({ ...s, offset: newOffset }));
          }}
        >
          <label className="text-sm">Go to page:</label>
          <input
            name="pg"
            type="number"
            min={1}
            defaultValue={page}
            className="h-8 w-20 rounded border px-2 text-sm"
          />
          <button
            type="submit"
            className="h-8 rounded border px-3 text-sm hover:bg-gray-50"
          >
            Go
          </button>
        </form>

        {/* Refresh & Reset */}
        <button
          className="rounded border px-3 py-1 text-sm hover:bg-gray-50"
          onClick={() => {
            // Triggers React Query refetch without changing filters
            // (by resetting the same state object reference)
            setFilters((s) => ({ ...s }));
          }}
        >
          Refresh
        </button>

        <button
          className="rounded border px-3 py-1 text-sm hover:bg-gray-50"
          onClick={() =>
            setFilters({
              sourceContext: "",
              workItemId: undefined,
              revision: undefined,
              employee: "",
              limit: 25,
              offset: 0,
            })
          }
        >
          Reset
        </button>

        {isFetching && <span className="text-sm italic">Fetching…</span>}
      </div>
      {/* Table */}
      {isLoading && <div>Loading…</div>}
      {error && (
        <div className="rounded border px-3 py-2 text-red-700 border-red-300 bg-red-50">
          Error: {(error as Error).message}
        </div>
      )}
      {!isLoading && !error && rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded">
            <thead className="bg-gray-50">
              <tr>
                <Th>Time</Th>
                <Th>Level</Th>
                <Th>Source</Th>
                <Th>Message</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l: any, idx: number) => (
                <tr key={idx} className="odd:bg-white even:bg-gray-50">
                  <Td>{formatTime(l.timestamp)}</Td>
                  <Td>
                    <span className="rounded px-2 py-0.5 text-xs font-semibold border">
                      {l.level}
                    </span>
                  </Td>
                  <Td>{l.sourceContext ?? ""}</Td>
                  <Td>
                    <div className="max-w-[60ch] break-words">{l.message}</div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!isLoading && !error && !Array.isArray(data) && (
        <pre className="rounded border px-3 py-2 overflow-auto text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

/* ---------------- helpers & tiny UI bits ---------------- */

function blankToUndef(s?: string) {
  const t = (s ?? "").trim();
  return t.length ? t : undefined;
}
function toNumOrUndef(v: string) {
  const n = parseInt(v, 10);
  return isNaN(n) ? undefined : n;
}
function formatTime(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value);
  return d.toLocaleString();
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-3 py-2 text-left text-sm font-medium text-gray-700 border-b">
      {children}
    </th>
  );
}
function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-3 py-2 align-top border-b">{children}</td>;
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs text-gray-600">{label}</span>
      <input
        type={type}
        className="h-10 rounded border px-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs text-gray-600">{label}</span>
      <select
        className="h-10 rounded border px-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
