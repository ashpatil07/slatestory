import type { AppProps } from "next/app";
import Head from "next/head";
import MainLayout from "../components/MainLayout"; // Adjust path as needed
import "../styles/all.scss"; // ✅ Global styles here
import { Raleway } from "next/font/google";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-raleway",
  display: "swap",
});
function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={raleway.variable}>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <title>Nautical Nomad</title>
      </Head>
      <MainLayout>
        <Component {...pageProps} />
      </MainLayout>
    </div>
  );
}

export default MyApp;
