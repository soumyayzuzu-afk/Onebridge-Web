import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { PlusIcon, ArrowUpTrayIcon, CalendarIcon } from "@heroicons/react/24/outline";
import KPICard from "@/components/KPICard";
import MiniChart from "@/components/MiniChart";
import QuickActionCard from "@/components/QuickActionCard";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [kpiData, setKpiData] = useState({
    activeGroups: 1247,
    newRegistrations: 45,
    vendorLogins: 892,
  });

  const activityData = [
    { id: 1, activity: "New group 'TechHub' registered", date: "2025-10-15", status: "success" },
    { id: 2, activity: "Vendor 'SupplyCo' updated profile", date: "2025-10-15", status: "info" },
    { id: 3, activity: "Group 'DesignCrew' reached 100 members", date: "2025-10-14", status: "success" },
    { id: 4, activity: "CSV import completed - 25 records", date: "2025-10-14", status: "success" },
    { id: 5, activity: "Vendor 'TechVendor' login", date: "2025-10-13", status: "info" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setKpiData(prev => ({
        activeGroups: prev.activeGroups + Math.floor(Math.random() * 3),
        newRegistrations: prev.newRegistrations + Math.floor(Math.random() * 2),
        vendorLogins: prev.vendorLogins + Math.floor(Math.random() * 5),
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-foreground mb-6">Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <KPICard
            title="Active Groups"
            value={kpiData.activeGroups.toLocaleString()}
            change="5%"
            trend="up"
            progressValue={78}
          />
          <KPICard
            title="New Registrations"
            value={`+${kpiData.newRegistrations}`}
            change="12%"
            trend="up"
          >
            <MiniChart type="line" data={[30, 35, 40, 38, 42, 45, kpiData.newRegistrations]} />
          </KPICard>
          <KPICard
            title="Vendor Logins"
            value={kpiData.vendorLogins.toLocaleString()}
            change="3%"
            trend="up"
          >
            <MiniChart type="bar" data={[120, 150, 180, 220, 190, 210, kpiData.vendorLogins / 4]} />
          </KPICard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <QuickActionCard
            title="New Group Registration"
            icon={<PlusIcon className="h-8 w-8" />}
            buttonText="Create Group"
            onClick={() => setLocation('/registrations')}
          />
          <QuickActionCard
            title="Import Data"
            icon={<ArrowUpTrayIcon className="h-8 w-8" />}
            buttonText="Upload CSV"
            onClick={() => setLocation('/imports')}
            variant="secondary"
          />
          <QuickActionCard
            title="View Logs"
            icon={<CalendarIcon className="h-8 w-8" />}
            buttonText="Open Reports"
            onClick={() => setLocation('/reports')}
            variant="outline"
          />
        </div>

        <div className="bg-card rounded-lg shadow-md border border-card-border overflow-hidden">
          <div className="p-6 border-b border-card-border">
            <h3 className="text-xl font-semibold text-card-foreground">Recent Activity</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Activity
                  </th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Date
                  </th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {activityData.map((item) => (
                  <tr 
                    key={item.id} 
                    className="border-b border-card-border hover-elevate"
                    data-testid={`activity-row-${item.id}`}
                  >
                    <td className="p-4 text-sm text-card-foreground">{item.activity}</td>
                    <td className="p-4 text-sm text-muted-foreground">{item.date}</td>
                    <td className="p-4">
                      <span 
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.status === "success" 
                            ? "bg-chart-2/10 text-chart-2" 
                            : "bg-chart-3/10 text-chart-3"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
