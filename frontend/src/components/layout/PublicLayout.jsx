import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { api } from '../../api';

export default function PublicLayout({ children }) {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.getSettings()
      .then((res) => setSettings(res.data.data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
