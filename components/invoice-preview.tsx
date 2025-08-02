"use client";

import { Download } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { useInvoice } from "@/context/invoice-context";
import { formateDate } from "@/utils/formatters";
import { generatePDF } from "@/utils/pdf-generater";
import { useState } from "react";

interface InvoicePreviewProps {
  onBack: () => void;
}

const InvoicePreview = ({ onBack }: InvoicePreviewProps) => {
  const { invoice } = useInvoice();

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  

  const handelDownloadPDF = () => {
    // Logic to download the invoice as PDF
    generatePDF(invoice);
    // setPdfUrl(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between item-center mb-6">
          <h1 className="text-2xl font-bold">Invoice Preview</h1>
          <div className="space-x-2">
            <Button variant="outline" onClick={onBack}>
              Back to Edit
            </Button>
            <Button onClick={handelDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* {pdfUrl && (
          <div className="mb-4 border rounded-lg overflow-hidden">
            <iframe
              src={pdfUrl}
              width="100%"
              height="600px"
              title="Invoice PDF Preview"
              className="border-none"
            />
          </div>
        )} */}

        <Card>
          <CardContent className="p-8">
            {/* Invoice Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Invoice</h2>
                <p className="text-gray-600">#{invoice.invoiceNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Date: {formateDate(invoice.date)}</p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-semibold mb-2">From:</h3>
                <p className="font-medium">{invoice.fromName}</p>
                <p className="text-gray-600">{invoice.fromEmail}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">To:</h3>
                <p className="font-medium">{invoice.toName}</p>
                <p className="text-gray-600">{invoice.toEmail}</p>
              </div>
            </div>
            {/* Invoice Items */}
            <table className="min-w-full mb-8">
              <thead>
                <tr className="border-b-2">
                  <th className="py-2 text-left">Description</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>         
              </thead>
              <tbody>
                {invoice.items.map(item => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2">{item.description}</td>
                    <td className="py-2 text-center">{item.quantity}</td>
                    <td className="py-2 text-right">$
                      {typeof item.rate === 'number' ? item.rate.toFixed(2) : "0.00"}
                    </td>
                    <td className="py-2 text-right">$
                      {typeof item.amount === 'number' ? item.amount.toFixed(2) : "0.00"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Amount */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${invoice.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({invoice.taxRate}%):</span>
                  <span>${invoice.taxAmount}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>${invoice.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default InvoicePreview
