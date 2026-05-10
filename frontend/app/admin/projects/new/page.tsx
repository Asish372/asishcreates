'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { Upload, X } from 'lucide-react';

export default function NewProjectPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const router = useRouter();

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const data = await apiFetch('/api/upload', {
          method: 'POST',
          body: JSON.stringify({
            file: base64,
            fileName: file.name,
            bucket: 'projects' // or 'uploads'
          }),
        });
        setImageUrl(data.url);
      } catch (err: any) {
        alert('Upload failed: ' + err.message);
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      await apiFetch('/api/projects', {
        method: 'POST',
        body: JSON.stringify({
          title: formData.get('title'),
          description: formData.get('description'),
          category: formData.get('category'),
          tech_stack: formData.get('tech_stack'),
          image_url: imageUrl,
          live_link: formData.get('live_link'),
          github_link: formData.get('github_link'),
          is_featured: formData.get('is_featured') === 'on',
        }),
      });
      router.push('/admin/projects');
    } catch (err: any) {
      alert(err.message);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-display">New Project</h1>
      <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/30 p-8 border border-border rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">Title</label>
            <input type="text" name="title" required className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">Category</label>
            <input type="text" name="category" required placeholder="Web App, Design, etc." className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Description</label>
          <textarea name="description" rows={4} className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Thumbnail Image</label>
          <div className="flex items-start gap-4">
            <div className="relative w-32 h-32 border-2 border-dashed border-border rounded-xl overflow-hidden flex items-center justify-center bg-primary/20 group">
              {imageUrl ? (
                <>
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => setImageUrl('')}
                    className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </>
              ) : (
                <div className="text-center p-2">
                  <Upload size={20} className="mx-auto mb-1 text-muted" />
                  <span className="text-[8px] uppercase font-mono text-muted">{isUploading ? 'Uploading...' : 'Upload'}</span>
                </div>
              )}
              {!imageUrl && !isUploading && (
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              )}
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted/50">Or enter URL</label>
              <input 
                type="url" 
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..." 
                className="w-full bg-primary/50 border border-border rounded-lg p-2 text-xs text-white focus:border-accent outline-none" 
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">Live Link</label>
            <input type="url" name="live_link" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">GitHub Link</label>
            <input type="url" name="github_link" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Tech Stack (comma separated)</label>
          <input type="text" name="tech_stack" placeholder="React, Tailwind, Node.js" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="is_featured" id="is_featured" className="w-4 h-4 accent-accent" />
          <label htmlFor="is_featured" className="text-sm text-muted">Feature this project on home page</label>
        </div>

        <div className="pt-6 border-t border-border flex justify-end">
          <button type="submit" disabled={isSubmitting || isUploading} className="bg-accent text-black px-8 py-3 rounded-lg font-bold hover:bg-accent/80 transition-colors disabled:opacity-50">
            {isSubmitting ? 'Saving...' : 'Save Project'}
          </button>
        </div>
      </form>
    </div>
  );
}
