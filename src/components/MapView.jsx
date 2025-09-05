
import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
});

function FitBounds({ posts }){
  const map = useMap();
  useEffect(()=>{
    const coords = posts.filter(p=>p.lat && p.lng).map(p=>[p.lat,p.lng]);
    if (coords.length===0) return;
    map.fitBounds(coords, { padding: [40,40] });
  },[posts]);
  return null;
}

export default function MapView({posts, onOpen}){
  const center = [20,0];
  return (
    <div className="map card">
      <MapContainer center={center} zoom={2} style={{height: '520px', width: '100%'}}>
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {posts.map(p => p.lat && p.lng ? (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup>
              <strong>{p.title}</strong><br/>{p.location}<br/>
              <button onClick={() => onOpen(p)}>Open post</button>
            </Popup>
          </Marker>
        ) : null)}
        <FitBounds posts={posts} />
      </MapContainer>
    </div>
  );
}
