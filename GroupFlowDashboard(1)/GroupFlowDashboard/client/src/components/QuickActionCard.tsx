import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface QuickActionCardProps {
  title: string;
  icon: React.ReactNode;
  buttonText: string;
  onClick: () => void;
  variant?: "default" | "secondary" | "outline";
}

export default function QuickActionCard({ 
  title, 
  icon, 
  buttonText, 
  onClick,
  variant = "default" 
}: QuickActionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-lg shadow-md p-6 border border-card-border flex flex-col items-center text-center gap-4"
      data-testid={`quick-action-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="text-primary">{icon}</div>
      <h3 className="text-base font-semibold text-card-foreground">{title}</h3>
      <Button 
        onClick={onClick} 
        variant={variant} 
        className="w-full"
        data-testid={`button-${buttonText.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {buttonText}
      </Button>
    </motion.div>
  );
}
