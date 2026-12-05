import Link from 'next/link';
import OperationEditor from '../../components/OperationEditor.js';

export default function AddPage() {
  return <div className="single-page"><Link className="back-link" href="/">← К операциям</Link><OperationEditor /></div>;
}
