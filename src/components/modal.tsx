"use client";

import { X } from "./icons";
import { useEffect, useId, useRef, type ReactNode } from "react";

export function Modal({ title, subtitle, icon, onClose, children }: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);

  return (
    <dialog
      className="modal"
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={subtitle ? descriptionId : undefined}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.currentTarget !== event.target) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose();
      }}
    >
      <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
      {icon && <div className="modal-icon" aria-hidden="true">{icon}</div>}
      <h2 id={titleId}>{title}</h2>
      {subtitle && <p className="modal-description" id={descriptionId}>{subtitle}</p>}
      {children}
    </dialog>
  );
}
