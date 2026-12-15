
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Link,
} from "react-router-dom";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CustomCursor } from "./components/common/CustomCursor";

import HomePage from "./routes";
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

import "./styles.css";

function Layout() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CustomCursor />
    </>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">
          Page not found
        </h2>
        <Link to="/" className="mt-6 inline-block">
          Go home
        </Link>
      </div>
    </div>
  );
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/request-quote" element={<RequestQuotePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
