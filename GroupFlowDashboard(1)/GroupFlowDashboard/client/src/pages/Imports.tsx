import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Modal from "@/components/Modal";

export default function Imports() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [previewData] = useState([
    { id: 1, name: "Group Alpha", size: "50", email: "alpha@example.com" },
    { id: 2, name: "Group Beta", size: "75", email: "beta@example.com" },
    { id: 3, name: "Group Gamma", size: "100", email: "gamma@example.com" },
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "text/csv") {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setShowSuccess(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-foreground mb-6">CSV Import</h2>

      <div className="bg-card rounded-lg shadow-md border border-card-border p-6 mb-6">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            isDragging 
              ? "border-primary bg-primary/5" 
              : "border-border hover:border-primary/50"
          }`}
          data-testid="drop-zone"
        >
          <ArrowUpTrayIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">
            {file ? file.name : "Drag and drop your CSV file here"}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            or click to browse
          </p>
          <input
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            data-testid="input-file"
          />
          <label htmlFor="file-upload">
            <Button variant="outline" asChild>
              <span>Choose File</span>
            </Button>
          </label>
        </div>
      </div>

      {file && (
        <div className="bg-card rounded-lg shadow-md border border-card-border overflow-hidden mb-6">
          <div className="p-6 border-b border-card-border">
            <h3 className="text-xl font-semibold text-card-foreground">Preview</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Name
                  </th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Size
                  </th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider p-4">
                    Email
                  </th>
                </tr>
              </thead>
              <tbody>
                {previewData.map((row) => (
                  <tr key={row.id} className="border-b border-card-border">
                    <td className="p-4 text-sm text-card-foreground">{row.name}</td>
                    <td className="p-4 text-sm text-muted-foreground">{row.size}</td>
                    <td className="p-4 text-sm text-muted-foreground">{row.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {file && !isProcessing && (
        <Button 
          onClick={handleProcess} 
          className="w-full md:w-auto"
          data-testid="button-process"
        >
          Process Import
        </Button>
      )}

      {isProcessing && (
        <div className="bg-card rounded-lg shadow-md border border-card-border p-6">
          <p className="text-sm font-medium text-foreground mb-2">Processing...</p>
          <Progress value={progress} className="w-full" />
          <p className="text-xs text-muted-foreground mt-2">{progress}% complete</p>
        </div>
      )}

      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)} type="success">
        <p className="text-center">Successfully imported {previewData.length} records!</p>
      </Modal>
    </motion.div>
  );
}
