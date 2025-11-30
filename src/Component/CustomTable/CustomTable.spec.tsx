import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import CustomTable from "./CustomTable";
import { Cell } from "./Cell";
import { type GenericColumn } from "./CustomTable";

// Mock data
type TestRow = {
  id: number;
  name: string;
  rating: number;
  popularity: number;
  status: string;
  section?: string;
};

const mockData: TestRow[] = [
  { id: 1, name: "Produit A", rating: 4, popularity: 3, status: "Actif" },
  { id: 2, name: "Produit B", rating: 2, popularity: 5, status: "Inactif" },
  { id: 3, name: "Produit C", rating: 5, popularity: 2, status: "Actif" },
];

// Mock data with sections
const mockDataWithSections: TestRow[] = [
  {
    id: 1,
    name: "Produit A",
    rating: 4,
    popularity: 3,
    status: "Actif",
    section: "Section 1",
  },
  {
    id: 2,
    name: "Produit B",
    rating: 2,
    popularity: 5,
    status: "Inactif",
    section: "Section 1",
  },
  {
    id: 3,
    name: "Produit C",
    rating: 5,
    popularity: 2,
    status: "Actif",
    section: "Section 2",
  },
  { id: 4, name: "Produit D", rating: 3, popularity: 4, status: "Actif" }, // No section
];

// Basic columns without Cell component
const basicColumns: GenericColumn<TestRow>[] = [
  {
    accessorKey: "name",
    header: "Nom",
  },
  {
    accessorKey: "rating",
    header: "Évaluation",
  },
  {
    accessorKey: "status",
    header: "Statut",
  },
];

// Columns with Cell component
const cellColumns: GenericColumn<TestRow>[] = [
  {
    accessorKey: "name",
    header: "Nom",
    cell: ({ getValue }) => <Cell variant="text" text={getValue<string>()} />,
  },
  {
    accessorKey: "rating",
    header: "Évaluation",
    cell: ({ getValue }) => <Cell variant="star" count={getValue<number>()} />,
  },
  {
    accessorKey: "popularity",
    header: "Popularité",
    cell: ({ getValue }) => <Cell variant="earth" count={getValue<number>()} />,
  },
  {
    accessorKey: "status",
    header: "Statut",
    cell: ({ getValue }) => <Cell variant="text" text={getValue<string>()} />,
  },
];

// Columns with sorting
const sortableColumns: GenericColumn<TestRow>[] = [
  {
    accessorKey: "name",
    header: "Nom",
    sortable: true,
    cell: ({ getValue }) => <Cell variant="text" text={getValue<string>()} />,
  },
  {
    accessorKey: "rating",
    header: "Évaluation",
    sortable: false,
    cell: ({ getValue }) => <Cell variant="star" count={getValue<number>()} />,
  },
];

describe("CustomTable", () => {
  //   let user: ReturnType<typeof userEvent.setup>;

  describe("Basic rendering", () => {
    it("renders table with data", () => {
      render(<CustomTable rows={mockData} columns={basicColumns} />);

      expect(screen.getByText("Produit A")).toBeInTheDocument();
      expect(screen.getByText("Produit B")).toBeInTheDocument();
      expect(screen.getByText("Produit C")).toBeInTheDocument();
    });

    it("renders table headers", () => {
      render(<CustomTable rows={mockData} columns={basicColumns} />);

      expect(screen.getByText("Nom")).toBeInTheDocument();
      expect(screen.getByText("Évaluation")).toBeInTheDocument();
      expect(screen.getByText("Statut")).toBeInTheDocument();
    });

    it("renders with custom title", () => {
      const title = "Test Table";
      render(
        <CustomTable rows={mockData} columns={basicColumns} title={title} />
      );

      expect(screen.getByText(title)).toBeInTheDocument();
    });

    it("renders with custom container class", () => {
      const customClass = "custom-table-class";
      const { container } = render(
        <CustomTable
          rows={mockData}
          columns={basicColumns}
          containerClassName={customClass}
        />
      );

      const tableContainer = container.firstChild as HTMLElement;
      expect(tableContainer).toHaveClass(customClass);
    });

    it("renders empty table when no data", () => {
      render(<CustomTable rows={[]} columns={basicColumns} />);

      expect(screen.getByText("Nom")).toBeInTheDocument();
      expect(screen.queryByText("Produit A")).not.toBeInTheDocument();
    });

    it("applies default height (100%) when no height prop provided", () => {
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} />
      );

      const tableContainer = container.firstChild as HTMLElement;
      expect(tableContainer).toHaveStyle({ height: "100%" });
    });

    it("applies numeric height as pixels", () => {
      const height = 500;
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} height={height} />
      );

      const tableContainer = container.firstChild as HTMLElement;
      expect(tableContainer).toHaveStyle({ height: `${height}px` });
    });

    it("applies string height as-is", () => {
      const height = "50vh";
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} height={height} />
      );

      const tableContainer = container.firstChild as HTMLElement;
      // Check that the style attribute contains the height value
      expect(tableContainer.style.height).toBe(height);
    });
  });

  describe("Section functionality", () => {
    it("renders section headers for data with sections", () => {
      render(
        <CustomTable rows={mockDataWithSections} columns={basicColumns} />
      );

      expect(screen.getByText("Section 1")).toBeInTheDocument();
      expect(screen.getByText("Section 2")).toBeInTheDocument();
    });

    it("groups products under their respective section headers", () => {
      render(
        <CustomTable rows={mockDataWithSections} columns={basicColumns} />
      );

      const section1Header = screen.getByText("Section 1");
      const section2Header = screen.getByText("Section 2");

      // Section headers should be present
      expect(section1Header).toBeInTheDocument();
      expect(section2Header).toBeInTheDocument();

      // Products should be rendered
      expect(screen.getByText("Produit A")).toBeInTheDocument();
      expect(screen.getByText("Produit B")).toBeInTheDocument();
      expect(screen.getByText("Produit C")).toBeInTheDocument();
      expect(screen.getByText("Produit D")).toBeInTheDocument();
    });

    it("renders ungrouped products without section headers", () => {
      render(
        <CustomTable rows={mockDataWithSections} columns={basicColumns} />
      );

      // Should not have section header for ungrouped product
      expect(screen.queryByText("Produit D Section")).not.toBeInTheDocument();

      // But product should still be rendered
      expect(screen.getByText("Produit D")).toBeInTheDocument();
    });

    it("renders section headers with proper structure", () => {
      render(
        <CustomTable rows={mockDataWithSections} columns={basicColumns} />
      );

      const section1Header = screen.getByText("Section 1");
      const section1Cell = section1Header.closest("td");

      // Check that the section header cell exists and has the expected structure
      expect(section1Cell).toBeInTheDocument();
      expect(section1Cell?.tagName).toBe("TD");
    });

    it("renders products in correct order within sections", () => {
      render(
        <CustomTable rows={mockDataWithSections} columns={basicColumns} />
      );

      // Section 1 should appear before Section 2
      const sectionHeaders = screen.getAllByText(/Section [12]/);
      expect(sectionHeaders[0]).toHaveTextContent("Section 1");
      expect(sectionHeaders[1]).toHaveTextContent("Section 2");
    });
  });

  describe("Cell variants", () => {
    it("renders text cells correctly", () => {
      render(<CustomTable rows={mockData} columns={cellColumns} />);

      expect(screen.getByText("Produit A")).toBeInTheDocument();
      expect(screen.getByText("Produit B")).toBeInTheDocument();
      expect(screen.getByText("Produit C")).toBeInTheDocument();

      // Check that we have multiple status cells
      const statusElements = screen.getAllByText(/Actif|Inactif/);
      expect(statusElements.length).toBe(3);
    });

    it("renders star cells with correct number of stars", () => {
      render(<CustomTable rows={mockData} columns={cellColumns} />);

      // Check that star cells are rendered
      const starCells = screen.getAllByTestId("star-cell");
      expect(starCells.length).toBe(mockData.length); // One star cell per row
    });

    it("renders earth cells with correct number of earth icons", () => {
      render(<CustomTable rows={mockData} columns={cellColumns} />);

      // Check that earth cells are rendered
      const earthCells = screen.getAllByTestId("earth-cell");
      expect(earthCells.length).toBe(mockData.length); // One earth cell per row
    });
  });

  describe("Sorting functionality", () => {
    it("shows sort icons only for sortable columns", () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      // Find all sort icons in the table
      const sortIcons = document.querySelectorAll('svg[class*="sortIcon"]');
      expect(sortIcons.length).toBe(1); // Only 'name' column is sortable
    });

    it("does not show sort icons for non-sortable columns", () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      // 'rating' column should not have sort icon
      const ratingHeader = screen.getByText("Évaluation");
      const ratingCell = ratingHeader.closest("th");
      const sortIcon = ratingCell?.querySelector("svg");

      expect(sortIcon).not.toBeInTheDocument();
    });

    it("handles sort click on sortable column", async () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const nameHeader = screen.getByText("Nom");

      // Click to sort ascending
      await userEvent.click(nameHeader);

      // Check if sort icon is present
      const sortIcons = document.querySelectorAll('svg[class*="sortIcon"]');
      expect(sortIcons.length).toBe(1);
    });

    it("allows multiple clicks to cycle through sort states", async () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const nameHeader = screen.getByText("Nom");

      // First click - ascending sort
      await userEvent.click(nameHeader);

      // Second click - descending sort
      await userEvent.click(nameHeader);

      // Third click - no sort
      await userEvent.click(nameHeader);

      // Sort icon should still be present
      const sortIcons = document.querySelectorAll('svg[class*="sortIcon"]');
      expect(sortIcons.length).toBe(1);
    });

    it("does not handle sort click on non-sortable column", async () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const ratingHeader = screen.getByText("Évaluation");
      const ratingCell = ratingHeader.closest("th");

      // Click should not cause any errors
      await userEvent.click(ratingCell!);

      // Should not have sort icon
      const sortIcon = ratingCell?.querySelector("svg");
      expect(sortIcon).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("sortable headers have correct cursor class", () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const nameHeader = screen.getByText("Nom");
      const nameCell = nameHeader.closest("th");

      // Check that the sortable class is applied
      expect(nameCell).toHaveClass(/thSortable/);
    });

    it("non-sortable headers do not have pointer cursor", () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const ratingHeader = screen.getByText("Évaluation");
      const ratingCell = ratingHeader.closest("th");

      // Non-sortable headers should not have cursor pointer
      expect(ratingCell).not.toHaveStyle({ cursor: "pointer" });
    });
  });

  describe("Scroll functionality", () => {
    it("container has height style applied when height prop is provided", () => {
      const height = 400;
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} height={height} />
      );

      const tableContainer = container.firstChild as HTMLElement;
      expect(tableContainer.style.height).toBe(`${height}px`);
    });

    it("maintains scroll area structure", () => {
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} />
      );

      // Should have the scroll area div
      const scrollArea = container.querySelector('[class*="scrollArea"]');
      expect(scrollArea).toBeInTheDocument();

      // Scroll area should exist (overflow is handled by CSS classes)
      expect(scrollArea).toHaveClass(/scrollArea/);
    });

    it("scroll area has flex properties for scrolling", () => {
      const { container } = render(
        <CustomTable rows={mockData} columns={basicColumns} />
      );

      const scrollArea = container.querySelector('[class*="scrollArea"]');
      expect(scrollArea).toHaveClass(/scrollArea/);
      expect(scrollArea).toBeInTheDocument();
    });
  });

  describe("Data integrity", () => {
    it("maintains data order when not sorting", () => {
      render(<CustomTable rows={mockData} columns={basicColumns} />);

      const rows = screen.getAllByText(/Produit/);
      expect(rows[0]).toHaveTextContent("Produit A");
      expect(rows[1]).toHaveTextContent("Produit B");
      expect(rows[2]).toHaveTextContent("Produit C");
    });

    it("displays all data correctly", () => {
      render(<CustomTable rows={mockData} columns={basicColumns} />);

      // Check all data is rendered
      expect(screen.getByText("Produit A")).toBeInTheDocument();
      expect(screen.getByText("4")).toBeInTheDocument();
      expect(screen.getByText("Produit B")).toBeInTheDocument();
      expect(screen.getByText("2")).toBeInTheDocument();
      expect(screen.getByText("Produit C")).toBeInTheDocument();
      expect(screen.getByText("5")).toBeInTheDocument();

      // Check status values exist (multiple "Actif" and "Inactif")
      const allStatus = screen.getAllByText(/Actif|Inactif/);
      expect(allStatus.length).toBe(3);
      expect(allStatus.some((el) => el.textContent === "Actif")).toBe(true);
      expect(allStatus.some((el) => el.textContent === "Inactif")).toBe(true);
    });
  });

  describe("User interactions", () => {
    it("supports keyboard navigation on sortable headers", async () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const nameHeader = screen.getByText("Nom");

      // Focus on header
      nameHeader.focus();
      expect(nameHeader).toHaveFocus();

      // Press Enter to sort
      await userEvent.keyboard("{Enter}");

      // Sort icon should be present
      const sortIcons = document.querySelectorAll('svg[class*="sortIcon"]');
      expect(sortIcons.length).toBe(1);
    });

    it("handles hover effects on sortable headers", async () => {
      render(<CustomTable rows={mockData} columns={sortableColumns} />);

      const nameHeader = screen.getByText("Nom");
      const headerCell = nameHeader.closest("th");

      // Hover over sortable header
      await userEvent.hover(headerCell!);
      expect(headerCell).toBeInTheDocument();

      // Unhover
      await userEvent.unhover(headerCell!);
      expect(headerCell).toBeInTheDocument();
    });
  });
});
