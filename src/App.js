import "./App.css";
import "./assets/css/style.css";
import "react-quill/dist/quill.snow.css";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastContextProvider } from "./context/ToastContext";
import CombineRoutes from "routes/CombineRoutes";
import "react-phone-input-2/lib/style.css";
import { StrictMode, Suspense } from "react";
import Loader from "layout/Loader";
import ErrorBoundary from "utils/ErrorBoundary";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
//run build for test
function App() {
  const queryClient = new QueryClient();
  return (
    <StrictMode>
      <BrowserRouter>
        <ToastContextProvider>
          <AuthProvider>
            <ErrorBoundary>
              <Suspense
                fallback={
                  <Loader />
                }
              >
                <CombineRoutes />
              </Suspense>
            </ErrorBoundary>
          </AuthProvider>
        </ToastContextProvider>
      </BrowserRouter>
    </StrictMode>
  );
}

export default App;
