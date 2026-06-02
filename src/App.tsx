import { RouterProvider, useRouter } from "@/lib/router";
import Index from "@/routes/index";
import AboutPage from "@/routes/about";
import { useEffect } from "react";

function AppContent() {
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  // Ensure scroll is reset when swapping routes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Support scroll to standard hash anchors if specified in standard location
  useEffect(() => {
    const handleInitialHash = () => {
      const h = window.location.hash;
      const match = h.match(/^#(?:products|clients|contact|about|home|distribution)/);
      if (match) {
        const id = h.slice(1);
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    };
    handleInitialHash();
    window.addEventListener("hashchange", handleInitialHash);
    return () => window.removeEventListener("hashchange", handleInitialHash);
  }, []);

  if (currentPath === "/about") {
    return <AboutPage />;
  }

  return <Index />;
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
