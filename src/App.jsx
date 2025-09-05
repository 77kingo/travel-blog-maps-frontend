
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import PostModal from './components/PostModal';
import MapView from './components/MapView';
import CreatePost from './pages/CreatePost';

const API = import.meta.env.VITE_API || "https://travel-blog-backend.onrender.com";
const socket = io(API);

export default function App(){
  const [posts, setPosts] = useState([]);
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState('list'); // 'list' or 'map'

  const load = async () => {
    try {
      const res = await axios.get(`${API}/api/posts`, { params: { q } });
      setPosts(res.data);
    } catch(e){ console.error(e); }
  };

  useEffect(() => {
    load();
    socket.on('new_post', p => setPosts(prev => [p, ...prev]));
    socket.on('deleted_post', id => setPosts(prev => prev.filter(x => x.id !== id)));
    socket.on('posts', all => setPosts(all.slice().reverse()));
    return () => { socket.off('new_post'); socket.off('deleted_post'); socket.off('posts'); };
  }, []);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [q]);

  return (
    <div className="app">
      <Navbar onSearch={setQ} onChangeView={setView} currentView={view} />
      <header className="hero">
        <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="hero-inner">
          <h1>Travel Blog — Map your stories</h1>
          <p>Share travel posts pinned to the map. Discover places from the community.</p>
        </motion.div>
      </header>

      <main className="container">
        <aside className="left">
          <CreatePost onPosted={()=>{}} />
          {view === 'list' && (
            <div className="feed">
              <AnimatePresence>
                {posts.map(p => (
                  <motion.div key={p.id} layout initial={{opacity:0,scale:0.98}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.96}}>
                    <PostCard post={p} onOpen={()=>setSelected(p)} onDelete={()=>{ axios.delete(`${API}/api/posts/${p.id}`).catch(()=>{}); }} />
                  </motion.div>
                ))}
              </AnimatePresence>
              {posts.length===0 && <div className="empty">No posts yet — share your first adventure!</div>}
            </div>
          )}
        </aside>

        <section className="right">
          {view === 'map' ? <MapView posts={posts} onOpen={(p)=>setSelected(p)} /> : (
            <div className="map-placeholder card">
              <h3>Map preview</h3>
              <p>Switch to Map view to explore posts on an interactive map.</p>
            </div>
          )}
        </section>
      </main>

      <AnimatePresence>{selected && <PostModal post={selected} onClose={()=>setSelected(null)} />}</AnimatePresence>
      <footer className="foot">Made with ❤️ — Travel Blog Demo</footer>
    </div>
  );
}
