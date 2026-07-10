"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "var(--surface)",
          color: "var(--foreground)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          fontSize: "0.875rem",
        },
        success: { iconTheme: { primary: "#2f9e58", secondary: "#fff" } },
        error: { iconTheme: { primary: "#c23b2f", secondary: "#fff" } },
      }}
    />
  );
}
