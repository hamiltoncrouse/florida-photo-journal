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

  if (loading) return <div className="p-20 text-center font-serif italic text-2xl">Coming into focus...</div>;

  return (
    <div className="min-h-screen">
      <header className="py-24 px-5 text-center bg-white border-b">
        <h1 className="font-serif text-6xl md:text-8xl mb-6 italic tracking-tight">Florida</h1>
        <p className="uppercase tracking-[0.4em] text-xs text-[#7f8c8d]">A Photo Journal &middot; Feb 2026</p>
      </header>

      <main className="max-w-[1000px] mx-auto py-20 px-5 space-y-32">
        {photos.map((photo) => (
          <article key={photo.id} className="space-y-8">
            <div className="bg-white p-3 shadow-xl transform transition hover:scale-[1.01]">
              <img src={`${photo.url}=w1000`} alt={photo.title} className="w-full grayscale hover:grayscale-0 transition duration-700" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl italic">{photo.title}</h2>
                <p className="text-[#555] leading-relaxed text-lg">{photo.desc}</p>
                <div className="text-[10px] uppercase tracking-widest text-[#bbb] font-bold">
                  {photo.loc} &middot; FEB 2026
                </div>
              </div>

              <div className="bg-[#f9f9f9] p-6 space-y-6 border border-dashed border-[#ddd]">
                <h3 className="text-[10px] uppercase font-black tracking-widest text-black border-b border-black pb-2">Comments</h3>
                
                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {photo.comments?.map((c) => (
                    <div key={c.id} className="text-xs space-y-1">
                      <span className="font-bold text-black uppercase tracking-tighter">{c.author}</span>
                      <p className="text-[#666] leading-normal">{c.text}</p>
                    </div>
                  ))}
                  {(!photo.comments || photo.comments.length === 0) && (
                    <div className="text-[10px] text-[#aaa] italic uppercase tracking-tighter">No notes yet.</div>
                  )}
                </div>

                <CommentForm onSave={(text, author) => addComment(photo.id, text, author)} />
              </div>
            </div>
          </article>
        ))}
      </main>

      <footer className="py-24 text-center border-t mt-20">
        <p className="font-serif italic text-xl mb-2">Fin.</p>
        <p className="uppercase tracking-[0.3em] text-[10px] text-[#aaa]">St. Augustine & Lakeland &middot; 2026</p>
      </footer>
    </div>
  );
}

function CommentForm({ onSave }: { onSave: (text: string, author: string) => void }) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");

  return (
    <form
      className="space-y-3 pt-2"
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
        placeholder="NAME"
        className="w-full text-[10px] p-3 border-0 bg-white shadow-inner uppercase tracking-widest outline-none focus:ring-1 focus:ring-black"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <textarea
        placeholder="LEAVE A COMMENT"
        className="w-full text-[10px] p-3 border-0 bg-white shadow-inner uppercase tracking-widest outline-none focus:ring-1 focus:ring-black min-h-[80px]"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="w-full bg-black text-white text-[10px] uppercase py-3 font-black tracking-[0.2em] hover:bg-[#333] transition active:scale-[0.98]">
        Post
      </button>
    </form>
  );
}
