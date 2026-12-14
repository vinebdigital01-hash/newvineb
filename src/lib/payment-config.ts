export const AGENCY_BANK_DETAILS = {
  accountHolderName: 'Vineb Digital Marketing Agency',
  accountNumber: '033311501083551',
  ifsc: 'NESF0000333',
  bankName: 'slice Small Finance Bank',
  branch: 'Koramangala, Bangalore branch',
  upiId: 's5305704393562990@slc',
  upiPayeeName: 'VINEBDIGITAL',
} as const;

export function buildUpiPayUri(params: {
  amountInr: number;
  invoiceNumber?: string;
}): string {
  const safeAmount = Math.max(1, Math.round(params.amountInr));
  const query = new URLSearchParams({
    pa: AGENCY_BANK_DETAILS.upiId,
    pn: AGENCY_BANK_DETAILS.upiPayeeName,
    am: String(safeAmount),
    cu: 'INR',
  });
  if (params.invoiceNumber) {
    query.set('tn', `Invoice ${params.invoiceNumber}`);
  }
  return `upi://pay?${query.toString()}`;
}
