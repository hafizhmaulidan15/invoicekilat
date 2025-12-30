import { getInvoices, deleteInvoice } from "@/actions/invoice";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function DashboardPage() {
    const invoices = await getInvoices();

    async function handleDelete(formData: FormData) {
        "use server";
        const id = formData.get("id") as string;
        try {
            await deleteInvoice(id);
        } catch (error) {
            console.error("Delete failed:", error);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Daftar Invoice</h2>
                <Link href="/invoice/new">
                    <Button>Buat Invoice Baru</Button>
                </Link>
            </div>

            {invoices.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border">
                    <p className="text-gray-500 mb-4">Belum ada invoice</p>
                    <Link href="/invoice/new">
                        <Button>Buat Invoice Pertama</Button>
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-lg border overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left text-sm font-semibold">Nomor Invoice</th>
                                <th className="p-4 text-left text-sm font-semibold">Tanggal</th>
                                <th className="p-4 text-left text-sm font-semibold">Jatuh Tempo</th>
                                <th className="p-4 text-right text-sm font-semibold">Total</th>
                                <th className="p-4 text-center text-sm font-semibold">Status</th>
                                <th className="p-4 text-center text-sm font-semibold">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {invoices.map((invoice) => (
                                <tr key={invoice.id} className="hover:bg-gray-50">
                                    <td className="p-4">
                                        <Link
                                            href={`/invoice/${invoice.id}`}
                                            className="text-blue-600 hover:underline font-medium"
                                        >
                                            {invoice.nomor_invoice}
                                        </Link>
                                    </td>
                                    <td className="p-4 text-sm">{invoice.tanggal}</td>
                                    <td className="p-4 text-sm">{invoice.jatuh_tempo}</td>
                                    <td className="p-4 text-right font-semibold">
                                        Rp {invoice.total.toLocaleString("id-ID")}
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${invoice.status === "paid" ? "bg-green-100 text-green-800" :
                                                invoice.status === "unpaid" ? "bg-yellow-100 text-yellow-800" :
                                                    "bg-gray-100 text-gray-800"
                                            }`}>
                                            {invoice.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <form action={handleDelete} className="inline">
                                            <input type="hidden" name="id" value={invoice.id} />
                                            <Button type="submit" variant="ghost" size="sm" className="text-red-600">
                                                Hapus
                                            </Button>
                                        </form>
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
