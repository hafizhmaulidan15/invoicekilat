"use client";

import { calculateInvoice } from "@/lib/calc";
import type { InvoiceItemData } from "./InvoiceItemForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface InvoiceCalculationProps {
    items: InvoiceItemData[];
    diskonPersen: number;
    pajakPersen: number;
    onDiskonChange: (value: number) => void;
    onPajakChange: (value: number) => void;
}

export function InvoiceCalculation({
    items,
    diskonPersen,
    pajakPersen,
    onDiskonChange,
    onPajakChange,
}: InvoiceCalculationProps) {
    const calc = calculateInvoice(items, diskonPersen, pajakPersen);

    return (
        <div className="border p-4 rounded space-y-3">
            <h3 className="font-semibold">Kalkulasi</h3>

            <div className="space-y-2">
                <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>Rp {calc.subtotal.toLocaleString("id-ID")}</span>
                </div>

                <div className="flex justify-between items-center gap-4">
                    <Label htmlFor="diskon">Diskon (%):</Label>
                    <div className="flex items-center gap-2">
                        <Input
                            id="diskon"
                            type="number"
                            min="0"
                            max="100"
                            value={diskonPersen}
                            onChange={(e) => onDiskonChange(Number(e.target.value))}
                            className="w-20"
                        />
                        <span className="text-sm">
                            = Rp {calc.diskon.toLocaleString("id-ID")}
                        </span>
                    </div>
                </div>

                <div className="flex justify-between items-center gap-4">
                    <Label htmlFor="pajak">Pajak (%):</Label>
                    <div className="flex items-center gap-2">
                        <Input
                            id="pajak"
                            type="number"
                            min="0"
                            max="100"
                            value={pajakPersen}
                            onChange={(e) => onPajakChange(Number(e.target.value))}
                            className="w-20"
                        />
                        <span className="text-sm">
                            = Rp {calc.pajak.toLocaleString("id-ID")}
                        </span>
                    </div>
                </div>

                <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>TOTAL:</span>
                    <span>Rp {calc.total.toLocaleString("id-ID")}</span>
                </div>
            </div>
        </div>
    );
}
