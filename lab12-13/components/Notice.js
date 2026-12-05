export default function Notice({ message, kind = 'error', onClose }) {
  if (!message) return null;
  return <div className={`notice ${kind}`} role={kind === 'error' ? 'alert' : 'status'}><span id="notice-text">{message}</span>{onClose && <button type="button" className="close-notice" aria-label="Закрыть сообщение" onClick={onClose}>×</button>}</div>;
}
