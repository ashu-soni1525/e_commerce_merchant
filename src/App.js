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
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { getMerchantSocket } from "./sockets/socket";

//run build for test
function App() {
  const queryClient = new QueryClient();

  useEffect(() => {
    const socket = getMerchantSocket();
    if (!socket) return;

    // ORDERS
    socket.on("MERCHANT_NEW_ORDER", () => {
      toast.success("New order received");
    });

    socket.on("MERCHANT_ORDER_PAID", () => {
      toast.success("Order payment received");
    });

    socket.on("MERCHANT_ORDER_CANCELLED", () => {
      toast.error("Order cancelled");
    });

    // RETURNS
    socket.on("MERCHANT_RETURN_REQUESTED", () => {
      toast("New return request");
    });

    socket.on("MERCHANT_RETURN_STATUS_UPDATED", (data) => {
      toast(`Return status updated: ${data.status}`);
    });

    //  PAYOUTS
    socket.on("MERCHANT_PAYOUT_QUEUED", () => {
      toast("Payout queued");
    });

    socket.on("MERCHANT_PAYOUT_PAID", () => {
      toast.success("Payout credited to bank");
    });

    socket.on("MERCHANT_PAYOUT_FAILED", () => {
      toast.error("Payout failed");
    });

    return () => {
      socket.off(); // CLEANUP (VERY IMPORTANT)
    };
  }, []);

  return (
    <StrictMode>
      <BrowserRouter>
        <ToastContextProvider>
          <AuthProvider>
            <ErrorBoundary>
              <Suspense fallback={<Loader />}>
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
