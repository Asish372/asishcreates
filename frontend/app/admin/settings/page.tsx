'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    apiFetch('/api/settings').then(data => setSettings(data || {}));
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await apiFetch('/api/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      alert('Settings saved successfully!');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (Object.keys(settings).length === 0) return <div className="animate-pulse">Loading settings...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display mb-2">Site Settings</h1>
        <p className="text-muted">Manage all the text, slogans, and personal info across your website.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-12">
        {/* HERO SECTION */}
        <div className="bg-secondary/30 p-8 border border-border rounded-xl space-y-6">
          <h2 className="text-xl font-display italic text-accent border-b border-border pb-4">Hero Section (Home Page)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Hero Greeting" value={settings.hero_greeting} onChange={v => handleChange('hero_greeting', v)} />
            <Field label="Hero Title" value={settings.hero_title} onChange={v => handleChange('hero_title', v)} />
            <Field label="Hero Highlight" value={settings.hero_highlight} onChange={v => handleChange('hero_highlight', v)} />
            <Field label="Company Name" value={settings.hero_company_name} onChange={v => handleChange('hero_company_name', v)} />
          </div>
          <Field label="Hero Description" value={settings.hero_description} isTextArea onChange={v => handleChange('hero_description', v)} />
          <Field label="Company URL" value={settings.hero_company_url} onChange={v => handleChange('hero_company_url', v)} />
        </div>

        {/* ABOUT SECTION */}
        <div className="bg-secondary/30 p-8 border border-border rounded-xl space-y-6">
          <h2 className="text-xl font-display italic text-accent border-b border-border pb-4">About Section</h2>
          <Field label="About Title" value={settings.about_title} onChange={v => handleChange('about_title', v)} />
          <Field label="Paragraph 1" value={settings.about_bio_1} isTextArea onChange={v => handleChange('about_bio_1', v)} />
          <Field label="Paragraph 2" value={settings.about_bio_2} isTextArea onChange={v => handleChange('about_bio_2', v)} />
          <Field label="Paragraph 3" value={settings.about_bio_3} isTextArea onChange={v => handleChange('about_bio_3', v)} />
        </div>

        {/* NOW SECTION */}
        <div className="bg-secondary/30 p-8 border border-border rounded-xl space-y-6">
          <h2 className="text-xl font-display italic text-accent border-b border-border pb-4">Now Page</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Now Building (Title)" value={settings.now_building} onChange={v => handleChange('now_building', v)} />
            <Field label="Now Building (Desc)" value={settings.now_building_desc} isTextArea onChange={v => handleChange('now_building_desc', v)} />
            <Field label="Now Goal" value={settings.now_goal} isTextArea onChange={v => handleChange('now_goal', v)} />
            <div className="space-y-6">
               <Field label="Now Watching" value={settings.now_watching} onChange={v => handleChange('now_watching', v)} />
               <Field label="Now Watching (Desc)" value={settings.now_watching_desc} onChange={v => handleChange('now_watching_desc', v)} />
            </div>
            <div className="space-y-6">
               <Field label="Now Reading" value={settings.now_reading} onChange={v => handleChange('now_reading', v)} />
               <Field label="Now Reading (Desc)" value={settings.now_reading_desc} onChange={v => handleChange('now_reading_desc', v)} />
            </div>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="bg-secondary/30 p-8 border border-border rounded-xl space-y-6">
          <h2 className="text-xl font-display italic text-accent border-b border-border pb-4">Social & Footer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Email" value={settings.email} onChange={v => handleChange('email', v)} />
            <Field label="GitHub" value={settings.github} onChange={v => handleChange('github', v)} />
            <Field label="LinkedIn" value={settings.linkedin} onChange={v => handleChange('linkedin', v)} />
            <Field label="Instagram" value={settings.instagram} onChange={v => handleChange('instagram', v)} />
          </div>
          <Field label="Footer Tagline" value={settings.footer_tagline} onChange={v => handleChange('footer_tagline', v)} />
        </div>

        <div className="sticky bottom-8 flex justify-end">
          <button type="submit" disabled={isSaving} className="bg-accent text-black px-12 py-4 rounded-xl font-bold hover:bg-accent/80 transition-all shadow-xl disabled:opacity-50 text-lg">
            {isSaving ? 'Saving...' : 'Save All Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, value, isTextArea, onChange }: { label: string, value: string, isTextArea?: boolean, onChange: (v: string) => void }) {
  return (
    <div className="space-y-2 flex-1">
      <label className="text-xs uppercase tracking-widest text-muted">{label}</label>
      {isTextArea ? (
        <textarea 
          value={value || ''} 
          onChange={e => onChange(e.target.value)}
          rows={4} 
          className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" 
        />
      ) : (
        <input 
          type="text" 
          value={value || ''} 
          onChange={e => onChange(e.target.value)}
          className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" 
        />
      )}
    </div>
  );
}
