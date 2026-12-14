import Navbar from "./Navbar";
import Footer from "./Footer";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import LoadingSpinner from "./Loading";
import ScrollToTop from "./ScrollToTop";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import "../index.css";

const Layout = () => (
  <div className="app">
    <ScrollToTop />
    <Navbar />

    <main>
      <Suspense fallback={<LoadingSpinner />}>
        <Outlet />
      </Suspense>
    </main>

    <Footer />
    <Analytics />
    <SpeedInsights />
  </div>
);

export default Layout;
