
import { useEffect, useRef } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
  Link,
} from "react-router-dom";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { motion, useReducedMotion } from "framer-motion";

// Layout Components
import { CustomCursor } from "./components/common/CustomCursor";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";

// Pages
import HomePage from "./routes/index";
import AboutPage from "./routes/about";
import ProductsPage from "./routes/products.index";
import ProductDetailPage from "./routes/products.$slug";
import CapabilitiesPage from "./routes/capabilities";
import ContactPage from "./routes/contact";
import InfrastructurePage from "./routes/infrastructure";
import QualityPage from "./routes/quality";
import RequestQuotePage from "./routes/request-quote";
import PrivacyPolicyPage from "./routes/privacy-policy";
import TermsPage from "./routes/terms";

// Theme Toggle
import { ThemeToggle } from "@/components/common/ThemeToggle";

// Styles
import "./styles.css";

// React Query Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// 404 Page
function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-foreground">
          404
        </h1>

        <p className="mt-3 text-muted-foreground">
          Page not found
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

// ESG Pages
function ESGPage() {
  const location = useLocation();

  const esgPages: Record<string, { title: string; description: string }> = {
    "/esg": {
      title: "Environmental, Social & Governance",
      description:
        "Our commitment to responsible business practices, sustainability and transparent governance.",
    },
    "/esg/sustainability": {
      title: "Sustainability Report",
      description:
        "Explore our sustainability commitments, initiatives and environmental performance.",
    },
    "/esg/ghg": {
      title: "GHG Inventory",
      description:
        "Explore our greenhouse gas emissions inventory and environmental reporting.",
    },
  };

  const currentPage = esgPages[location.pathname] ?? {
    title: "  ",
    description:
      " ",
  };

  return (
    <section className="min-h-[60vh] bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          ESG
        </p>

        <h1 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          {currentPage.title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
          {currentPage.description}
        </p>
      </div>
    </section>
  );
}

// Main Website Layout
function Layout() {
  const location = useLocation();
  const reduced = useReducedMotion();

  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <>
      {/* Skip Navigation */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Navbar */}
      <Navbar />

      {/* Fixed Light / Dark Mode Toggle */}
      <ThemeToggle />

      {/* Main Page Content */}
      <motion.main
        id="main"
        key={location.pathname}
        initial={
          firstRender.current || reduced
            ? false
            : {
              opacity: 0,
              y: 14,
            }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <Footer />

      {/* Custom Cursor */}
      <CustomCursor />
    </>
  );
}

// Main Application
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/psp">
        <Routes>
          {/* Shared Website Layout */}
          <Route element={<Layout />}>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* About */}
            <Route path="/about" element={<AboutPage />} />

            {/* Products */}
            <Route path="/products" element={<ProductsPage />} />

            {/* Product Details */}
            <Route
              path="/products/:slug"
              element={<ProductDetailPage />}
            />

            {/* Capabilities */}
            <Route
              path="/capabilities"
              element={<CapabilitiesPage />}
            />

            {/* Contact */}
            <Route path="/contact" element={<ContactPage />} />

            {/* Infrastructure */}
            <Route
              path="/infrastructure"
              element={<InfrastructurePage />}
            />

            {/* Quality Assurance */}
            <Route path="/quality" element={<QualityPage />} />

            {/* Request Quote */}
            <Route
              path="/request-quote"
              element={<RequestQuotePage />}
            />

            {/* Privacy Policy */}
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicyPage />}
            />

            {/* Terms and Conditions */}
            <Route path="/terms" element={<TermsPage />} />

            {/* ESG Pages */}
            <Route path="/esg/Policies" element={<ESGPage />} />
            <Route
              path="/esg/sustainability"
              element={<ESGPage />}
            />
            <Route path="/esg/ghg" element={<ESGPage />} />

            {/* 404 - Keep Last */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
