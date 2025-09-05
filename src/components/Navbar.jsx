
import React, {useState} from 'react';
import { motion } from 'framer-motion';

export default function Navbar({onSearch, onChangeView, currentView}){
  const [q, setQ] = useState('');
  return (
    <nav className="nav">
      <div className="nav-left">
        <motion.div whileHover={{scale:1.03}} className="brand">GlobeTales</motion.div>
        <div className="search">
          <input placeholder="Search places, tags or text..." value={q} onChange={e=>setQ(e.target.value)} />
          <button onClick={()=>onSearch(q)}>Search</button>
        </div>
      </div>
      <div className="nav-right">
        <button onClick={()=>onChangeView('list')} className={currentView==='list' ? 'active' : ''}>List</button>
        <button onClick={()=>onChangeView('map')} className={currentView==='map' ? 'active' : ''}>Map</button>
      </div>
    </nav>
  );
}
