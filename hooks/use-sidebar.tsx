"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const SIDEBAR_STORAGE_KEY = "wsutech-sidebar-collapsed";

type SidebarContextValue = {
  collapsed: boolean;
  mobileOpen: boolean;
  accountOpen: boolean;
  coursesOpen: boolean;
  toggleCollapsed: () => void;
  setCollapsed: (value: boolean) => void;
  setMobileOpen: (value: boolean) => void;
  toggleMobileOpen: () => void;
  setAccountOpen: (value: boolean) => void;
  toggleAccountOpen: () => void;
  setCoursesOpen: (value: boolean) => void;
  toggleCoursesOpen: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsedState] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpenState] = useState(false);
  const [coursesOpen, setCoursesOpenState] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored === "true") {
      setCollapsedState(true);
    }
    setHydrated(true);
  }, []);

  const setCollapsed = useCallback((value: boolean) => {
    setCollapsedState(value);
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(value));
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsedState((prev) => {
      const next = !prev;
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  const toggleMobileOpen = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const setAccountOpen = useCallback((value: boolean) => {
    setAccountOpenState(value);
    if (value) {
      setCoursesOpenState(false);
    }
  }, []);

  const toggleAccountOpen = useCallback(() => {
    setAccountOpenState((prev) => {
      const next = !prev;
      if (next) {
        setCoursesOpenState(false);
      }
      return next;
    });
  }, []);

  const setCoursesOpen = useCallback((value: boolean) => {
    setCoursesOpenState(value);
    if (value) {
      setAccountOpenState(false);
    }
  }, []);

  const toggleCoursesOpen = useCallback(() => {
    setCoursesOpenState((prev) => {
      const next = !prev;
      if (next) {
        setAccountOpenState(false);
      }
      return next;
    });
  }, []);

  return (
    <SidebarContext.Provider
      value={{
        collapsed: hydrated ? collapsed : false,
        mobileOpen,
        accountOpen,
        coursesOpen,
        toggleCollapsed,
        setCollapsed,
        setMobileOpen,
        toggleMobileOpen,
        setAccountOpen,
        toggleAccountOpen,
        setCoursesOpen,
        toggleCoursesOpen,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}
