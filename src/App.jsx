import { useState } from 'react';
import UploadPage from './pages/UploadPage';
import DashboardPage from './pages/DashboardPage';
import { sessionStore } from './tools/sessionStore';
import './index.css';

export default function App() {
  const [view, setView] = useState('upload');
  const [parsedData, setParsedData] = useState(null);
  const [filename, setFilename] = useState('');

  function handleData(data, name) {
    sessionStore.set(data);
    setParsedData(data);
    setFilename(name);
    setView('dashboard');
  }

  function handleReset() {
    sessionStore.clear();
    setParsedData(null);
    setFilename('');
    setView('upload');
  }

  return (
    <>
      {view === 'upload' && <UploadPage onData={handleData} />}
      {view === 'dashboard' && parsedData && (
        <DashboardPage parsedData={parsedData} filename={filename} onReset={handleReset} />
      )}
    </>
  );
}
