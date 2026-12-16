import { useEffect, useState } from 'react';

import type { Invoice } from './invoiceType.ts';

import InvoiceTable from './InvoiceTable.tsx';

export default function App() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getInvoices() {
      try {
        const response = await fetch('/api/invoices');

        if (!response.ok) {
          throw new Error('Request failed');
        }

        const data: Invoice[] = await response.json();
        setInvoices(data);
      } catch {
        setError('Falha ao buscar relação de faturas.');
      } finally {
        setLoading(false);
      }
    }

    void getInvoices();
  }, []);

  return (
    <>
      <h1>Faturas</h1>

      {loading ? (
        <p>Carregando faturas...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <InvoiceTable datas={invoices} />
      )}
    </>
  );
}
