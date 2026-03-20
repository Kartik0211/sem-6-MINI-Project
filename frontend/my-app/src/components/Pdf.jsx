import React, { useContext, useState } from "react";
import {
  InvestContext,
  SalesdContext,
  GrossContext,
  MarginContext,
  TrendsContext,
  RemContext,
} from "./AppContext";
import jsPDF from "jspdf";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { FileText, Download, Eye, FilePieChart } from "lucide-react";

function Pdf() {
  const { invest } = useContext(InvestContext);
  const { salesd } = useContext(SalesdContext);
  const { gross } = useContext(GrossContext);
  const { margin } = useContext(MarginContext);
  const { trends } = useContext(TrendsContext);
  const { rems } = useContext(RemContext);

  const [pdfUrl, setPdfUrl] = useState(null);

  function addWrappedText(doc, text, x, y, maxWidth, lineHeight) {
    const lines = doc.splitTextToSize(text, maxWidth);
    lines.forEach((line, i) => {
      if (y > 280) { 
        doc.addPage();
        y = 20; 
      }
      doc.text(line, x, y);
      y += lineHeight;
    });
    return y;
  }

  function generatePDF(preview = false) {
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Financial Report", 80, 15);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    let y = 30;
    const lineHeight = 8;
    const maxWidth = 180;

    y = addWrappedText(doc, `Amount Invested: ₹${invest}`, 14, y, maxWidth, lineHeight);
    y = addWrappedText(doc, `Sales Done: ₹${salesd}`, 14, y, maxWidth, lineHeight);
    y = addWrappedText(doc, `Gross Profit: ₹${gross}`, 14, y, maxWidth, lineHeight);
    y = addWrappedText(doc, `Margin Profit: ₹${margin}`, 14, y, maxWidth, lineHeight);

    const trendsText =
      typeof trends === "object" ? JSON.stringify(trends, null, 2) : trends;
    y = addWrappedText(doc, `\nTrends:\n${trendsText}`, 14, y + 5, maxWidth, lineHeight);

    const remText =
      Array.isArray(rems)
        ? rems.map((r) => `${r.product}: ${r.quantity}`).join(", ")
        : JSON.stringify(rems, null, 2);
    y = addWrappedText(doc, `\nRemaining Stock:\n${remText}`, 14, y + 5, maxWidth, lineHeight);

    if (preview) {
      const pdfBlob = doc.output("blob");
      const pdfBlobUrl = URL.createObjectURL(pdfBlob);
      setPdfUrl(pdfBlobUrl);
    } else {
      doc.save("Financial_Report.pdf");
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />

      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-4xl mx-auto flex flex-col gap-8 items-center text-center mt-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
             <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                <FilePieChart size={40} />
             </div>
             <h1 className="text-4xl font-black text-primary mb-2">Generate Financial Report</h1>
             <p className="text-secondary max-w-lg">Compile all your metrics, sales data, remaining stock, and profits into a comprehensive PDF document.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button
              onClick={() => generatePDF(true)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary border border-border rounded-xl font-bold shadow-soft hover:border-gray-300 hover:shadow-md transition-all duration-300 w-full sm:w-auto"
            >
              <Eye size={20} />
              Preview PDF
            </button>
            <button
              onClick={() => generatePDF(false)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-[0_10px_20px_rgba(31,41,55,0.2)] hover:shadow-[0_15px_30px_rgba(31,41,55,0.3)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              <Download size={20} />
              Download PDF
            </button>
          </motion.div>

          {pdfUrl && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full h-[600px] soft-card p-2">
              <div className="w-full h-full rounded-lg overflow-hidden border border-border bg-gray-50">
                <iframe
                  src={pdfUrl}
                  title="PDF Preview"
                  className="w-full h-full border-none"
                ></iframe>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Pdf;
