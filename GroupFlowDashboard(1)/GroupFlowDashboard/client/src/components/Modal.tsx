import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  type?: "default" | "success" | "error";
  showClose?: boolean;
}

export default function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  type = "default",
  showClose = true 
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-background rounded-lg shadow-xl p-6 z-50"
            data-testid="modal"
          >
            {showClose && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4"
                onClick={onClose}
                data-testid="button-close-modal"
              >
                <XMarkIcon className="h-5 w-5" />
              </Button>
            )}

            {type === "success" && (
              <div className="flex flex-col items-center mb-4">
                <CheckCircleIcon className="h-16 w-16 text-chart-2 mb-2" />
                <h3 className="text-xl font-semibold text-foreground">Success!</h3>
              </div>
            )}

            {type === "error" && (
              <div className="flex flex-col items-center mb-4">
                <ExclamationCircleIcon className="h-16 w-16 text-destructive mb-2" />
                <h3 className="text-xl font-semibold text-foreground">Error</h3>
              </div>
            )}

            {title && type === "default" && (
              <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
            )}

            <div className="text-foreground">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
