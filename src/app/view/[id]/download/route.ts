import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    const supabase = await createClient();

    const { data: invoice, error: invoiceError } = await supabase
        .from("invoices")
        .select("*")
        .eq("id", id)
        .single();

    if (invoiceError || !invoice) {
        return notFound();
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

    // Generate simple PDF HTML for browser print
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice ${invoice.nomor_invoice}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; }
    .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
    .header h1 { margin: 0; font-size: 32px; }
    .info { margin-bottom: 30px; }
    .info-row { display: flex; justify-content: space-between; margin-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background-color: #f5f5f5; font-weight: bold; }
    .text-right { text-align: right; }
    .summary { margin-left: auto; width: 300px; }
    .summary-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .total { font-size: 20px; font-weight: bold; border-top: 2px solid #000; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>INVOICE</h1>
    ${profile?.nama_bisnis ? `<p><strong>${profile.nama_bisnis}</strong></p>` : ''}
    ${profile?.email ? `<p>${profile.email}</p>` : ''}
  </div>

  <div class="info">
    <div class="info-row">
      <div>
        <strong>Invoice Number:</strong> ${invoice.nomor_invoice}<br>
        <strong>Status:</strong> ${invoice.status.toUpperCase()}
      </div>
      <div>
        <strong>Tanggal:</strong> ${invoice.tanggal}<br>
        <strong>Jatuh Tempo:</strong> ${invoice.jatuh_tempo}
      </div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Deskripsi</th>
        <th class="text-right">Qty</th>
        <th class="text-right">Harga Satuan</th>
        <th class="text-right">Total</th>
      </tr>
    </thead>
    <tbody>
      ${items?.map(item => `
        <tr>
          <td>${item.deskripsi}</td>
          <td class="text-right">${item.qty}</td>
          <td class="text-right">Rp ${item.harga_satuan.toLocaleString('id-ID')}</td>
          <td class="text-right">Rp ${item.total.toLocaleString('id-ID')}</td>
        </tr>
      `).join('') || ''}
    </tbody>
  </table>

  <div class="summary">
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>Rp ${invoice.subtotal.toLocaleString('id-ID')}</span>
    </div>
    ${invoice.diskon > 0 ? `
    <div class="summary-row">
      <span>Diskon:</span>
      <span>- Rp ${invoice.diskon.toLocaleString('id-ID')}</span>
    </div>
    ` : ''}
    ${invoice.pajak > 0 ? `
    <div class="summary-row">
      <span>Pajak:</span>
      <span>Rp ${invoice.pajak.toLocaleString('id-ID')}</span>
    </div>
    ` : ''}
    <div class="summary-row total">
      <span>TOTAL:</span>
      <span>Rp ${invoice.total.toLocaleString('id-ID')}</span>
    </div>
  </div>

  <script>
    window.onload = function() {
      window.print();
    }
  </script>
</body>
</html>
  `;

    return new NextResponse(html, {
        headers: {
            'Content-Type': 'text/html',
        },
    });
}
