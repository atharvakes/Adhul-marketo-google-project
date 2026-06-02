import React, { createContext, useContext, useState, useEffect } from "react";

const RouterContext = createContext<{
  pathname: string;
  setPathname: (p: string) => void;
}>({
  pathname: "/",
  setPathname: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathnameState] = useState<string>(() => {
    const h = window.location.hash;
    if (h.startsWith("#/about")) {
      return "/about";
    }
    return "/";
  });

  const setPathname = (p: string) => {
    setPathnameState(p);
    if (p === "/about") {
      window.location.hash = "#/about";
    } else {
      window.location.hash = "";
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const h = window.location.hash;
      if (h.startsWith("#/about")) {
        setPathnameState("/about");
      } else {
        setPathnameState("/");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, setPathname }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const { pathname, setPathname } = useContext(RouterContext);
  return {
    state: {
      location: {
        pathname,
      },
    },
    navigate: ({ to, hash }: { to?: string; hash?: string } & Record<string, any>) => {
      if (to) setPathname(to);
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    },
  };
}

export function Link({
  to,
  hash,
  children,
  onClick,
  ...props
}: any) {
  const { setPathname } = useContext(RouterContext);
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) onClick(e);
    if (to) {
      e.preventDefault();
      setPathname(to);
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <a href={to + (hash ? `#${hash}` : "")} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export function createFileRoute(path: string) {
  return (config: any) => {
    return {
      useRouteContext: () => ({ queryClient: {} }),
      ...config,
    };
  };
}
