"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InvoiceItemForm, type InvoiceItemData } from "@/components/invoice/InvoiceItemForm";
import { InvoiceCalculation } from "@/components/invoice/InvoiceCalculation";
import { createInvoice } from "@/actions/invoice";
import { addInvoiceItem } from "@/actions/item";
import { calculateInvoice } from "@/lib/calc";

export default function NewInvoicePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Invoice data
    const [nomorInvoice, setNomorInvoice] = useState("");
    const [tanggal, setTanggal] = useState(new Date().toISOString().split("T")[0]);
    const [jatuhTempo, setJatuhTempo] = useState("");
    const [status, setStatus] = useState<"draft" | "unpaid" | "paid">("draft");

    // Items and calculation
    const [items, setItems] = useState<InvoiceItemData[]>([]);
    const [diskonPersen, setDiskonPersen] = useState(0);
    const [pajakPersen, setPajakPersen] = useState(11); // Default PPN 11%

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!nomorInvoice.trim()) {
            alert("Nomor invoice tidak boleh kosong");
            return;
        }

        if (items.length === 0) {
            alert("Minimal harus ada 1 item");
            return;
        }

        setLoading(true);

        try {
            const calc = calculateInvoice(items, diskonPersen, pajakPersen);

            // Create invoice
            const invoice = await createInvoice({
                nomor_invoice: nomorInvoice,
                tanggal,
                jatuh_tempo: jatuhTempo,
                status,
                subtotal: calc.subtotal,
                diskon: calc.diskon,
                pajak: calc.pajak,
                total: calc.total,
            });

            // Add items
            for (const item of items) {
                await addInvoiceItem({
                    invoice_id: invoice.id,
                    deskripsi: item.deskripsi,
                    qty: item.qty,
                    harga_satuan: item.harga_satuan,
                    total: item.total,
                });
            }

            alert("Invoice berhasil dibuat!");
            router.push("/dashboard");
        } catch (error) {
            alert(error instanceof Error ? error.message : "Gagal membuat invoice");
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Buat Invoice Baru</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Invoice Info */}
                <div className="border p-4 rounded space-y-4">
                    <h2 className="font-semibold">Informasi Invoice</h2>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="nomor">Nomor Invoice *</Label>
                            <Input
                                id="nomor"
                                value={nomorInvoice}
                                onChange={(e) => setNomorInvoice(e.target.value)}
                                placeholder="INV-001"
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value as any)}
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="draft">Draft</option>
                                <option value="unpaid">Unpaid</option>
                                <option value="paid">Paid</option>
                            </select>
                        </div>

                        <div>
                            <Label htmlFor="tanggal">Tanggal</Label>
                            <Input
                                id="tanggal"
                                type="date"
                                value={tanggal}
                                onChange={(e) => setTanggal(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="jatuh_tempo">Jatuh Tempo</Label>
                            <Input
                                id="jatuh_tempo"
                                type="date"
                                value={jatuhTempo}
                                onChange={(e) => setJatuhTempo(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Items */}
                <InvoiceItemForm items={items} onChange={setItems} />

                {/* Calculation */}
                {items.length > 0 && (
                    <InvoiceCalculation
                        items={items}
                        diskonPersen={diskonPersen}
                        pajakPersen={pajakPersen}
                        onDiskonChange={setDiskonPersen}
                        onPajakChange={setPajakPersen}
                    />
                )}

                {/* Actions */}
                <div className="flex gap-4">
                    <Button type="submit" disabled={loading}>
                        {loading ? "Menyimpan..." : "Simpan Invoice"}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push("/dashboard")}
                    >
                        Batal
                    </Button>
                </div>
            </form>
        </div>
    );
}
