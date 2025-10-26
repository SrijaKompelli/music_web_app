import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Profile() {
  const [favorites, setFavorites] = useState([]);
  const [diary, setDiary] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const f = await api.get('/users/favorites');
        setFavorites(f.data || []);
      } catch (err) { console.warn('fav load', err); }
      try {
        const d = await api.get('/diary/me');
        setDiary(d.data || []);
      } catch (err) { console.warn('diary load', err); }
    };
    load();
  }, []);

  return (
    <div>
      <div className="search-box">
        <h2>Your Profile</h2>
      </div>

      <section style={{ marginBottom: '2.8rem' }}>
        <div className="playlist-section">
          <div className="playlist-header">
            <h3>Favorites</h3>
          </div>
          <div className="track-grid">
            {favorites.map(t => (
              <div key={t._id} className="track-card">
                <div className="track-image-container">
                  <img src={t.coverImage} alt="cover" className="track-image" />
                </div>
                <div className="track-info">
                  <h3 className="track-title">{t.title}</h3>
                  <p className="track-artist">{t.artist}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="playlist-section">
          <div className="playlist-header">
            <h3>Diary Entries</h3>
          </div>
          <div className="playlist-list">
            {diary.map(e => (
              <div key={e._id} className="playlist-item">
                <div>
                  <strong>{e.mood}</strong> — {new Date(e.createdAt).toLocaleString()}
                  <div>{e.text}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{e.track?.title || 'No track'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
