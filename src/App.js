import "./App.css";
import "./assets/css/style.css";
import "react-quill/dist/quill.snow.css";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import CombineRoutes from "routes/CombineRoutes";
import "react-phone-input-2/lib/style.css";
import { StrictMode, Suspense } from "react";
import Loader from "layout/Loader";
import ErrorBoundary from "utils/ErrorBoundary";
import { QueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { getMerchantSocket } from "./sockets/socket";
import useToastContext from "hooks/useToastContext";
import {
  unlockNotificationSound,
  playNotificationSound,
} from "./utils/notificationSound";

//run build for test
function App() {
  const queryClient = new QueryClient();
  const notification = useToastContext();

  useEffect(() => {
    const socket = getMerchantSocket();
    if (!socket) return;

    // ORDERS
    socket.on("MERCHANT_NEW_ORDER", (data) => {
      if (!data) return;

      playNotificationSound();

      notification.success({
        message: data.title || "New order",
        description: data.description || "You have received a new order",
      });
    });
    
    socket.on("MERCHANT_ORDER_PAID", () => {
      playNotificationSound();
      notification.success("Order payment received");
    });

    socket.on("MERCHANT_ORDER_CANCELLED", () => {
      playNotificationSound();
      notification.error("Order cancelled");
    });

    socket.on("MERCHANT_ORDER_STATUS_UPDATED", (data) => {
      playNotificationSound();
      notification.info(`Order status updated: ${data.status}`);
    });

    // RETURNS
    socket.on("MERCHANT_RETURN_REQUESTED", () => {
      playNotificationSound();
      notification.info("New return request");
    });

    socket.on("MERCHANT_RETURN_STATUS_UPDATED", (data) => {
      playNotificationSound();
      notification.info(`Return status updated: ${data.status}`);
    });

    // PAYOUTS
    socket.on("MERCHANT_PAYOUT_QUEUED", () => {
      playNotificationSound();
      notification.info("Payout queued");
    });

    socket.on("MERCHANT_PAYOUT_APPROVED", () => {
      playNotificationSound();
      notification.success("Payout approved by admin");
    });

    socket.on("MERCHANT_PAYOUT_PAID", () => {
      playNotificationSound();
      notification.success("Payout credited to bank");
    });

    socket.on("MERCHANT_PAYOUT_FAILED", () => {
      playNotificationSound();
      notification.error("Payout failed");
    });

    // WALLET
    socket.on("MERCHANT_WALLET_PENDING_CREDIT", (data) => {
      playNotificationSound();
      notification.info(`₹${data.amount} credited to pending balance`);
    });

    socket.on("MERCHANT_WALLET_UPDATED", () => {
      playNotificationSound();
      notification.success("Wallet balance updated");
    });

    // PRODUCTS / VARIANTS
    socket.on("MERCHANT_PRODUCT_APPROVED", () => {
      playNotificationSound();
      notification.success("Product approved by admin");
    });

    socket.on("MERCHANT_PRODUCT_REJECTED", (data) => {
      playNotificationSound();
      notification.error(`Product rejected: ${data.reason || ""}`);
    });

    socket.on("MERCHANT_VARIANT_APPROVED", () => {
      playNotificationSound();
      notification.success("Variant approved");
    });

    return () => socket.off();
  }, []);

  useEffect(() => {
    const unlock = () => {
      unlockNotificationSound();
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };

    window.addEventListener("click", unlock);
    window.addEventListener("keydown", unlock);

    return () => {
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return (
    <StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <ErrorBoundary>
            <Suspense fallback={<Loader />}>
              <CombineRoutes />
            </Suspense>
          </ErrorBoundary>
        </AuthProvider>
      </BrowserRouter>
    </StrictMode>
  );
}

export default App;
