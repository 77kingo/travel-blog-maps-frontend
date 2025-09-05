
import React, {useState} from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API || "https://travel-blog-backend.onrender.com";

export default function CreatePost({onPosted}){
  const [form, setForm] = useState({title:'',description:'',location:'',lat:'',lng:'',tags:'',contact:'',author:''});
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach(k=>fd.append(k, form[k]));
      if (file) fd.append('image', file);
      await axios.post(`${API}/api/posts`, fd, { headers: {'Content-Type':'multipart/form-data'} });
      setForm({title:'',description:'',location:'',lat:'',lng:'',tags:'',contact:'',author:''});
      setFile(null);
      onPosted && onPosted();
    } catch(e){ console.error(e); }
    setLoading(false);
  };

  return (
    <motion.form className="create card" onSubmit={submit} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <h3>Share a story</h3>
      <input required placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
      <textarea required placeholder="Write about the place..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
      <div className="row">
        <input placeholder="Location name (city, spot)" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
        <input placeholder="Tags (comma separated)" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} />
      </div>
      <div className="row">
        <input placeholder="Latitude (optional)" value={form.lat} onChange={e=>setForm({...form,lat:e.target.value})} />
        <input placeholder="Longitude (optional)" value={form.lng} onChange={e=>setForm({...form,lat:e.target.value})} />
      </div>
      <div className="row">
        <input placeholder="Contact (email or handle)" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} />
        <input placeholder="Your name" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} />
      </div>
      <div className="row">
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
      </div>
      <button className="primary" type="submit" disabled={loading}>{loading ? 'Posting...' : 'Post story'}</button>
    </motion.form>
  );
}
