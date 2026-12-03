import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiDownload, FiFileText, FiRefreshCw } from "react-icons/fi";
import { RxOpenInNewWindow } from "react-icons/rx";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PDF_URL = "/My%20Portfolio.pdf";
const PDF_FILENAME = "My Portfolio.pdf";

type PdfStatus = "loading" | "ready" | "error";

const PortfolioPdf = () => {
  const [status, setStatus] = useState<PdfStatus>("loading");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [checkTrigger, setCheckTrigger] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setIframeLoaded(false);

    fetch(PDF_URL, { method: "HEAD", signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [checkTrigger]);

  return (
    <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight selection:bg-textGreen selection:text-bodyColor flex flex-col">
      <Navbar />

      <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 flex flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-textGreen font-mono text-sm hover:underline min-h-[44px] px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
          >
            <FiArrowLeft className="text-base" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-800 pb-6"
        >
          <div className="flex flex-col gap-2">
            <p className="text-textGreen font-mono text-sm flex items-center gap-2">
              <FiFileText />
              <span>Portfolio Document</span>
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-textLight tracking-tight">
              Certificates &amp; Portfolio
            </h1>
            <p className="text-textDark text-sm sm:text-base max-w-2xl">
              View or download my portfolio document containing certificates, credentials, and supporting records.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded border border-textGreen text-textGreen font-mono text-sm hover:bg-textGreen/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
            >
              <RxOpenInNewWindow className="text-base" />
              <span>Open in New Tab</span>
            </a>
            <a
              href={PDF_URL}
              download={PDF_FILENAME}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-textGreen text-bodyColor font-mono text-sm font-semibold hover:bg-textGreen/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textLight"
            >
              <FiDownload className="text-base" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>

        <motion.section
          aria-label="PDF Document Viewer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative w-full rounded-xl border border-gray-800 bg-[#112240]/60 overflow-hidden shadow-2xl"
        >
          {status === "error" ? (
            <div className="flex flex-col items-center justify-center text-center px-6 py-20 gap-4">
              <FiFileText className="text-4xl text-textGreen" />
              <h2 className="text-xl font-semibold text-textLight">Unable to load PDF preview</h2>
              <p className="text-textDark text-sm max-w-md">
                The PDF file could not be previewed right now. You can retry loading or open the document directly.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setCheckTrigger((prev) => prev + 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded border border-textGreen text-textGreen font-mono text-sm hover:bg-textGreen/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
                >
                  <FiRefreshCw />
                  <span>Retry</span>
                </button>
                <a
                  href={PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded bg-textGreen text-bodyColor font-mono text-sm font-semibold hover:bg-textGreen/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textLight"
                >
                  <RxOpenInNewWindow />
                  <span>Open PDF Directly</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-[70vh] sm:h-[78vh] min-h-[480px]">
              {(status === "loading" || !iframeLoaded) && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0a192f]/90 gap-3 pointer-events-none">
                  <div className="w-8 h-8 rounded-full border-2 border-textGreen border-t-transparent animate-spin" />
                  <p className="text-textDark font-mono text-sm">Loading PDF document...</p>
                </div>
              )}
              {status === "ready" && (
                <iframe
                  src={`${PDF_URL}#view=FitH`}
                  title="Certificates and Portfolio PDF"
                  className="w-full h-full border-0 bg-[#0a192f]"
                  onLoad={() => setIframeLoaded(true)}
                />
              )}
            </div>
          )}
        </motion.section>

        <p className="text-xs sm:text-sm text-textDark font-mono text-center">
          If your browser does not display embedded PDFs, use the &ldquo;Open in New Tab&rdquo; or &ldquo;Download PDF&rdquo; button above.
        </p>
      </div>

      <Footer />
    </main>
  );
};

export default PortfolioPdf;
