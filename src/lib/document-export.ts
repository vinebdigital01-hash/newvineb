/**
 * Client-safe professional A4 vector PDF (iframe print) & Excel-safe CSV export utilities
 * for Vine B Digital Admin CRM and Client Portal.
 * Zero external heavy raster libs, zero popup blockers, crisp selectable vector text.
 */

const BRAND = {
  name: 'Vine B Digital',
  legalName: 'Vineb Digital Marketing Agency',
  address: 'G, Ravidas Nagar, Patel Nagar 2nd, Ghaziabad, UP 201001',
  udyam: 'UDYAM-UP-29-0208780',
  email: 'hello@vinebdigital.com',
  phone: '+91 97174 66626',
  founder: 'Neeraj Kumar',
  website: 'https://vinebdigital.com',
  bankName: 'slice Small Finance Bank',
  branch: 'Koramangala, Bangalore branch',
  accountHolder: 'Vineb Digital Marketing Agency',
  accountNumber: '033311501083551',
  ifsc: 'NESF0000333',
  upiId: 's5305704393562990@slc',
};

export function escapeHtml(raw: unknown): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function fmtInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function fmtDate(iso?: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function sanitizeFilename(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90) || 'VineB-Export';
}

/** Converts integer INR amount to formal Indian numbering words. */
export function inrToWords(input: number): string {
  const num = Math.max(0, Math.round(Number.isFinite(input) ? input : 0));
  if (num === 0) return 'Rupees Zero Only';
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function twoDigit(n: number): string {
    if (n < 20) return ones[n];
    return `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ''}`;
  }

  function threeDigit(n: number): string {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    return `${h ? `${ones[h]} Hundred` : ''}${h && rem ? ' ' : ''}${rem ? twoDigit(rem) : ''}`;
  }

  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;

  const parts: string[] = [];
  if (crore) parts.push(`${twoDigit(crore % 100)} Crore`);
  if (lakh) parts.push(`${twoDigit(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigit(thousand)} Thousand`);
  if (rest) parts.push(threeDigit(rest));
  return `Rupees ${parts.join(' ').trim()} Only`;
}

/**
 * Excel-safe CSV download with UTF-8 BOM and spreadsheet formula-injection neutralization.
 */
export function exportCsv(
  filename: string,
  headers: string[],
  rows: (string | number | boolean | null | undefined)[][]
): void {
  const safeCell = (val: string | number | boolean | null | undefined): string => {
    let str = String(val ?? '').replace(/\r?\n/g, ' ');
    if (/^[=+\-@\t\r]/.test(str)) {
      str = `'${str}`;
    }
    if (/[",]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [headers.map(safeCell).join(',')];
  for (const row of rows) {
    lines.push(row.map(safeCell).join(','));
  }

  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const cleanName = sanitizeFilename(filename).replace(/\.csv$/i, '');
  a.download = `${cleanName}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Prints any self-contained HTML document via a hidden iframe (zero popup blocking,
 * crisp A4 vector output, exact PDF suggested filename, waits for images/QR).
 */
export function openPrintDocument(opts: {
  filename: string;
  html: string;
}): Promise<void> {
  return new Promise((resolve) => {
    const cleanTitle = sanitizeFilename(opts.filename);
    const prevTitle = document.title;
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    document.body.appendChild(iframe);

    const win = iframe.contentWindow;
    const doc = iframe.contentDocument || win?.document;
    if (!win || !doc) {
      iframe.remove();
      resolve();
      return;
    }

    doc.open();
    doc.write(opts.html);
    doc.close();

    const triggerPrint = () => {
      document.title = cleanTitle;
      try {
        win.focus();
        win.print();
      } finally {
        setTimeout(() => {
          document.title = prevTitle;
          iframe.remove();
          resolve();
        }, 1200);
      }
    };

    const imgs = Array.from(doc.images);
    if (imgs.length === 0) {
      setTimeout(triggerPrint, 250);
      return;
    }

    let settled = false;
    let remaining = imgs.length;
    const done = () => {
      if (settled) return;
      remaining -= 1;
      if (remaining <= 0) {
        settled = true;
        setTimeout(triggerPrint, 200);
      }
    };

    imgs.forEach((img) => {
      if (img.complete) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });

    setTimeout(() => {
      if (!settled) {
        settled = true;
        triggerPrint();
      }
    }, 2500);
  });
}

function getBaseStyles(landscape = false): string {
  return `
    @page {
      size: A4 ${landscape ? 'landscape' : 'portrait'};
      margin: 12mm 13mm 14mm 13mm;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #FFFFFF;
      color: #0F172A;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 11px;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .doc-shell {
      max-width: ${landscape ? '270mm' : '184mm'};
      margin: 0 auto;
    }
    .accent-bar {
      height: 4px;
      border-radius: 3px;
      background: linear-gradient(90deg, #2563EB 0%, #0891B2 60%, #22D3EE 100%);
      margin-bottom: 16px;
    }
    .letterhead {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 20px;
      padding-bottom: 14px;
      border-bottom: 1.5px solid #0F172A;
      margin-bottom: 18px;
    }
    .brand-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-logo {
      width: 38px;
      height: 38px;
      object-fit: contain;
      border-radius: 8px;
      border: 1px solid #E2E8F0;
      padding: 2px;
      background: #FFFFFF;
    }
    .brand-name {
      font-size: 17px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0F172A;
      margin: 0;
    }
    .brand-sub {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #0369A1;
      font-family: 'SFMono-Regular', Consolas, monospace;
      margin: 1px 0 0 0;
    }
    .brand-meta {
      font-size: 9.5px;
      color: #475569;
      margin-top: 6px;
      line-height: 1.45;
    }
    .doc-title-block { text-align: right; }
    .doc-eyebrow {
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #0891B2;
      font-family: 'SFMono-Regular', Consolas, monospace;
      margin: 0;
    }
    .doc-title {
      font-size: 20px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0F172A;
      margin: 3px 0 2px 0;
    }
    .doc-subtitle { font-size: 10.5px; color: #475569; margin: 0; }
    .badge {
      display: inline-block;
      margin-top: 6px;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-family: 'SFMono-Regular', Consolas, monospace;
      border: 1px solid #CBD5E1;
      color: #334155;
      background: #F8FAFC;
    }
    .badge-paid { background: #ECFDF5; border-color: #6EE7B7; color: #047857; }
    .badge-partial { background: #FFFBEB; border-color: #FCD34D; color: #B45309; }
    .badge-overdue { background: #FEF2F2; border-color: #FCA5A5; color: #B91C1C; }
    .badge-accent { background: #ECFEFF; border-color: #67E8F9; color: #0E7490; }
    .meta-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 16px;
      margin-bottom: 18px;
      padding: 12px 14px;
      border: 1px solid #E2E8F0;
      border-radius: 10px;
      background: #F8FAFC;
      break-inside: avoid;
    }
    .meta-label {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #64748B;
      font-family: 'SFMono-Regular', Consolas, monospace;
      margin: 0 0 4px 0;
    }
    .meta-strong { font-size: 13px; font-weight: 700; color: #0F172A; margin: 0 0 2px 0; }
    .meta-line { font-size: 10px; color: #334155; margin: 1px 0; }
    .mono { font-family: 'SFMono-Regular', Consolas, monospace; font-variant-numeric: tabular-nums; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
    }
    th {
      background: #0F172A;
      color: #FFFFFF;
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 8px 10px;
      text-align: left;
      font-family: 'SFMono-Regular', Consolas, monospace;
    }
    td {
      padding: 8px 10px;
      border-bottom: 1px solid #E2E8F0;
      font-size: 10px;
      color: #1E293B;
      vertical-align: top;
    }
    tr:nth-child(even) td { background: #F8FAFC; }
    tr { break-inside: avoid; }
    .text-right { text-align: right; }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin: 14px 0 18px 0;
      break-inside: avoid;
    }
    .kpi-grid-4 { grid-template-columns: repeat(4, 1fr); }
    .kpi-card {
      border: 1px solid #CBD5E1;
      border-radius: 10px;
      padding: 10px 12px;
      background: #F8FAFC;
    }
    .kpi-card .k-label {
      font-size: 8.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #64748B;
      font-family: 'SFMono-Regular', Consolas, monospace;
      margin: 0;
    }
    .kpi-card .k-val {
      font-size: 16px;
      font-weight: 800;
      color: #0F172A;
      font-family: 'SFMono-Regular', Consolas, monospace;
      margin: 3px 0 0 0;
    }
    .sig-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-top: 26px;
      padding-top: 14px;
      border-top: 1px solid #CBD5E1;
      break-inside: avoid;
    }
    .sig-box { text-align: right; min-width: 190px; }
    .sig-line {
      height: 28px;
      border-bottom: 1px solid #0F172A;
      margin-bottom: 5px;
      font-style: italic;
      font-size: 14px;
      color: #0369A1;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      padding-bottom: 3px;
    }
    .page-footer {
      margin-top: 18px;
      padding-top: 8px;
      border-top: 1px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      color: #64748B;
      font-family: 'SFMono-Regular', Consolas, monospace;
    }
    .section-card {
      margin-bottom: 14px;
      padding: 12px 14px;
      border: 1px solid #E2E8F0;
      border-radius: 10px;
      background: #FFFFFF;
      break-inside: avoid;
    }
    .section-card h3 {
      margin: 0 0 6px 0;
      font-size: 12px;
      font-weight: 700;
      color: #0F172A;
    }
    .section-card p {
      margin: 0;
      font-size: 10.5px;
      color: #334155;
      white-space: pre-wrap;
      line-height: 1.55;
    }
    .totals-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 20px;
      margin-top: 12px;
      break-inside: avoid;
    }
    .words-box {
      flex: 1;
      border: 1px solid #E2E8F0;
      border-radius: 10px;
      background: #F8FAFC;
      padding: 10px 12px;
      font-size: 9.5px;
      color: #334155;
    }
    .totals-table {
      width: 240px;
      margin: 0;
    }
    .totals-table td {
      padding: 5px 8px;
      border: 0;
      background: transparent !important;
      font-size: 10.5px;
    }
    .totals-table tr.divider td { border-top: 1px solid #CBD5E1; padding-top: 7px; font-weight: 700; color: #0F172A; }
    .totals-table tr.grand td {
      background: #0F172A !important;
      color: #FFFFFF !important;
      font-size: 12px;
      font-weight: 800;
      padding: 8px 10px;
    }
    .payment-grid {
      margin-top: 16px;
      padding: 12px 14px;
      border: 1px solid #CBD5E1;
      border-radius: 10px;
      background: #F8FAFC;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      break-inside: avoid;
    }
    .qr-img {
      width: 88px;
      height: 88px;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      background: #FFFFFF;
      padding: 3px;
    }
  `;
}

function wrapHtmlDoc(opts: {
  title: string;
  eyebrow: string;
  docTitle: string;
  docSubtitle?: string;
  badgeText?: string;
  badgeClass?: string;
  logoUrl: string;
  bodyHtml: string;
  footerRef: string;
  landscape?: boolean;
}): string {
  const generated = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(opts.title)}</title>
  <style>${getBaseStyles(Boolean(opts.landscape))}</style>
</head>
<body>
  <div class="doc-shell">
    <div class="accent-bar"></div>
    <header class="letterhead">
      <div>
        <div class="brand-row">
          <img src="${escapeHtml(opts.logoUrl)}" alt="Vine B Digital" class="brand-logo" />
          <div>
            <p class="brand-name">${BRAND.name}</p>
            <p class="brand-sub">${BRAND.legalName}</p>
          </div>
        </div>
        <div class="brand-meta">
          ${BRAND.address}<br />
          MSME: <span class="mono">${BRAND.udyam}</span> &middot; ${BRAND.phone} &middot; ${BRAND.email}
        </div>
      </div>
      <div class="doc-title-block">
        <p class="doc-eyebrow">${escapeHtml(opts.eyebrow)}</p>
        <h1 class="doc-title">${escapeHtml(opts.docTitle)}</h1>
        ${opts.docSubtitle ? `<p class="doc-subtitle">${escapeHtml(opts.docSubtitle)}</p>` : ''}
        ${
          opts.badgeText
            ? `<span class="badge ${opts.badgeClass || 'badge-accent'}">${escapeHtml(opts.badgeText)}</span>`
            : ''
        }
      </div>
    </header>

    ${opts.bodyHtml}

    <footer class="page-footer">
      <span>${escapeHtml(opts.footerRef)}</span>
      <span>Generated ${escapeHtml(generated)} IST &middot; vinebdigital.com</span>
    </footer>
  </div>
</body>
</html>`;
}

export interface InvoicePdfInput {
  logoUrl: string;
  qrDataUrl?: string;
  number: string;
  title?: string;
  status: string;
  subtotal: number;
  gstRate: number;
  total: number;
  paidAmount: number;
  issuedAt?: string;
  dueDate?: string;
  paidAt?: string;
  lastPaymentUtr?: string;
  paymentTermNote?: string;
  lineItems?: { label: string; amount: number }[];
  clientName: string;
  clientContact?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientCity?: string;
  clientGstin?: string;
}

export function buildInvoicePdfHtml(d: InvoicePdfInput): string {
  const gstAmount = Math.max(0, d.total - d.subtotal);
  const balanceDue = Math.max(0, d.total - (d.paidAmount || 0));
  const isPaid = d.status === 'paid' || balanceDue === 0;
  const isOverdue = d.status === 'overdue';
  const badgeClass = isPaid ? 'badge-paid' : isOverdue ? 'badge-overdue' : 'badge-partial';
  const docLabel = isPaid
    ? 'PAYMENT RECEIPT'
    : d.gstRate > 0
      ? 'TAX INVOICE'
      : 'SERVICE INVOICE';

  const items =
    d.lineItems && d.lineItems.length > 0
      ? d.lineItems
      : [{ label: d.title || 'Digital Services / Project Milestone', amount: d.subtotal }];

  const rowsHtml = items
    .map(
      (item, idx) => `
      <tr>
        <td class="mono" style="width:36px;color:#64748B;">${String(idx + 1).padStart(2, '0')}</td>
        <td><strong>${escapeHtml(item.label)}</strong></td>
        <td class="text-right mono" style="width:130px;">${escapeHtml(fmtInr(item.amount))}</td>
      </tr>`
    )
    .join('');

  const bodyHtml = `
    <div class="meta-grid">
      <div>
        <p class="meta-label">Billed To</p>
        <p class="meta-strong">${escapeHtml(d.clientName)}</p>
        ${d.clientContact ? `<p class="meta-line">Attn: ${escapeHtml(d.clientContact)}</p>` : ''}
        ${d.clientCity ? `<p class="meta-line">${escapeHtml(d.clientCity)}</p>` : ''}
        ${d.clientEmail ? `<p class="meta-line">${escapeHtml(d.clientEmail)}</p>` : ''}
        ${d.clientPhone ? `<p class="meta-line mono">${escapeHtml(d.clientPhone)}</p>` : ''}
        ${d.clientGstin ? `<p class="meta-line mono"><strong>GSTIN:</strong> ${escapeHtml(d.clientGstin)}</p>` : ''}
      </div>
      <div style="text-align:right;">
        <p class="meta-label">Invoice Details</p>
        <p class="meta-line">Invoice No: <strong class="mono">${escapeHtml(d.number)}</strong></p>
        <p class="meta-line">Issued Date: <strong class="mono">${escapeHtml(fmtDate(d.issuedAt))}</strong></p>
        <p class="meta-line">Due Date: <strong class="mono">${escapeHtml(fmtDate(d.dueDate))}</strong></p>
        ${d.paidAt ? `<p class="meta-line" style="color:#047857;">Settled On: <strong class="mono">${escapeHtml(fmtDate(d.paidAt))}</strong></p>` : ''}
        ${d.lastPaymentUtr ? `<p class="meta-line">Latest UTR: <strong class="mono">${escapeHtml(d.lastPaymentUtr)}</strong></p>` : ''}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:36px;">#</th>
          <th>Service / Milestone Description</th>
          <th class="text-right" style="width:130px;">Amount (INR)</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <div class="totals-wrap">
      <div class="words-box">
        <p class="meta-label" style="margin-bottom:3px;">${isPaid ? 'Total Received in Words' : 'Balance Payable in Words'}</p>
        <p style="margin:0;font-weight:700;color:#0F172A;font-size:10.5px;">${escapeHtml(inrToWords(isPaid ? d.total : balanceDue))}</p>
        ${d.paymentTermNote ? `<p style="margin:8px 0 0 0;color:#475569;font-size:9.5px;"><strong>Terms:</strong> ${escapeHtml(d.paymentTermNote)}</p>` : ''}
      </div>

      <table class="totals-table">
        <tr>
          <td style="color:#475569;">Subtotal</td>
          <td class="text-right mono">${escapeHtml(fmtInr(d.subtotal))}</td>
        </tr>
        <tr>
          <td style="color:#475569;">GST (${d.gstRate || 0}%)</td>
          <td class="text-right mono">${escapeHtml(fmtInr(gstAmount))}</td>
        </tr>
        <tr class="divider">
          <td>Invoice Total</td>
          <td class="text-right mono">${escapeHtml(fmtInr(d.total))}</td>
        </tr>
        ${
          d.paidAmount > 0
            ? `<tr><td style="color:#047857;font-weight:600;">Paid Received</td><td class="text-right mono" style="color:#047857;font-weight:600;">-${escapeHtml(fmtInr(d.paidAmount))}</td></tr>`
            : ''
        }
        <tr class="grand">
          <td>${isPaid ? 'PAID IN FULL' : 'BALANCE DUE'}</td>
          <td class="text-right mono">${escapeHtml(fmtInr(isPaid ? 0 : balanceDue))}</td>
        </tr>
      </table>
    </div>

    <div class="payment-grid">
      <div style="flex:1;">
        <p class="meta-label">Bank Transfer (NEFT / IMPS / RTGS)</p>
        <p class="meta-line"><strong>A/C Name:</strong> ${BRAND.accountHolder}</p>
        <p class="meta-line mono"><strong>A/C No:</strong> ${BRAND.accountNumber} &nbsp;|&nbsp; <strong>IFSC:</strong> ${BRAND.ifsc}</p>
        <p class="meta-line">${BRAND.bankName} (${BRAND.branch})</p>
        <p class="meta-line mono" style="margin-top:4px;"><strong>UPI ID:</strong> ${BRAND.upiId}</p>
      </div>
      ${
        !isPaid && d.qrDataUrl
          ? `<div style="text-align:center;">
               <img src="${escapeHtml(d.qrDataUrl)}" alt="UPI Payment QR" class="qr-img" />
               <p style="margin:3px 0 0 0;font-size:8px;color:#475569;font-family:monospace;">Scan to Pay ${escapeHtml(fmtInr(balanceDue))}</p>
             </div>`
          : ''
      }
    </div>

    <div class="sig-footer">
      <div style="font-size:9px;color:#64748B;max-width:320px;">
        <strong>Note:</strong> Domain, source code, and ad accounts remain client-owned upon applicable milestone settlement. Submit your 12-digit UTR inside your Vine B Digital Client Portal after paying.
      </div>
      <div class="sig-box">
        <div class="sig-line">${BRAND.founder}</div>
        <p style="margin:0;font-size:10px;font-weight:700;color:#0F172A;">Authorized Signatory</p>
        <p style="margin:1px 0 0 0;font-size:9px;color:#475569;">${BRAND.founder}, Founder &middot; ${BRAND.name}</p>
      </div>
    </div>
  `;

  return wrapHtmlDoc({
    title: `Invoice-${d.number}-${d.clientName}`,
    eyebrow: docLabel,
    docTitle: d.number,
    docSubtitle: d.title,
    badgeText: isPaid ? 'PAID' : d.status.replace(/_/g, ' ').toUpperCase(),
    badgeClass,
    logoUrl: d.logoUrl,
    bodyHtml,
    footerRef: `${docLabel} ${d.number} | ${d.clientName}`,
  });
}

export interface ProposalPdfInput {
  logoUrl: string;
  title: string;
  clientName: string;
  totalInr?: number;
  status: string;
  createdAt?: string;
  sections?: { heading: string; body: string }[];
  signature?: { name: string; signedAt: string };
}

export function buildProposalPdfHtml(d: ProposalPdfInput): string {
  const sectionsHtml = (d.sections || [])
    .map(
      (s) => `
      <div class="section-card">
        <h3>${escapeHtml(s.heading)}</h3>
        <p>${escapeHtml(s.body)}</p>
      </div>`
    )
    .join('');

  const isSigned = d.status === 'signed' && d.signature;
  const bodyHtml = `
    <div class="meta-grid">
      <div>
        <p class="meta-label">Prepared For</p>
        <p class="meta-strong">${escapeHtml(d.clientName)}</p>
        <p class="meta-line">Scope Proposal &amp; Terms</p>
      </div>
      <div style="text-align:right;">
        <p class="meta-label">Commercial Value</p>
        <p class="meta-strong mono" style="color:#0369A1;font-size:18px;">${typeof d.totalInr === 'number' ? escapeHtml(fmtInr(d.totalInr)) : 'As Scoped'}</p>
        <p class="meta-line">Date: <strong class="mono">${escapeHtml(fmtDate(d.createdAt))}</strong></p>
      </div>
    </div>

    ${sectionsHtml || '<div class="section-card"><p>Scope details as discussed with Vine B Digital.</p></div>'}

    <div class="sig-footer">
      <div style="min-width:220px;">
        <p class="meta-label">Client Acceptance &amp; E-Signature</p>
        <div class="sig-line" style="justify-content:flex-start;color:#047857;">
          ${isSigned && d.signature ? escapeHtml(d.signature.name) : ''}
        </div>
        <p style="margin:0;font-size:9.5px;color:#334155;">
          ${
            isSigned && d.signature
              ? `Electronically signed on ${escapeHtml(fmtDate(d.signature.signedAt))}`
              : 'Signature / Name & Date'
          }
        </p>
      </div>
      <div class="sig-box">
        <p class="meta-label">For ${BRAND.name}</p>
        <div class="sig-line">${BRAND.founder}</div>
        <p style="margin:0;font-size:10px;font-weight:700;color:#0F172A;">${BRAND.founder}, Founder</p>
        <p style="margin:1px 0 0 0;font-size:9px;color:#475569;">${BRAND.udyam}</p>
      </div>
    </div>
  `;

  return wrapHtmlDoc({
    title: `Proposal-${d.clientName}-${d.title}`,
    eyebrow: 'Project Proposal',
    docTitle: d.title,
    badgeText: isSigned ? 'SIGNED' : d.status.toUpperCase(),
    badgeClass: isSigned ? 'badge-paid' : 'badge-accent',
    logoUrl: d.logoUrl,
    bodyHtml,
    footerRef: `Proposal | ${d.clientName}`,
  });
}

export function buildLetterPdfHtml(opts: {
  logoUrl: string;
  title: string;
  clientName?: string;
  date?: string;
  bodyText: string;
}): string {
  const safeBlocks = opts.bodyText
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.split('\n').every((l) => l.trim().startsWith('- '))) {
        const items = block
          .split('\n')
          .map((l) => `<li>${escapeHtml(l.trim().slice(2))}</li>`)
          .join('');
        return `<ul style="margin:6px 0 12px 0;padding-left:18px;font-size:11px;color:#1E293B;line-height:1.6;">${items}</ul>`;
      }
      return `<p style="margin:0 0 11px 0;font-size:11px;color:#1E293B;line-height:1.65;white-space:pre-line;">${escapeHtml(block)}</p>`;
    })
    .join('');

  const bodyHtml = `
    <div style="margin:16px 0 20px 0;display:flex;justify-content:space-between;font-size:10.5px;color:#334155;">
      <div>${opts.clientName ? `<strong>To:</strong> ${escapeHtml(opts.clientName)}` : ''}</div>
      <div class="mono"><strong>Date:</strong> ${escapeHtml(fmtDate(opts.date || new Date().toISOString()))}</div>
    </div>
    <div style="border:1px solid #E2E8F0;border-radius:10px;padding:18px 20px;background:#FFFFFF;">
      ${safeBlocks}
    </div>
    <div class="sig-footer">
      <div style="font-size:9.5px;color:#64748B;">Official client communication issued inside the Vine B Digital Client Portal.</div>
      <div class="sig-box">
        <div class="sig-line">${BRAND.founder}</div>
        <p style="margin:0;font-size:10px;font-weight:700;color:#0F172A;">${BRAND.founder}, Founder</p>
        <p style="margin:1px 0 0 0;font-size:9px;color:#475569;">${BRAND.name} &middot; ${BRAND.phone}</p>
      </div>
    </div>
  `;

  return wrapHtmlDoc({
    title: opts.title,
    eyebrow: 'Official Client Letter',
    docTitle: opts.title,
    logoUrl: opts.logoUrl,
    bodyHtml,
    footerRef: `${opts.title} | ${BRAND.name}`,
  });
}

export interface ReportPdfInput {
  logoUrl: string;
  clientName: string;
  month: string;
  source: string;
  clicks?: number;
  impressions?: number;
  sessions?: number;
  summary?: string;
  topQueries?: { query: string; clicks: number; position: number }[];
  createdAt?: string;
}

export function buildReportPdfHtml(r: ReportPdfInput): string {
  const queryRows = (r.topQueries || [])
    .map(
      (q, i) => `
      <tr>
        <td class="mono" style="width:32px;color:#64748B;">${i + 1}</td>
        <td><strong>${escapeHtml(q.query)}</strong></td>
        <td class="text-right mono">${q.clicks.toLocaleString('en-IN')}</td>
        <td class="text-right mono">${q.position.toFixed(1)}</td>
      </tr>`
    )
    .join('');

  const bodyHtml = `
    <div class="kpi-grid">
      <div class="kpi-card">
        <p class="k-label">Organic Clicks</p>
        <p class="k-val">${(r.clicks ?? 0).toLocaleString('en-IN')}</p>
      </div>
      <div class="kpi-card">
        <p class="k-label">Impressions</p>
        <p class="k-val">${(r.impressions ?? 0).toLocaleString('en-IN')}</p>
      </div>
      <div class="kpi-card">
        <p class="k-label">GA4 Sessions</p>
        <p class="k-val">${typeof r.sessions === 'number' ? r.sessions.toLocaleString('en-IN') : 'Pending'}</p>
      </div>
    </div>

    ${
      r.summary
        ? `<div class="section-card" style="background:#F0F9FF;border-color:#BAE6FD;">
             <h3 style="color:#0369A1;">Executive Summary</h3>
             <p>${escapeHtml(r.summary)}</p>
           </div>`
        : ''
    }

    ${
      queryRows
        ? `<h3 style="margin:16px 0 6px 0;font-size:12px;color:#0F172A;">Top Search Queries</h3>
           <table>
             <thead>
               <tr>
                 <th style="width:32px;">#</th>
                 <th>Search Query</th>
                 <th class="text-right">Clicks</th>
                 <th class="text-right">Avg Position</th>
               </tr>
             </thead>
             <tbody>${queryRows}</tbody>
           </table>`
        : ''
    }
  `;

  return wrapHtmlDoc({
    title: `Report-${r.clientName}-${r.month}`,
    eyebrow: `Performance Report | ${r.source}`,
    docTitle: r.month,
    docSubtitle: r.clientName,
    badgeText: r.createdAt ? `Published ${fmtDate(r.createdAt)}` : 'VERIFIED REPORT',
    badgeClass: 'badge-accent',
    logoUrl: r.logoUrl,
    bodyHtml,
    footerRef: `SEO & GA4 Report | ${r.clientName} | ${r.month}`,
  });
}

export function buildLedgerReportPdfHtml(opts: {
  logoUrl: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  kpis?: { label: string; value: string }[];
  headers: string[];
  rows: (string | number)[][];
  rightAlignCols?: number[];
  landscape?: boolean;
}): string {
  const rightSet = new Set(opts.rightAlignCols || []);
  const kpiHtml =
    opts.kpis && opts.kpis.length > 0
      ? `<div class="kpi-grid ${opts.kpis.length >= 4 ? 'kpi-grid-4' : ''}">
           ${opts.kpis
             .map(
               (k) =>
                 `<div class="kpi-card"><p class="k-label">${escapeHtml(k.label)}</p><p class="k-val" style="font-size:14px;">${escapeHtml(k.value)}</p></div>`
             )
             .join('')}
         </div>`
      : '';

  const ths = opts.headers
    .map(
      (h, idx) => `<th class="${rightSet.has(idx) ? 'text-right' : ''}">${escapeHtml(h)}</th>`
    )
    .join('');

  const trs = opts.rows.length
    ? opts.rows
        .map(
          (row) =>
            `<tr>${row
              .map(
                (cell, idx) =>
                  `<td class="${rightSet.has(idx) ? 'text-right mono' : ''}">${escapeHtml(cell)}</td>`
              )
              .join('')}</tr>`
        )
        .join('')
    : `<tr><td colspan="${opts.headers.length}" style="text-align:center;color:#64748B;padding:18px;">No records available.</td></tr>`;

  const bodyHtml = `
    ${kpiHtml}
    <table>
      <thead><tr>${ths}</tr></thead>
      <tbody>${trs}</tbody>
    </table>
  `;

  return wrapHtmlDoc({
    title: opts.title,
    eyebrow: opts.eyebrow,
    docTitle: opts.title,
    docSubtitle: opts.subtitle,
    logoUrl: opts.logoUrl,
    bodyHtml,
    footerRef: `${opts.title} | Internal Agency Export`,
    landscape: opts.landscape ?? opts.headers.length >= 6,
  });
}
