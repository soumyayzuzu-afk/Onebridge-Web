import { HomeIcon, ClipboardDocumentListIcon, BuildingStorefrontIcon, DocumentChartBarIcon, ArrowUpTrayIcon, Cog6ToothIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { path: "/dashboard", label: "Dashboard", icon: HomeIcon },
  { path: "/registrations", label: "Registrations", icon: ClipboardDocumentListIcon },
  { path: "/vendors", label: "Vendors", icon: BuildingStorefrontIcon },
  { path: "/reports", label: "Reports & Logs", icon: DocumentChartBarIcon },
  { path: "/imports", label: "Imports", icon: ArrowUpTrayIcon },
  { path: "/settings", label: "Settings", icon: Cog6ToothIcon },
];

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const [location] = useLocation();

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      <aside 
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between p-4 md:hidden">
          <h2 className="font-semibold text-sidebar-foreground">Menu</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </Button>
        </div>
        
        <nav className="px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <a 
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    isActive 
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-sidebar-primary' 
                      : 'text-sidebar-foreground hover-elevate'
                  }`}
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </a>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
