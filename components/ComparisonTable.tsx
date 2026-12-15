import type { Comparison } from "@/data/comparisons";

export default function ComparisonTable({ comparison }: { comparison: Comparison }) {
  return (
    <div className="table-wrap">
      <table className="cmp-table">
        <caption className="sr-only">{comparison.title}</caption>
        <thead>
          <tr>
            <th scope="col">المقارنة</th>
            {comparison.columns.map((col) => (
              <th key={col} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, i) => (
                <td key={i} data-label={comparison.columns[i]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
