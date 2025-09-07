
import PropTypes from "prop-types";

const exportToCSV = (data, filename = "export.csv") => {
  if (!data || data.length === 0) {
    alert("No data available to export");
    return;
  }
  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(","), // header row
    ...data.map(row =>
      headers.map(field => JSON.stringify(row[field] ?? "")).join(",")
    ),
  ];
  const csvContent = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(csvContent);
  const a = document.createElement("a");
  a.setAttribute("hidden", "");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const ExportButtons = ({ data, fileName }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex justify-end gap-2 mb-4 pr-5">
      <button
        onClick={() => exportToCSV(data, fileName)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Export CSV
      </button>
      <button
        onClick={handlePrint}
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Print
      </button>
    </div>
  );
};

ExportButtons.propTypes = {
  data: PropTypes.array.isRequired,
  fileName: PropTypes.string,
};

export default ExportButtons;
