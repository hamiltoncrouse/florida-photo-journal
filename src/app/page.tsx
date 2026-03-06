"use client";

import { useEffect, useState } from "react";

interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface Photo {
  id: string;
  url: string;
  title: string;
  desc: string;
  loc: string;
  comments: Comment[];
}

export default function PhotoBlog() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/photos")
      .then((res) => res.json())
      .then((data) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addComment = async (photoId: string, text: string, author: string) => {
    const res = await fetch(`/api/photos/${photoId}/comments`, {
      method: "POST",
      body: JSON.stringify({ text, author }),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) {
      const newComment = await res.json();
      setPhotos((prev) =>
        prev.map((p) =>
          p.id === photoId ? { ...p, comments: [newComment, ...p.comments] } : p
        )
      );
    }
  };

  const nextPhoto = () => setIndex((i) => (i + 1) % photos.length);
  const prevPhoto = () => setIndex((i) => (i - 1 + photos.length) % photos.length);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-serif italic text-2xl bg-[#fdfdfd]">Coming into focus...</div>;
  if (photos.length === 0) return <div className="min-h-screen flex items-center justify-center">No photos found.</div>;

  const photo = photos[index];

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-[#1a1a1a] flex flex-col">
      <header className="py-8 px-5 text-center bg-white border-b sticky top-0 z-10">
        <h1 className="font-serif text-3xl md:text-4xl italic tracking-tight">Florida Journal</h1>
        <p className="uppercase tracking-[0.3em] text-[10px] text-[#7f8c8d] mt-2">Carmem & Eric &middot; Feb 2026</p>
      </header>

      <main className="flex-grow flex flex-col md:flex-row max-w-[1600px] mx-auto w-full p-4 md:p-10 gap-8 h-full">
        {/* Photo Section */}
        <div className="flex-1 flex flex-col relative group">
          <div className="relative flex-grow bg-black/5 shadow-2xl flex items-center justify-center overflow-hidden h-[50vh] md:h-[70vh]">
            <img 
              src={`${photo.url}=w1200`} 
              alt={photo.title} 
              className="max-h-full max-w-full object-contain"
            />
            
            {/* Nav Buttons */}
            <button 
              onClick={prevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-3 rounded-full shadow-lg backdrop-blur-sm transition active:scale-95"
              aria-label="Previous photo"
            >
              ←
            </button>
            <button 
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-3 rounded-full shadow-lg backdrop-blur-sm transition active:scale-95"
              aria-label="Next photo"
            >
              →
            </button>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between items-baseline">
              <h2 className="font-serif text-3xl italic">{photo.title}</h2>
              <span className="text-[10px] font-mono text-[#aaa]">{index + 1} / {photos.length}</span>
            </div>
            <p className="text-[#555] text-lg leading-relaxed">{photo.desc}</p>
            <div className="text-[10px] uppercase tracking-widest text-[#bbb] font-bold">
              {photo.loc}
            </div>
          </div>
        </div>

        {/* Comment Section (Sidebar on desktop) */}
        <div className="w-full md:w-[350px] bg-white border-l border-[#eee] md:pl-8 flex flex-col h-full">
          <h3 className="text-[10px] uppercase font-black tracking-widest text-black border-b border-black pb-3 mb-4">
            Notes & Comments
          </h3>
          
          <div className="flex-grow overflow-y-auto space-y-4 pr-2 mb-4 custom-scrollbar min-h-[200px]">
            {photo.comments?.map((c) => (
              <div key={c.id} className="text-xs space-y-1 border-b border-dashed border-gray-100 pb-3">
                <div className="flex justify-between text-[#999] text-[9px] uppercase">
                  <span className="font-bold text-black tracking-wider">{c.author}</span>
                  <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-[#444] leading-relaxed">{c.text}</p>
              </div>
            ))}
            {(!photo.comments || photo.comments.length === 0) && (
              <div className="text-[10px] text-[#ccc] italic text-center py-10">
                Be the first to leave a note.
              </div>
            )}
          </div>

          <CommentForm onSave={(text, author) => addComment(photo.id, text, author)} />
        </div>
      </main>
    </div>
  );
}

function CommentForm({ onSave }: { onSave: (text: string, author: string) => void }) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");

  return (
    <form
      className="space-y-3 pt-4 border-t border-gray-100"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text) return;
        onSave(text, author || "Guest");
        setText("");
        setAuthor("");
      }}
    >
      <input
        type="text"
        placeholder="YOUR NAME"
        className="w-full text-[10px] p-3 bg-[#f9f9f9] border border-transparent focus:border-black uppercase tracking-widest outline-none transition"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <textarea
        placeholder="WRITE A NOTE..."
        className="w-full text-[10px] p-3 bg-[#f9f9f9] border border-transparent focus:border-black uppercase tracking-widest outline-none transition min-h-[80px] resize-none"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="w-full bg-black text-white text-[10px] uppercase py-3 font-black tracking-[0.2em] hover:bg-[#333] transition active:scale-[0.98]">
        Post Comment
      </button>
    </form>
  );
}
