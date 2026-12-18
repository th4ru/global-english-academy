"use client";

import { Printer } from "@/components/icons";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-outline btn-sm no-print">
      <Printer className="h-4 w-4" />
      Print or save as PDF
    </button>
  );
}
