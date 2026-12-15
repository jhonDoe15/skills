export class ApiError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}

export const CODES = {
  INVOICE_ALREADY_PAID: 'INVOICE_ALREADY_PAID',
  INVOICE_NOT_FOUND: 'INVOICE_NOT_FOUND',
  TOTAL_NOT_POSITIVE: 'TOTAL_NOT_POSITIVE',
};
