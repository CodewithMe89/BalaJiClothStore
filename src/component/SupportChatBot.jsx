import { useState } from 'react';
import { API_URL} from '../constant.js';

export default function SupportChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Hi! Welcome to BalaJi Cloth Store. Ask me about sizing, categories, or orders.' },
  ]);

  // Persistent sessionId per browser
  const getSessionId = () => {
    let id = localStorage.getItem('balaji_chat_session');
    if (!id) {
      id = `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem('balaji_chat_session', id);
    }
    return id;
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          sessionId: getSessionId(),
        }),
      });

      const data = await res.json();

      if(!res.ok){
        console.error('Backend error:', res.status, data);
        setMessages((prev) => [
          ...prev,
          { role: 'model', text: data.error || `Server error: ${res.status}`},
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {role:'model', text: data.reply || 'No reply from server.'}
      ]);
      
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Network error. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
      {open ? (
        <div style={{ width: 320, height: 420, background: '#fff', border: '1px solid #ddd', borderRadius: 12, display: 'flex', flexDirection: 'column', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
          <div style={{ padding: '12px 16px', background: '#111', color: '#fff', borderRadius: '12px 12px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>BalaJi AI Support</span>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 16 }}>✕</button>
          </div>

          <div style={{ flex: 1, padding: 12, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#111' : '#f1f1f1', color: m.role === 'user' ? '#fff' : '#111', padding: '8px 12px', borderRadius: 10, maxWidth: '80%', fontSize: 14 }}>
                {m.text}
              </div>
            ))}
            {loading && <div style={{ fontSize: 12, color: '#666' }}>Typing...</div>}
          </div>

          <form onSubmit={sendMessage} style={{ display: 'flex', padding: 8, borderTop: '1px solid #eee', gap: 6 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              style={{ flex: 1, padding: '8px 10px', borderRadius: 6, border: '1px solid #ccc' }}
            />
            <button type="submit" disabled={loading} style={{ padding: '8px 14px', background: '#111', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
              Send
            </button>
          </form>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} style={{ padding: '12px 18px', borderRadius: 24, background: '#111', color: '#fff', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          Chat Support
        </button>
      )}
    </div>
  );
}
