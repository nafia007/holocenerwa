import { Suspense, lazy, createElement } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { navItems, protectedRoutes } from "./nav-items";
import { AuthProvider } from "@/context/AuthProvider";
import { ThirdwebProvider } from "@/context/ThirdwebProvider";
import { Helmet, HelmetProvider } from "react-helmet-async";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

const MyRequests = lazy(() => import("./pages/tokenize/MyRequests"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThirdwebProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Helmet>
                <title>Tokenize Platform - Real World Asset Tokenization</title>
                <meta name="description" content="Transform real-world assets into digital tokens with our comprehensive tokenization platform. Tokenize real estate, art, commodities, and more." />
              </Helmet>
              <NavBar />
              <Routes>
                {navItems.map(({ to, page }) => {
                  const isProtected = protectedRoutes.includes(to);
                  const element = (
                    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
                      {createElement(page)}
                    </Suspense>
                  );
                  
                  return (
                    <Route 
                      key={to} 
                      path={to} 
                      element={isProtected ? <ProtectedRoute>{element}</ProtectedRoute> : element} 
                    />
                  );
                })}
                <Route path="/tokenize/my-requests" element={
                  <ProtectedRoute>
                    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
                      <MyRequests />
                    </Suspense>
                  </ProtectedRoute>
                } />
                <Route path="*" element={
                  <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
                    <NotFound />
                  </Suspense>
                } />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </ThirdwebProvider>
      </AuthProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
