import Link from 'next/link';
import TransactionDetails from '../../../components/TransactionDetails.js';

export default async function TransactionPage({ params }) {
  const { id } = await params;
  return <div className="single-page"><Link className="back-link" href="/">← К операциям</Link><TransactionDetails key={id} id={id} /></div>;
}
