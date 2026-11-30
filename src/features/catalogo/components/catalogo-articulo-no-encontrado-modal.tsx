"use client";

import { SearchX, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useDialogBackdropDismiss } from "@/hooks/use-dialog-backdrop-dismiss";

export function CatalogoArticuloNoEncontradoModal({
  onClose,
}: {
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropDismissProps = useDialogBackdropDismiss(onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="catalog-article-not-found-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      {...backdropDismissProps}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl border-0 bg-transparent p-0 text-foreground backdrop:bg-black/75"
    >
      <section className="flex min-h-[min(70vh,32rem)] flex-col rounded-card border border-border bg-surface p-5 shadow-2xl sm:p-8">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar mensaje"
            className="flex size-9 shrink-0 items-center justify-center rounded-button text-muted transition hover:bg-surface-raised hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
          <SearchX aria-hidden="true" className="size-10 shrink-0 text-muted" />
          <p
            id="catalog-article-not-found-title"
            className="max-w-xl text-base font-medium sm:text-lg"
          >
            No se encontró un artículo con el código detectado, intenta con otro
            código.
          </p>
        </div>
      </section>
    </dialog>
  );
}
