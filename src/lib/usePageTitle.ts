"use client";

import { useEffect } from "react";

const SUFFIX = "Athukorala Group (PVT) LTD.";

export function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | ${SUFFIX}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
