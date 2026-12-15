
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
  Link,
} from "react-router-dom";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { CustomCursor } from "../components/common/CustomCursor";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";

import HomePage from "../routes/index";
import AboutPage from "../routes/about";
import ProductsPage from "../routes/products.index";
import ProductDetailPage from "../routes/products.$slug";
import CapabilitiesPage from "../routes/capabilities";
import ContactPage from "../routes/contact";
import InfrastructurePage from "../routes/infrastructure";
import QualityPage from "../routes/quality";
import RequestQuotePage from "../routes/request-quote";
import PrivacyPolicyPage from "../routes/privacy-policy";
import TermsPage from "../routes/terms";

import "./styles.css";

const queryClient = new QueryClient();

function Layout() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Navbar />

      <motion.main
        id="main"
        key={location.pathname}
        initial={
          firstRender.current || reduced
            ? false
            : { opacity: 0, y: 14 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Outlet />
      </motion.main>

      <Footer />
      <CustomCursor />
    </>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />

            <Route path="/about" element={<AboutPage />} />

            <Route path="/products" element={<ProductsPage />} />

            <Route
              path="/products/:slug"
              element={<ProductDetailPage />}
            />

            <Route
              path="/capabilities"
              element={<CapabilitiesPage />}
            />

            <Route path="/contact" element={<ContactPage />} />

            <Route
              path="/infrastructure"
              element={<InfrastructurePage />}
            />

            <Route path="/quality" element={<QualityPage />} />

            <Route
              path="/request-quote"
              element={<RequestQuotePage />}
            />

            <Route
              path="/privacy-policy"
              element={<PrivacyPolicyPage />}
            />

            <Route path="/terms" element={<TermsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
