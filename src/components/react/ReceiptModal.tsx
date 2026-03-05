import type { Order } from '../../data/tables';

interface Props {
  order: Order;
  onClose: () => void;
}

export default function ReceiptModal({ order, onClose }: Props) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('el-GR', { day: '2-digit', month: '2-digit', year: 'numeric' });

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="max-w-sm w-[90%]" onClick={e => e.stopPropagation()}>
        <div className="receipt">
          <div className="receipt-header">
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, marginBottom: 4 }}>Sally's Bar</div>
            <div style={{ fontSize: '0.7rem', color: '#666' }}>Σκάλα, Κεφαλονιά 28086</div>
            <div style={{ fontSize: '0.7rem', color: '#666' }}>Τηλ: +30 694 627 2083</div>
          </div>

          <div className="receipt-line" style={{ fontWeight: 600 }}>
            <span>{order.tableName}</span>
            <span>{dateStr}</span>
          </div>
          <div className="receipt-line" style={{ fontSize: '0.75rem', color: '#666', marginBottom: 8 }}>
            <span>Σερβιτόρος: {order.waiter}</span>
            <span>{order.time}</span>
          </div>

          <div style={{ borderTop: '1px dashed #ccc', paddingTop: 8 }}>
            {order.items.map(item => (
              <div key={item.id} className="receipt-line">
                <span>{item.qty}x {item.name}</span>
                <span>€{(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-line receipt-total">
            <span>ΣΥΝΟΛΟ</span>
            <span>€{order.total.toFixed(2)}</span>
          </div>

          {'notes' in order && (order as any).notes && (
            <div style={{ fontSize: '0.7rem', color: '#666', marginTop: 8, fontStyle: 'italic' }}>
              Σημ: {(order as any).notes}
            </div>
          )}

          <div className="receipt-footer">
            <div>Ευχαριστούμε για την επίσκεψή σας!</div>
            <div>Thank you for visiting!</div>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <button onClick={onClose} className="px-6 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all">
            Κλείσιμο
          </button>
        </div>
      </div>
    </div>
  );
}
