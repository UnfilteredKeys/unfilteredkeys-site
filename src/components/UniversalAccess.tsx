import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Accessibility, X } from "lucide-react";
import { Dialog, DialogDescription, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Switch } from "./ui/switch";

const ACCESS_CLASSES = ["ua-large-text", "ua-high-contrast"];

const UniversalAccess = () => {
  const [largerText, setLargerText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("ua-large-text", largerText);
    document.documentElement.classList.toggle("ua-high-contrast", highContrast);
  }, [largerText, highContrast]);

  useEffect(() => () => {
    document.documentElement.classList.remove(...ACCESS_CLASSES);
  }, []);

  const reset = () => {
    setLargerText(false);
    setHighContrast(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="ua-trigger" aria-label="Accessibility options" title="Accessibility options">
          <Accessibility size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="ua-overlay" />
        <DialogPrimitive.Content className="ua-dialog">
          <div>
            <DialogTitle className="ua-dialog__title">Accessibility options</DialogTitle>
            <DialogDescription className="ua-dialog__description">
              Make this site easier to read. These settings apply to this visit only.
            </DialogDescription>
          </div>

          <div className="ua-options">
            <div className="ua-option">
              <div className="ua-option__copy">
                <span id="ua-larger-text-label" className="ua-option__label">Larger text</span>
                <p id="ua-larger-text-description">Increase the size of page text and form controls.</p>
              </div>
              <Switch
                id="ua-larger-text"
                className="ua-switch"
                checked={largerText}
                onCheckedChange={setLargerText}
                aria-labelledby="ua-larger-text-label"
                aria-describedby="ua-larger-text-description"
              />
            </div>
            <div className="ua-option">
              <div className="ua-option__copy">
                <span id="ua-high-contrast-label" className="ua-option__label">High contrast</span>
                <p id="ua-high-contrast-description">Strengthen text, border and control contrast.</p>
              </div>
              <Switch
                id="ua-high-contrast"
                className="ua-switch"
                checked={highContrast}
                onCheckedChange={setHighContrast}
                aria-labelledby="ua-high-contrast-label"
                aria-describedby="ua-high-contrast-description"
              />
            </div>
          </div>

          <div className="ua-dialog__footer">
            <button type="button" className="ua-reset" onClick={reset} disabled={!largerText && !highContrast}>
              Reset options
            </button>
          </div>

          <DialogPrimitive.Close className="ua-dialog-close">
            <X size={20} aria-hidden="true" />
            <span className="sr-only">Close accessibility options</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
};

export default UniversalAccess;
