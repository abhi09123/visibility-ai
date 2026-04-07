"use client";

import React, { forwardRef, useState, useRef } from 'react';
import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  tablePlugin,
  toolbarPlugin,
  BoldItalicUnderlineToggles,
  BlockTypeSelect,
  CreateLink,
  InsertTable,
  ListsToggle,
  InsertThematicBreak,
  UndoRedo,
  Separator,
  type MDXEditorMethods,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import './editor.css';
import { supabase } from '@/lib/supabase/client';
import { ImagePlus, Link2, Upload, X, Loader2 } from 'lucide-react';

interface ArticleEditorProps {
  markdown: string;
  onChange: (value: string) => void;
}

const ArticleEditor = forwardRef<MDXEditorMethods, ArticleEditorProps>(
  ({ markdown, onChange }, ref) => {
    const [showImageModal, setShowImageModal] = useState(false);
    const [imageUrl, setImageUrl] = useState('');
    const [imageAlt, setImageAlt] = useState('');
    const [uploading, setUploading] = useState(false);
    const [imageTab, setImageTab] = useState<'url' | 'upload'>('url');
    const resolveRef = useRef<((url: string) => void) | null>(null);

    const handleImageUpload = async (file: File): Promise<string> => {
      setUploading(true);
      try {
        const ext = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const path = `articles/${fileName}`;

        const { error } = await supabase.storage
          .from('images')
          .upload(path, file, { cacheControl: '31536000', upsert: false });

        if (error) throw error;

        const { data } = supabase.storage.from('images').getPublicUrl(path);
        return data.publicUrl;
      } catch (err: any) {
        alert('Upload failed: ' + (err.message || 'Unknown error'));
        return '';
      } finally {
        setUploading(false);
      }
    };

    const openImageModal = (): Promise<string> => {
      return new Promise((resolve) => {
        resolveRef.current = resolve;
        setImageUrl('');
        setImageAlt('');
        setImageTab('url');
        setShowImageModal(true);
      });
    };

    const confirmImage = () => {
      if (resolveRef.current && imageUrl) {
        resolveRef.current(imageUrl);
      }
      setShowImageModal(false);
      resolveRef.current = null;
    };

    const cancelImage = () => {
      if (resolveRef.current) {
        resolveRef.current('');
      }
      setShowImageModal(false);
      resolveRef.current = null;
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = await handleImageUpload(file);
      if (url) setImageUrl(url);
    };

    return (
      <div className="article-editor-wrapper relative">
        <MDXEditor
          ref={ref}
          markdown={markdown}
          onChange={onChange}
          contentEditableClassName="article-editor-content"
          plugins={[
            headingsPlugin(),
            listsPlugin(),
            quotePlugin(),
            thematicBreakPlugin(),
            markdownShortcutPlugin(),
            linkPlugin(),
            linkDialogPlugin(),
            tablePlugin(),
            imagePlugin({
              imageUploadHandler: async () => {
                return openImageModal();
              },
              imageAutocompleteSuggestions: [],
            }),
            toolbarPlugin({
              toolbarContents: () => (
                <>
                  <UndoRedo />
                  <Separator />
                  <BoldItalicUnderlineToggles />
                  <Separator />
                  <BlockTypeSelect />
                  <Separator />
                  <ListsToggle />
                  <Separator />
                  <CreateLink />
                  <button
                    type="button"
                    onClick={() => openImageModal().then(() => {})}
                    className="toolbar-image-btn"
                    title="Insert Image"
                  >
                    <ImagePlus className="w-4 h-4" />
                  </button>
                  <Separator />
                  <InsertTable />
                  <InsertThematicBreak />
                </>
              ),
            }),
          ]}
        />

        {/* Image Upload Modal */}
        {showImageModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={cancelImage} />
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-900">Insert Image</h3>
                <button onClick={cancelImage} className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex bg-zinc-100 rounded-lg p-1 gap-1">
                <button
                  onClick={() => setImageTab('url')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold transition-all ${
                    imageTab === 'url' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Paste URL
                </button>
                <button
                  onClick={() => setImageTab('upload')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold transition-all ${
                    imageTab === 'upload' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload File
                </button>
              </div>

              {/* URL Tab */}
              {imageTab === 'url' && (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors font-mono"
                    autoFocus
                  />
                </div>
              )}

              {/* Upload Tab */}
              {imageTab === 'upload' && (
                <div className="space-y-3">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 rounded-xl p-8 cursor-pointer hover:border-zinc-400 transition-colors">
                    {uploading ? (
                      <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-zinc-300 mb-2" />
                        <span className="text-sm text-zinc-500 font-medium">Click to upload</span>
                        <span className="text-xs text-zinc-400 mt-1">JPG, PNG, WebP, GIF</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                  {imageUrl && (
                    <div className="bg-zinc-50 rounded-xl p-2">
                      <img src={imageUrl} alt="Preview" className="w-full rounded-lg max-h-40 object-cover" />
                    </div>
                  )}
                </div>
              )}

              {/* Alt Text */}
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">Alt Text (SEO)</label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Describe the image for accessibility and SEO..."
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                />
              </div>

              {/* Preview */}
              {imageUrl && imageTab === 'url' && (
                <div className="bg-zinc-50 rounded-xl p-2">
                  <img src={imageUrl} alt={imageAlt || 'Preview'} className="w-full rounded-lg max-h-40 object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={cancelImage}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-zinc-500 bg-zinc-100 hover:bg-zinc-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmImage}
                  disabled={!imageUrl}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-colors disabled:opacity-30"
                >
                  Insert Image
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

ArticleEditor.displayName = 'ArticleEditor';
export default ArticleEditor;
