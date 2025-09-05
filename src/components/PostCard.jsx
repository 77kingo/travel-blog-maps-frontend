
import React from 'react';

export default function PostCard({post, onOpen, onDelete}){
  return (
    <div className="post card">
      <div className="post-top">
        <div>
          <h4>{post.title}</h4>
          <div className="meta">{post.location} · {new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
        <div className="author">{post.author}</div>
      </div>
      <p className="desc">{post.description}</p>
      <div className="post-bottom">
        <div className="tags">{post.tags && post.tags.map((t,i)=>(<span key={i} className="tag">{t}</span>))}</div>
        <div className="actions">
          <button onClick={onOpen}>Read</button>
          <button onClick={onDelete} className="del">Delete</button>
        </div>
      </div>
    </div>
  );
}
