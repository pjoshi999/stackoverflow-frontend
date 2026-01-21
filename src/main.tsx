import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Toaster
        position="bottom-right"
        visibleToasts={1}
        toastOptions={{
          classNames: {
            error:
              "bg-[#6750A4] rounded-xl w-fit right-0 text-white text-base border-none",
          },
          className:
            "bg-[#6750A4] rounded-xl w-fit right-0 text-white text-base border-none",
        }}
      />
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
