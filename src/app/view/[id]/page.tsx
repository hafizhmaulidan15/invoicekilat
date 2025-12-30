import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { InvoiceActions } from "@/components/invoice/InvoiceActions";

export default async function PublicInvoicePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    // Public access - no auth required
    const supabase = await createClient();

    const { data: invoice, error: invoiceError } = await supabase
        .from("invoices")
        .select("*")
        .eq("id", id)
        .single();

    if (invoiceError || !invoice) {
        notFound();
    }

    const { data: items } = await supabase
        .from("invoice_items")
        .select("*")
        .eq("invoice_id", id)
        .order("created_at", { ascending: true });

    const { data: profile } = await supabase
        .from("profiles")
        .select("nama_bisnis, email")
        .eq("id", invoice.user_id)
        .single();

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
                {/* Header */}
                <div className="border-b pb-6 mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
                            {profile?.nama_bisnis && (
                                <p className="text-lg text-gray-600 mt-1">{profile.nama_bisnis}</p>
                            )}
                            {profile?.email && (
                                <p className="text-sm text-gray-500">{profile.email}</p>
                            )}
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Invoice Number</p>
                            <p className="text-xl font-bold">{invoice.nomor_invoice}</p>
                            <div className="mt-2">
                                <span
                                    className={`px-3 py-1 rounded text-sm font-semibold ${invoice.status === "paid"
                                        ? "bg-green-100 text-green-800"
                                        : invoice.status === "unpaid"
                                            ? "bg-yellow-100 text-yellow-800"
                                            : "bg-gray-100 text-gray-800"
                                        }`}
                                >
                                    {invoice.status.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Invoice Info */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                        <p className="text-sm text-gray-600">Tanggal Invoice</p>
                        <p className="font-semibold">{invoice.tanggal}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Jatuh Tempo</p>
                        <p className="font-semibold">{invoice.jatuh_tempo}</p>
                    </div>
                </div>

                {/* Items Table */}
                <div className="mb-8">
                    <table className="w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold">Deskripsi</th>
                                <th className="p-3 text-right font-semibold">Qty</th>
                                <th className="p-3 text-right font-semibold">Harga Satuan</th>
                                <th className="p-3 text-right font-semibold">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items?.map((item) => (
                                <tr key={item.id} className="border-b">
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

                {/* Calculation Summary */}
                <div className="flex justify-end">
                    <div className="w-80 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-semibold">
                                Rp {invoice.subtotal.toLocaleString("id-ID")}
                            </span>
                        </div>
                        {invoice.diskon > 0 && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Diskon:</span>
                                <span className="font-semibold text-red-600">
                                    - Rp {invoice.diskon.toLocaleString("id-ID")}
                                </span>
                            </div>
                        )}
                        {invoice.pajak > 0 && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Pajak:</span>
                                <span className="font-semibold">
                                    Rp {invoice.pajak.toLocaleString("id-ID")}
                                </span>
                            </div>
                        )}
                        <div className="border-t-2 pt-3 flex justify-between text-xl">
                            <span className="font-bold">TOTAL:</span>
                            <span className="font-bold text-blue-600">
                                Rp {invoice.total.toLocaleString("id-ID")}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <InvoiceActions invoiceId={id} />

                {/* Footer */}
                <div className="mt-12 pt-6 border-t text-center text-sm text-gray-500">
                    <p>Terima kasih atas kepercayaan Anda</p>
                    <p className="mt-1">Invoice ini dibuat dengan InvoiceKilat</p>
                </div>
            </div>
        </div>
    );
}
