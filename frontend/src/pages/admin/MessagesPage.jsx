import { useEffect, useState } from 'react';
import { Trash2, Mail, MailOpen } from 'lucide-react';
import { adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => { fetchMessages(); }, []);

  async function fetchMessages() {
    try {
      const res = await adminApi.getMessages();
      setMessages(res.data.data || []);
    } finally {
      setLoading(false);
    }
  }

  async function toggleRead(msg) {
    await adminApi.toggleMessageRead(msg.id, !msg.is_read);
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, is_read: !m.is_read } : m));
    if (selected?.id === msg.id) setSelected({ ...selected, is_read: !selected.is_read });
  }

  async function deleteMsg(id) {
    if (!confirm('Delete this message?')) return;
    await adminApi.deleteMessage(id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
  }

  function openMessage(msg) {
    setSelected(msg);
    if (!msg.is_read) toggleRead(msg);
  }

  return (
    <AdminLayout>
      <h2 className="text-2xl font-bold text-text-primary mb-6">Messages</h2>

      {loading ? <LoadingSpinner /> : (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Message list */}
          <div className="card overflow-hidden p-0">
            {messages.length === 0 ? (
              <p className="text-text-secondary p-6">No messages yet.</p>
            ) : (
              <ul>
                {messages.map((msg) => (
                  <li
                    key={msg.id}
                    onClick={() => openMessage(msg)}
                    className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${selected?.id === msg.id ? 'bg-white/5' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        {msg.is_read
                          ? <MailOpen size={16} className="text-text-secondary shrink-0" />
                          : <Mail size={16} className="text-accent-cyan shrink-0" />}
                        <div className="min-w-0">
                          <p className={`text-sm truncate ${msg.is_read ? 'text-text-secondary' : 'text-text-primary font-semibold'}`}>
                            {msg.full_name}
                          </p>
                          <p className="text-xs text-text-secondary truncate">{msg.subject || '(No subject)'}</p>
                        </div>
                      </div>
                      <span className="text-xs text-text-secondary whitespace-nowrap">
                        {new Date(msg.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Message detail */}
          {selected ? (
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-text-primary font-semibold">{selected.subject || '(No subject)'}</h3>
                <div className="flex gap-2">
                  <button onClick={() => toggleRead(selected)}
                    className="p-2 rounded-lg border border-white/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan transition-all" title="Toggle read">
                    {selected.is_read ? <Mail size={16} /> : <MailOpen size={16} />}
                  </button>
                  <button onClick={() => deleteMsg(selected.id)}
                    className="p-2 rounded-lg border border-white/10 text-text-secondary hover:border-red-400 hover:text-red-400 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-text-secondary text-sm mb-1"><span className="text-text-primary">From:</span> {selected.full_name}</p>
              <p className="text-text-secondary text-sm mb-6"><span className="text-text-primary">Email:</span> {selected.email}</p>
              <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            </div>
          ) : (
            <div className="card flex items-center justify-center text-text-secondary">
              Select a message to read it
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
