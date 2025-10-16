import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Reports() {
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState({
    startDate: "2025-10-10",
    endDate: "2025-10-15",
  });

  const logs = [
    { id: 1, activity: "Group 'TechHub' registered", date: "2025-10-15", time: "14:30", status: "success", user: "Admin" },
    { id: 2, activity: "CSV import completed", date: "2025-10-15", time: "13:45", status: "success", user: "Admin" },
    { id: 3, activity: "Vendor 'SupplyCo' profile updated", date: "2025-10-14", time: "16:20", status: "info", user: "SupplyCo" },
    { id: 4, activity: "Failed login attempt", date: "2025-10-14", time: "11:15", status: "warning", user: "Unknown" },
    { id: 5, activity: "Group 'DesignCrew' created", date: "2025-10-13", time: "09:00", status: "success", user: "Admin" },
    { id: 6, activity: "Vendor registration approved", date: "2025-10-12", time: "15:30", status: "success", user: "Admin" },
    { id: 7, activity: "System backup completed", date: "2025-10-11", time: "03:00", status: "success", user: "System" },
    { id: 8, activity: "Group settings modified", date: "2025-10-10", time: "10:45", status: "info", user: "TechHub Admin" },
  ];

  const handleExport = (format: string) => {
    toast({
      title: "Export Started",
      description: `Downloading ${format.toUpperCase()} file...`,
    });
    console.log(`Exporting as ${format}...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-foreground mb-6">Reports & Logs</h2>

      <div className="bg-card rounded-lg shadow-md border border-card-border p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-1">
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              data-testid="input-start-date"
            />
          </div>
          <div className="md:col-span-1">
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              data-testid="input-end-date"
            />
          </div>
          <div className="md:col-span-2 flex items-end gap-2">
            <Button 
              onClick={() => handleExport('csv')} 
              variant="outline"
              data-testid="button-export-csv"
            >
              Export CSV
            </Button>
            <Button 
              onClick={() => handleExport('pdf')} 
              variant="outline"
              data-testid="button-export-pdf"
            >
              Export PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg shadow-md border border-card-border overflow-hidden">
        <div className="p-6 border-b border-card-border">
          <h3 className="text-xl font-semibold text-card-foreground">Activity Timeline</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                  Date & Time
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                  Activity
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                  User
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr 
                  key={log.id} 
                  className="border-b border-card-border hover-elevate"
                  data-testid={`log-row-${log.id}`}
                >
                  <td className="p-4 text-sm text-muted-foreground whitespace-nowrap">
                    {log.date} {log.time}
                  </td>
                  <td className="p-4 text-sm text-card-foreground">{log.activity}</td>
                  <td className="p-4 text-sm text-muted-foreground">{log.user}</td>
                  <td className="p-4">
                    <span 
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        log.status === "success" 
                          ? "bg-chart-2/10 text-chart-2" 
                          : log.status === "warning"
                          ? "bg-chart-4/10 text-chart-4"
                          : "bg-chart-3/10 text-chart-3"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
