import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

type SortKey = "name" | "group" | "status" | "lastActive";

export default function Vendors() {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const vendors = [
    { id: 1, name: "SupplyCo", group: "TechHub", status: "active", lastActive: "2025-10-15" },
    { id: 2, name: "TechVendor", group: "DesignCrew", status: "active", lastActive: "2025-10-14" },
    { id: 3, name: "ServicePro", group: "TechHub", status: "inactive", lastActive: "2025-10-10" },
    { id: 4, name: "DataFlow Inc", group: "FinanceGroup", status: "active", lastActive: "2025-10-15" },
    { id: 5, name: "CloudSystems", group: "TechHub", status: "pending", lastActive: "2025-10-12" },
  ];

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const filteredVendors = vendors
    .filter(v => filterStatus === "all" || v.status === filterStatus)
    .sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      const order = sortOrder === "asc" ? 1 : -1;
      return aVal > bVal ? order : -order;
    });

  const SortIcon = ({ columnKey }: { columnKey: SortKey }) => {
    if (sortKey !== columnKey) return null;
    return sortOrder === "asc" ? 
      <ChevronUpIcon className="h-4 w-4 inline ml-1" /> : 
      <ChevronDownIcon className="h-4 w-4 inline ml-1" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-foreground mb-6">Vendor Management</h2>

      <div className="bg-card rounded-lg shadow-md border border-card-border overflow-hidden">
        <div className="p-6 border-b border-card-border">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filterStatus === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover-elevate"
              }`}
              data-testid="filter-all"
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus("active")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filterStatus === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover-elevate"
              }`}
              data-testid="filter-active"
            >
              Active
            </button>
            <button
              onClick={() => setFilterStatus("inactive")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filterStatus === "inactive" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover-elevate"
              }`}
              data-testid="filter-inactive"
            >
              Inactive
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th 
                  className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4 cursor-pointer hover-elevate"
                  onClick={() => handleSort("name")}
                  data-testid="sort-name"
                >
                  Vendor Name <SortIcon columnKey="name" />
                </th>
                <th 
                  className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4 cursor-pointer hover-elevate"
                  onClick={() => handleSort("group")}
                  data-testid="sort-group"
                >
                  Group <SortIcon columnKey="group" />
                </th>
                <th 
                  className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4 cursor-pointer hover-elevate"
                  onClick={() => handleSort("status")}
                  data-testid="sort-status"
                >
                  Status <SortIcon columnKey="status" />
                </th>
                <th 
                  className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4 cursor-pointer hover-elevate"
                  onClick={() => handleSort("lastActive")}
                  data-testid="sort-last-active"
                >
                  Last Active <SortIcon columnKey="lastActive" />
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor) => (
                <tr 
                  key={vendor.id} 
                  className="border-b border-card-border hover-elevate"
                  data-testid={`vendor-row-${vendor.id}`}
                >
                  <td className="p-4 text-sm font-medium text-card-foreground">{vendor.name}</td>
                  <td className="p-4 text-sm text-muted-foreground">{vendor.group}</td>
                  <td className="p-4">
                    <span 
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        vendor.status === "active" 
                          ? "bg-chart-2/10 text-chart-2" 
                          : vendor.status === "inactive"
                          ? "bg-muted text-muted-foreground"
                          : "bg-chart-4/10 text-chart-4"
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full mr-1.5 ${
                        vendor.status === "active" 
                          ? "bg-chart-2" 
                          : vendor.status === "inactive"
                          ? "bg-muted-foreground"
                          : "bg-chart-4"
                      }`} />
                      {vendor.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{vendor.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
