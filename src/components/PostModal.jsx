
import React from 'react';
import { motion } from 'framer-motion';

export default function PostModal({post, onClose}){
  return (
    <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <motion.div className="modal card" initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}}>
        <button className="close" onClick={onClose}>✕</button>
        <h2>{post.title}</h2>
        <div className="meta">{post.location} · {new Date(post.createdAt).toLocaleString()}</div>
        {post.image && <img src={(import.meta.env.VITE_API || 'http://localhost:5001') + post.image} alt="item" className="modal-image" />}
        <p>{post.description}</p>
        <p className="contact"><strong>Contact:</strong> {post.contact || 'Not provided'}</p>
        {post.lat && post.lng && <p><strong>Coordinates:</strong> {post.lat}, {post.lng}</p>}
      </motion.div>
    </motion.div>
  );
}
