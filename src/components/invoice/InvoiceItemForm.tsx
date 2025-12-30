"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateItemTotal } from "@/lib/calc";

export interface InvoiceItemData {
    id: string;
    deskripsi: string;
    qty: number;
    harga_satuan: number;
    total: number;
}

interface InvoiceItemFormProps {
    items: InvoiceItemData[];
    onChange: (items: InvoiceItemData[]) => void;
}

export function InvoiceItemForm({ items, onChange }: InvoiceItemFormProps) {
    const [deskripsi, setDeskripsi] = useState("");
    const [qty, setQty] = useState(1);
    const [hargaSatuan, setHargaSatuan] = useState(0);

    const handleAdd = () => {
        if (!deskripsi.trim()) {
            alert("Deskripsi tidak boleh kosong");
            return;
        }

        try {
            const total = calculateItemTotal(qty, hargaSatuan);

            const newItem: InvoiceItemData = {
                id: crypto.randomUUID(),
                deskripsi,
                qty,
                harga_satuan: hargaSatuan,
                total,
            };

            onChange([...items, newItem]);

            // Reset form
            setDeskripsi("");
            setQty(1);
            setHargaSatuan(0);
        } catch (error) {
            alert(error instanceof Error ? error.message : "Error menambah item");
        }
    };

    const handleRemove = (id: string) => {
        onChange(items.filter((item) => item.id !== id));
    };

    return (
        <div className="space-y-4">
            <div className="border p-4 rounded">
                <h3 className="font-semibold mb-4">Tambah Item</h3>

                <div className="grid grid-cols-4 gap-4">
                    <div className="col-span-2">
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <Input
                            id="deskripsi"
                            value={deskripsi}
                            onChange={(e) => setDeskripsi(e.target.value)}
                            placeholder="Contoh: Jasa Konsultasi"
                        />
                    </div>

                    <div>
                        <Label htmlFor="qty">Qty</Label>
                        <Input
                            id="qty"
                            type="number"
                            min="1"
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="harga">Harga Satuan</Label>
                        <Input
                            id="harga"
                            type="number"
                            min="0"
                            value={hargaSatuan}
                            onChange={(e) => setHargaSatuan(Number(e.target.value))}
                        />
                    </div>
                </div>

                <Button type="button" onClick={handleAdd} className="mt-4">
                    Tambah Item
                </Button>
            </div>

            {items.length > 0 && (
                <div className="border rounded">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-2 text-left">Deskripsi</th>
                                <th className="p-2 text-right">Qty</th>
                                <th className="p-2 text-right">Harga</th>
                                <th className="p-2 text-right">Total</th>
                                <th className="p-2"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id} className="border-t">
                                    <td className="p-2">{item.deskripsi}</td>
                                    <td className="p-2 text-right">{item.qty}</td>
                                    <td className="p-2 text-right">
                                        Rp {item.harga_satuan.toLocaleString("id-ID")}
                                    </td>
                                    <td className="p-2 text-right font-semibold">
                                        Rp {item.total.toLocaleString("id-ID")}
                                    </td>
                                    <td className="p-2">
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            Hapus
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
