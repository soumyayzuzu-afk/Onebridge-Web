import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "billing">("profile");
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john@onebridge.com",
    organization: "Onebridge Inc.",
  });
  const [securityData, setSecurityData] = useState({
    currentPin: "",
    newPin: "",
    confirmPin: "",
  });

  const handleProfileSave = () => {
    toast({
      title: "Success",
      description: "Profile updated successfully!",
    });
  };

  const handleSecuritySave = () => {
    if (securityData.newPin !== securityData.confirmPin) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "PINs do not match",
      });
      return;
    }
    toast({
      title: "Success",
      description: "Security settings updated!",
    });
    setSecurityData({ currentPin: "", newPin: "", confirmPin: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-foreground mb-6">Settings</h2>

      <div className="border-b border-border mb-6">
        <div className="flex gap-4">
          {[
            { id: "profile", label: "Profile" },
            { id: "security", label: "Security" },
            { id: "billing", label: "Billing" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              data-testid={`tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "profile" && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-lg shadow-md border border-card-border p-6 space-y-4"
        >
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              data-testid="input-name"
            />
          </div>
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              data-testid="input-email"
            />
          </div>
          <div>
            <Label htmlFor="organization">Organization</Label>
            <Input
              id="organization"
              value={profileData.organization}
              onChange={(e) => setProfileData({ ...profileData, organization: e.target.value })}
              data-testid="input-organization"
            />
          </div>
          <Button onClick={handleProfileSave} data-testid="button-save-profile">
            Save Changes
          </Button>
        </motion.div>
      )}

      {activeTab === "security" && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-lg shadow-md border border-card-border p-6 space-y-4"
        >
          <div>
            <Label htmlFor="currentPin">Current PIN</Label>
            <Input
              id="currentPin"
              type="password"
              value={securityData.currentPin}
              onChange={(e) => setSecurityData({ ...securityData, currentPin: e.target.value })}
              data-testid="input-current-pin"
            />
          </div>
          <div>
            <Label htmlFor="newPin">New PIN</Label>
            <Input
              id="newPin"
              type="password"
              value={securityData.newPin}
              onChange={(e) => setSecurityData({ ...securityData, newPin: e.target.value })}
              data-testid="input-new-pin"
            />
          </div>
          <div>
            <Label htmlFor="confirmPin">Confirm New PIN</Label>
            <Input
              id="confirmPin"
              type="password"
              value={securityData.confirmPin}
              onChange={(e) => setSecurityData({ ...securityData, confirmPin: e.target.value })}
              data-testid="input-confirm-pin"
            />
          </div>
          <Button onClick={handleSecuritySave} data-testid="button-save-security">
            Update PIN
          </Button>
        </motion.div>
      )}

      {activeTab === "billing" && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-lg shadow-md border border-card-border p-6"
        >
          <h3 className="text-xl font-semibold text-card-foreground mb-4">Billing Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-1">Current Plan</p>
              <p className="text-2xl font-bold text-foreground">Professional</p>
              <p className="text-sm text-muted-foreground mt-2">$49/month</p>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-1">Next Billing Date</p>
              <p className="text-2xl font-bold text-foreground">Nov 15, 2025</p>
              <p className="text-sm text-muted-foreground mt-2">Auto-renewal enabled</p>
            </div>
          </div>
          <Button variant="outline" className="mt-6" data-testid="button-manage-billing">
            Manage Billing
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
