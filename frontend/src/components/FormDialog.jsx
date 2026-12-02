import React, { useEffect, useId, useRef } from "react";

export default function FormDialog({ title, onClose, children, compact = false }) {
  const dialog = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby={titleId}
      className={`dialog-surface m-auto max-h-[85vh] w-[92vw] border border-slate-400 bg-slate-50 shadow-xl ${compact ? "max-w-md rounded-lg p-6" : "max-w-xl rounded-xl p-5"}`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <h2 id={titleId} className={compact ? "mb-2 text-lg font-bold text-slate-900" : "mb-3 text-xl font-bold"}>{title}</h2>
      {children}
    </dialog>
  );
}
