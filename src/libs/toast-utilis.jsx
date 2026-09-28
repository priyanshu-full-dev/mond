import toast, { Toaster } from "react-hot-toast";
const toastStyles = {
  success: {
    duration: 4000,
    style: {
      background: "#10B981",
      color: "#fff",
      fontWeight: "500",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)",
    },
    iconTheme: {
      primary: "#fff",
      secondary: "#10B981",
    },
  },
  error: {
    duration: 6000,
    style: {
      background: "#FFF",
      color: "#000",
      fontWeight: "500",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(239, 68, 68, 0.3)",
    },
    iconTheme: {
      primary: "#EF4444",
      secondary: "#fff",
    },
  },
  loading: {
    style: {
      background: "#3B82F6",
      color: "#fff",
      fontWeight: "500",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
    },
  },
  custom: {
    duration: 5000,
    style: {
      background: "#F59E0B",
      color: "#fff",
      fontWeight: "500",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(245, 158, 11, 0.3)",
    },
  },
};

// Toast utility functions
export const showToast = {
  success: (message, options = {}) => {
    if (!message) return toast.dismiss();
    toast.success(message, {
      ...toastStyles.success,
      ...options,
    });
  },

  error: (message, options = {}) => {
    if (!message) return toast.dismiss();
    toast.error(message, {
      ...toastStyles.error,
      ...options,
    });
  },

  loading: (message, options = {}) => {
    if (!message) return toast.dismiss();
    return toast.loading(message, {
      ...toastStyles.loading,
      ...options,
    });
  },

  promise: (promise, messages = {}, options = {}) => {
    if (!messages?.loading && !messages?.success && !messages?.error)
      return toast.dismiss();

    return toast.promise(
      promise,
      {
        ...(messages.loading && { loading: messages.loading }),
        ...(messages.success && { success: messages.success }),
        ...(messages.error && { error: messages.error }),
      },
      {
        success: toastStyles.success,
        error: toastStyles.error,
        loading: toastStyles.loading,
        ...options,
      }
    );
  },

  custom: (message, icon = "🔔", options = {}) => {
    if (!message) return toast.dismiss();
    toast(message, {
      icon,
      ...toastStyles.custom,
      ...options,
    });
  },

  dismiss: (toastId) => {
    toast.dismiss(toastId);
  },

  dismissAll: () => {
    toast.dismiss();
  },
};
