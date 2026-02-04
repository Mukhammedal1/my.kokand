import "@/styles/globals.css";
import type { AppProps } from "next/app";
import LayoutPage from "../Layout/layout";
import { ToastContainer } from "react-toastify";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LayoutPage>
      <Component {...pageProps} />;
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        style={{ width: "600px" }}
      />
    </LayoutPage>
  );
}
