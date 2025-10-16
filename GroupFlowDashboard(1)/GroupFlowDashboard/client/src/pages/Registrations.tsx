import { useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Modal from "@/components/Modal";

export default function Registrations() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [showQR, setShowQR] = useState(false);
  const [formData, setFormData] = useState({
    groupName: "",
    size: "",
    cac: "",
    domain: "",
    pin: "",
    contactEmail: "",
    tags: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.groupName || !formData.contactEmail) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields",
      });
      return;
    }

    const generatedData = {
      ...formData,
      cac: formData.cac || Math.floor(10000 + Math.random() * 90000).toString(),
      domain: formData.domain || `${formData.groupName.toLowerCase().replace(/\s+/g, '')}.onebridge.com`,
      pin: formData.pin || Math.floor(100000 + Math.random() * 900000).toString(),
    };

    setFormData(generatedData);
    setShowQR(true);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="groupName">Group Name *</Label>
              <Input
                id="groupName"
                value={formData.groupName}
                onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                data-testid="input-group-name"
              />
            </div>
            <div>
              <Label htmlFor="size">Group Size</Label>
              <Input
                id="size"
                type="number"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                data-testid="input-group-size"
              />
            </div>
            <div>
              <Label htmlFor="contactEmail">Contact Email *</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                data-testid="input-contact-email"
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="cac">CAC Number (Optional)</Label>
              <Input
                id="cac"
                value={formData.cac}
                onChange={(e) => setFormData({ ...formData, cac: e.target.value })}
                placeholder="Auto-generated if left empty"
                data-testid="input-cac"
              />
            </div>
            <div>
              <Label htmlFor="domain">Custom Domain (Optional)</Label>
              <Input
                id="domain"
                value={formData.domain}
                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                placeholder="Auto-generated if left empty"
                data-testid="input-domain"
              />
            </div>
            <div>
              <Label htmlFor="tags">Tags (comma-separated)</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="e.g., Tech, Community, Education"
                data-testid="input-tags"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-foreground mb-6">New Group Registration</h2>

        <div className="flex justify-between mb-8">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {s}
              </div>
              {s < 2 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step > s ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-md border border-card-border p-6 space-y-6">
          {renderStep()}

          <div className="flex gap-2">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
                data-testid="button-previous"
              >
                Previous
              </Button>
            )}
            {step < 2 ? (
              <Button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex-1"
                data-testid="button-next"
              >
                Next
              </Button>
            ) : (
              <Button type="submit" className="flex-1" data-testid="button-submit-registration">
                Create Group
              </Button>
            )}
          </div>
        </form>
      </motion.div>

      <Modal isOpen={showQR} onClose={() => setShowQR(false)} type="success">
        <div className="text-center space-y-4">
          <p className="text-lg font-semibold">Group Created Successfully!</p>
          <div className="bg-background p-4 rounded-lg inline-block">
            <QRCodeSVG 
              value={JSON.stringify({
                name: formData.groupName,
                cac: formData.cac,
                domain: formData.domain,
                pin: formData.pin,
              })} 
              size={200}
            />
          </div>
          <div className="space-y-1 text-sm text-left bg-muted p-4 rounded-lg">
            <p><strong>CAC:</strong> {formData.cac}</p>
            <p><strong>Domain:</strong> {formData.domain}</p>
            <p><strong>PIN:</strong> {formData.pin}</p>
          </div>
          <Button onClick={() => setShowQR(false)} className="w-full" data-testid="button-close-qr">
            Done
          </Button>
        </div>
      </Modal>
    </div>
  );
}
