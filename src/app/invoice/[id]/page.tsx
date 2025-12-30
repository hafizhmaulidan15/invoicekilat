import { getInvoiceById } from "@/actions/invoice";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function InvoiceDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const invoice = await getInvoiceById(id);

    if (!invoice) {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Invoice Detail</h1>
                <Link href="/dashboard">
                    <Button variant="outline">Kembali</Button>
                </Link>
            </div>

            {/* Invoice Info */}
            <div className="border p-6 rounded space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-600">Nomor Invoice</p>
                        <p className="font-semibold">{invoice.nomor_invoice}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Status</p>
                        <span
                            className={`px-2 py-1 rounded text-xs ${invoice.status === "paid"
                                    ? "bg-green-100 text-green-800"
                                    : invoice.status === "unpaid"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-gray-100 text-gray-800"
                                }`}
                        >
                            {invoice.status}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Tanggal</p>
                        <p>{invoice.tanggal}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Jatuh Tempo</p>
                        <p>{invoice.jatuh_tempo}</p>
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="border rounded">
                <div className="p-4 bg-gray-50 font-semibold">Items</div>
                <table className="w-full">
                    <thead className="bg-gray-50 border-t">
                        <tr>
                            <th className="p-3 text-left">Deskripsi</th>
                            <th className="p-3 text-right">Qty</th>
                            <th className="p-3 text-right">Harga</th>
                            <th className="p-3 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items.map((item) => (
                            <tr key={item.id} className="border-t">
                                <td className="p-3">{item.deskripsi}</td>
                                <td className="p-3 text-right">{item.qty}</td>
                                <td className="p-3 text-right">
                                    Rp {item.harga_satuan.toLocaleString("id-ID")}
                                </td>
                                <td className="p-3 text-right font-semibold">
                                    Rp {item.total.toLocaleString("id-ID")}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Calculation */}
            <div className="border p-6 rounded space-y-3">
                <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>Rp {invoice.subtotal.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between">
                    <span>Diskon:</span>
                    <span>- Rp {invoice.diskon.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between">
                    <span>Pajak:</span>
                    <span>Rp {invoice.pajak.toLocaleString("id-ID")}</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-xl font-bold">
                    <span>TOTAL:</span>
                    <span>Rp {invoice.total.toLocaleString("id-ID")}</span>
                </div>
            </div>
        </div>
    );
}
