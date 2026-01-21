import { toast } from "sonner";
import type { ApiError, HandleApiErrorResponse } from "../types/api";

export const handleApiError = (error: ApiError): HandleApiErrorResponse => {
  const defaultError = {
    error: { general: ["An unexpected error occurred"] },
    toastMessage: "An unexpected error occurred",
  };

  // console.error(error);

  if (!error.response) {
    toast.error("A network error has occurred");
    return {
      error: { network: ["A network error has occurred"] },
      toastMessage: "A network error has occurred",
    };
  }

  const { data, status } = error.response;

  try {
    const errorData: Record<string, string[]> = {};

    if (typeof data === "object" && data !== null) {
      // Handle details array
      if (data?.details && Array.isArray(data.details)) {
        data.details.forEach((detail: { field: string; message: string }) => {
          if (detail.field && detail.message) {
            if (!errorData[detail.field]) {
              errorData[detail.field] = [];
            }
            errorData[detail.field].push(detail.message);
          }
        });
      }

      // Handle detail field
      if (data?.detail) {
        errorData.detail = [data?.detail];
      }

      // Handle message field
      if (data?.message) {
        errorData.message = [data?.message];
      }

      // Handle other fields (legacy/fallback)
      if (!data?.details) {
        Object.entries(data).forEach(([key, value]) => {
          if (key !== "detail" && key !== "message" && key !== "details") {
            if (Array.isArray(value)) {
              errorData[key] = value;
            } else if (typeof value === "string") {
              errorData[key] = [value];
            }
          }
        });
      }

      // console.log("errorData", errorData);

      // Show toasts for each error
      Object.entries(errorData).forEach(([, messages]) => {
        messages.forEach((msg) => {
          toast.error(`${msg}`);
        });
      });

      return {
        error: errorData,
        toastMessage:
          status === 400
            ? "Please correct the errors and try again."
            : "An error occurred",
      };
    }
  } catch {
    // console.error("Error parsing API response:", e);
  }

  // console.log(defaultError);

  return defaultError;
};
