import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Components.module.css';

export const MedicalRecordUpload: React.FC<{ onUploaded?: (record: any) => void }> = ({ onUploaded }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Lab Report');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title || !file) {
      setError('Please provide a title and select a file.');
      return;
    }

    setLoading(true);
    try {
      // Read file as data URL
      const reader = new FileReader();
      const dataUrl: string = await new Promise((resolve, reject) => {
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file as File);
      });

      // Upload file (base64) to API that writes to public/uploads
      const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9_.-]/g, '_')}`;
      const upResp = await fetch('/api/medical-records/upload-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, content: dataUrl }),
      });
      if (!upResp.ok) throw new Error('Failed to upload file');
      const { fileUrl } = await upResp.json();

      // Create record in DB
      const createResp = await fetch('/api/medical-records/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, type, fileUrl }),
      });
      if (!createResp.ok) throw new Error('Failed to create record');
      const record = await createResp.json();
      setTitle('');
      setFile(null);
      if (onUploaded) onUploaded(record);
    } catch (err: any) {
      setError(err?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className={styles.formGroup}>
        <h2>Upload Medical Record</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select className={styles.select} value={type} onChange={(e) => setType(e.target.value)}>
            <option>Lab Report</option>
            <option>Prescription</option>
            <option>Imaging</option>
          </select>
          <input
            type="file"
            className={styles.input}
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
            accept="image/*,application/pdf"
          />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button type="submit" className={styles.button} disabled={loading}>
              {loading ? 'Uploading...' : 'Upload'}
            </button>
            {error && <div style={{ color: 'red' }}>{error}</div>}
          </div>
        </form>
      </div>
    </Card>
  );
};
