import React from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useState, useMemo } from "react";
import classNames from "classnames";
import styles from "./CustomTable.module.css";

// Simple sort icon component
const SortIcon = ({ direction }: { direction: "asc" | "desc" | null }) => (
  <svg
    className={classNames(styles.sortIcon, {
      [styles.sortIconAsc]: direction === "asc",
      [styles.sortIconDesc]: direction === "desc",
    })}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
    />
  </svg>
);

export type GenericRow<T> = {
  [P in keyof T]: T[P];
} & {
  section?: string;
};

export type GenericColumn<T> = ColumnDef<GenericRow<T>> & {
  sortable?: boolean;
};

export interface CustomTableProps<T> {
  rows: GenericRow<T>[];
  columns: GenericColumn<T>[];
  containerClassName?: string;
  title?: string;
  height?: string | number;
}

export default function CustomTable<T>({
  rows,
  columns,
  containerClassName,
  title,
  height = "100%",
}: CustomTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  // Group rows by section
  const groupedRows = useMemo(() => {
    const groups: Record<string, GenericRow<T>[]> = {};
    const ungrouped: GenericRow<T>[] = [];

    rows.forEach((row) => {
      if (row.section) {
        if (!groups[row.section]) {
          groups[row.section] = [];
        }
        groups[row.section].push(row);
      } else {
        ungrouped.push(row);
      }
    });

    return { groups, ungrouped };
  }, [rows]);

  const table = useReactTable({
    defaultColumn: {
      enableResizing: false,
      size: 200,
    },
    columns,
    data: rows,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  });

  return (
    <div
      className={classNames(styles.container, containerClassName)}
      style={{ height: typeof height === "number" ? `${height}px` : height }}
    >
      {title && (
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>{title}</h2>
        </div>
      )}

      <div className={styles.inner}>
        <div className={styles.scrollArea}>
          <table className={styles.table}>
            <thead className={styles.thead}>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header, idx) => {
                    const columnDef = header.column
                      .columnDef as GenericColumn<T>;
                    const isSortable = columnDef.sortable;
                    const sortDirection = header.column.getIsSorted();

                    return (
                      <th
                        key={header.id}
                        className={classNames(
                          styles.th,
                          idx === 0 ? styles.thLeft : styles.thRight,
                          isSortable && styles.thSortable
                        )}
                        style={{ width: header.getSize() }}
                        onClick={
                          isSortable
                            ? header.column.getToggleSortingHandler()
                            : undefined
                        }
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent:
                                idx === 0 ? "flex-start" : "flex-end",
                            }}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {isSortable && (
                              <SortIcon
                                direction={
                                  sortDirection === "asc"
                                    ? "asc"
                                    : sortDirection === "desc"
                                    ? "desc"
                                    : null
                                }
                              />
                            )}
                          </div>
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className={styles.tbody}>
              {/* Render sections with their products */}
              {Object.entries(groupedRows.groups).map(([sectionName]) => (
                <React.Fragment key={`section-group-${sectionName}`}>
                  {/* Section header */}
                  <tr
                    key={`section-${sectionName}`}
                    className={styles.sectionHeaderRow}
                  >
                    <td
                      colSpan={columns.length}
                      className={styles.sectionHeaderCell}
                    >
                      {sectionName}
                    </td>
                  </tr>

                  {/* Section products - using TanStack table rows */}
                  {table
                    .getRowModel()
                    .rows.filter((row) => row.original.section === sectionName)
                    .map((row) => (
                      <tr key={row.id} className={styles.tr}>
                        {row.getVisibleCells().map((cell, idx) => (
                          <td
                            key={cell.id}
                            className={classNames(
                              styles.td,
                              idx === 0 ? styles.tdLeft : styles.tdRight
                            )}
                            style={{ width: cell.column.getSize() }}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                </React.Fragment>
              ))}

              {/* Render ungrouped rows */}
              {table
                .getRowModel()
                .rows.filter((row) => !row.original.section)
                .map((row) => (
                  <tr key={row.id} className={styles.tr}>
                    {row.getVisibleCells().map((cell, idx) => (
                      <td
                        key={cell.id}
                        className={classNames(
                          styles.td,
                          idx === 0 ? styles.tdLeft : styles.tdRight
                        )}
                        style={{ width: cell.column.getSize() }}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
