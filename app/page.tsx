"use client";

import InvoiceForm from "@/components/invoice-form";
import InvoicePreview from "@/components/invoice-preview";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [showPreview, setShowPreview] = useState(false);

  if(showPreview){
    return <InvoicePreview onBack={() => setShowPreview(false)}/>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between item-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">
              Invoice Generator
            </h1>
            <p className="text-gray-600">
              Create professional invoices in seconds
            </p>
          </div>
          <Button onClick={() => setShowPreview(true)}>
            <Eye className="mr-2 w-4 h-4" />
            Preview
          </Button>
        </div>

        <InvoiceForm />
      </div>
    </div>
  );
}
