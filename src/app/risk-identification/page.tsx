import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const risks = [
  {
    id: "RISK-001",
    title: "Data Breach",
    category: "Operational",
    priority: "High",
    status: "Open",
  },
  {
    id: "RISK-002",
    title: "Market Fluctuation",
    category: "Financial",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "RISK-003",
    title: "Regulatory Changes",
    category: "Compliance",
    priority: "High",
    status: "Open",
  },
  {
    id: "RISK-004",
    title: "Supplier Failure",
    category: "Operational",
    priority: "Low",
    status: "Closed",
  },
];

export default function RiskIdentification() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Risk Identification</h1>
      <Table>
        <TableCaption>A list of identified risks.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {risks.map((risk) => (
            <TableRow key={risk.id}>
              <TableCell>{risk.id}</TableCell>
              <TableCell>{risk.title}</TableCell>
              <TableCell>{risk.category}</TableCell>
              <TableCell>{risk.priority}</TableCell>
              <TableCell>{risk.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
