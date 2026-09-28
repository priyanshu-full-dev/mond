import AppLayout from "@/components/AppLayout";
import { Toaster } from "react-hot-toast";

export default function Layout({ children }) {
  return (
    <>
      <Toaster />
      <AppLayout>{children}</AppLayout>
    </>
  );
}
