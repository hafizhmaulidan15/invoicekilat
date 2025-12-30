"use client";

import { Button } from "@/components/ui/button";

interface InvoiceActionsProps {
    invoiceId: string;
}

export function InvoiceActions({ invoiceId }: InvoiceActionsProps) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="mt-8 pt-6 border-t flex gap-4">
            <Button onClick={handlePrint}>
                Print / Save as PDF
            </Button>
            <Button variant="outline" asChild>
                <a href={`/view/${invoiceId}/download`} target="_blank">
                    Download PDF
                </a>
            </Button>
        </div>
    );
}
