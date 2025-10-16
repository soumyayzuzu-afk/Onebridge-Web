import { motion } from "framer-motion";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  progressValue?: number;
  children?: React.ReactNode;
}

export default function KPICard({ title, value, change, trend, progressValue, children }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-lg shadow-md p-6 border border-card-border"
      data-testid={`kpi-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      <div className="flex items-end justify-between mb-3">
        <p className="text-3xl lg:text-4xl font-bold text-card-foreground" data-testid={`kpi-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </p>
        {change && (
          <div className={`flex items-center gap-1 text-sm font-medium ${
            trend === "up" ? "text-chart-2" : "text-destructive"
          }`}>
            {trend === "up" ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
            <span>{change}</span>
          </div>
        )}
      </div>
      
      {progressValue !== undefined && (
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressValue}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      )}
      
      {children}
    </motion.div>
  );
}
