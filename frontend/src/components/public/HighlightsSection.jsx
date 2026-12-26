import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

// Curated fallback photos: shown only when the admin has not published any
// gallery records yet. Once photos are uploaded, the shared backend data is
// used for both this Campus Highlights matrix and the Photo Gallery page.
import sa1 from '../../assets/web photographs/Campus highlights/Students Activity/10559703_1461113560822892_2612771016800970954_n.jpg';
import sa2 from '../../assets/web photographs/Campus highlights/Students Activity/10609637_1461114300822818_5962398583195555547_n.jpg';
import sa3 from '../../assets/web photographs/Campus highlights/Students Activity/15-r.JPG';
import sa4 from '../../assets/web photographs/Campus highlights/Students Activity/PLANTATION.jfif';

import sem1 from '../../assets/web photographs/Campus highlights/Seminars/11.jpg';
import sem2 from '../../assets/web photographs/Campus highlights/Seminars/12.jpg';
import sem3 from '../../assets/web photographs/Campus highlights/Seminars/20070223-AA02-ASM Seminar.JPG';
import sem4 from '../../assets/web photographs/Campus highlights/Seminars/Army Institute Seminar -_DSC0066.JPG';

import infra1 from '../../assets/web photographs/Campus highlights/Infrastructure/Institute MAIN BUILDING.jfif';
import infra2 from '../../assets/web photographs/Campus highlights/Infrastructure/Classrooms.jfif';
import infra3 from '../../assets/web photographs/Campus highlights/Infrastructure/ComputerCentre.jfif';
import infra4 from '../../assets/web photographs/Campus highlights/Infrastructure/Institute1.jfif';

import lib1 from '../../assets/web photographs/Campus highlights/Library/Library1.jfif';
import lib2 from '../../assets/web photographs/Campus highlights/Library/Library2.jfif';
import lib3 from '../../assets/web photographs/Campus highlights/Library/Library3.jfif';

import fd1 from '../../assets/web photographs/Campus highlights/Foregin dignitary/2015-05-03 15.59.03.jpg';
import fd2 from '../../assets/web photographs/Campus highlights/Foregin dignitary/2015-05-03 18.40.37.jpg';
import fd3 from '../../assets/web photographs/Campus highlights/Foregin dignitary/2015-05-10 20.50.13.jpg';
import fd4 from '../../assets/web photographs/Campus highlights/Foregin dignitary/20070506-AA12-KayoK.JPG';

import od1 from '../../assets/web photographs/Campus highlights/official Dignitary/2015-03-13 17.59.31.jpg';
import od2 from '../../assets/web photographs/Campus highlights/official Dignitary/21st March 2002 IIF 0010.jpg';
import od3 from '../../assets/web photographs/Campus highlights/official Dignitary/21st March 2002 IIF 0011.jpg';
import od4 from '../../assets/web photographs/Campus highlights/official Dignitary/21st March 2002 IIF 0016.jpg';

import mou1 from '../../assets/web photographs/Campus highlights/Mou signing/Baku, Azerbaijan on 4th May, 2015 IIF 00035.jpg';
import mou2 from '../../assets/web photographs/Campus highlights/Mou signing/Baku, Azerbaijan on 5th May, 2015 IIF 00024.jpg';

const FALLBACK_GROUPS = [
  {
    category: 'Students Activity',
    photos: [
      { url: sa1, label: 'Students Activity' },
      { url: sa2, label: 'Students Activity' },
      { url: sa3, label: 'Students Activity' },
      { url: sa4, label: 'Students Activity' }
    ]
  },
  {
    category: 'Seminars',
    photos: [
      { url: sem1, label: 'Seminars' },
      { url: sem2, label: 'Seminars' },
      { url: sem3, label: 'Seminars' },
      { url: sem4, label: 'Seminars' }
    ]
  },
  {
    category: 'Infrastructure',
    photos: [
      { url: infra1, label: 'Infrastructure' },
      { url: infra2, label: 'Infrastructure' },
      { url: infra3, label: 'Infrastructure' },
      { url: infra4, label: 'Infrastructure' }
    ]
  },
  {
    category: 'Library',
    photos: [
      { url: lib1, label: 'Library' },
      { url: lib2, label: 'Library' },
      { url: lib3, label: 'Library' }
    ]
  },
  {
    category: 'Foreign Dignitary',
    photos: [
      { url: fd1, label: 'Foreign Dignitary' },
      { url: fd2, label: 'Foreign Dignitary' },
      { url: fd3, label: 'Foreign Dignitary' },
      { url: fd4, label: 'Foreign Dignitary' }
    ]
  },
  {
    category: 'Official Dignitary',
    photos: [
      { url: od1, label: 'Official Dignitary' },
      { url: od2, label: 'Official Dignitary' },
      { url: od3, label: 'Official Dignitary' },
      { url: od4, label: 'Official Dignitary' }
    ]
  },
  {
    category: 'MoU Signing',
    photos: [
      { url: mou1, label: 'MoU Signing' },
      { url: mou2, label: 'MoU Signing' }
    ]
  }
];

function groupPhotos(items) {
  const groups = new Map();
  (items || []).forEach(item => {
    if (item.active === false || item.isActive === false) return;
    const url = item.imageUrl || item.photoUrl;
    if (!url) return;
    const category = item.category || 'Campus Highlights';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push({
      url,
      label: item.title || item.label || category,
      description: item.caption || item.description || '',
      category,
      badge: item.badge || category
    });
  });
  return Array.from(groups.entries()).map(([category, photos]) => ({ category, photos }));
}

function buildMatrixCells(groups) {
  const source = groups.filter(group => group.photos.length > 0);
  if (source.length === 0) return [];

  const cells = [];
  const target = 9;
  let index = 0;
  while (cells.length < target) {
    const group = source[index % source.length];
    const round = Math.floor(index / source.length);
    const offset = round % group.photos.length;
    const rotatedPhotos = [
      ...group.photos.slice(offset),
      ...group.photos.slice(0, offset)
    ];
    cells.push({ category: group.category, photos: rotatedPhotos });
    index += 1;
  }
  return cells;
}

function HighlightCell({ cell, onOpen }) {
  const photos = cell.photos;
  const [slideIndex, setSlideIndex] = useState(0);
  const isSliding = photos.length > 1;

  useEffect(() => {
    setSlideIndex(0);
  }, [cell]);

  useEffect(() => {
    if (!isSliding) return undefined;
    const timer = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isSliding, photos.length]);

  const active = photos[slideIndex] || photos[0];
  if (!active) return null;

  return (
    <div
      className={`matrix-cell ${isSliding ? 'sliding-cell' : ''}`}
      onClick={() => onOpen(active)}
      style={{ cursor: 'pointer' }}
    >
      {isSliding ? (
        <div className="sliding-image-container">
          {photos.map((photo, i) => (
            <img
              key={`${photo.url}-${i}`}
              src={photo.url}
              alt={photo.label}
              className={`matrix-slide-img ${i === slideIndex ? 'active' : ''}`}
              loading="lazy"
            />
          ))}
          <div className="cell-overlay"></div>
          <div className="cell-badge sliding-badge">
            <span className="dot-pulse"></span> {active.badge || cell.category}
          </div>
          <div className="cell-caption">
            <span className="cell-cat">{active.category}</span>
            <h4>{active.label}</h4>
          </div>
        </div>
      ) : (
        <div className="cell-img-wrap">
          <img
            src={active.url}
            alt={active.label}
            className="matrix-static-img"
            loading="lazy"
          />
          <div className="cell-overlay"></div>
          <div className="cell-badge">{active.badge || cell.category}</div>
          <div className="cell-caption">
            <span className="cell-cat">{active.category}</span>
            <h4>{active.label}</h4>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HighlightsSection() {
  const { highlights } = useApp();
  const [activeLightboxImg, setActiveLightboxImg] = useState(null);

  const groups = useMemo(() => {
    const backendGroups = groupPhotos(highlights);
    return backendGroups.length > 0 ? backendGroups : FALLBACK_GROUPS;
  }, [highlights]);

  const cells = useMemo(() => buildMatrixCells(groups), [groups]);

  return (
    <section className="section section-bg-light highlights-section theme-plum-band" id="highlights">
      <div className="container">
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">CAMPUS HIGHLIGHTS</h2>
          </div>
          <p className="landing-section-subtitle">
            Glimpses of vibrant life across Students Activity, Seminars, Infrastructure, Library, Foreign Dignitaries, Official Dignitaries, and MoU Signing.
          </p>
        </div>

        <div className="highlights-3x3-matrix">
          {cells.map((cell, idx) => (
            <HighlightCell
              key={`${cell.category}-${idx}`}
              cell={cell}
              onOpen={setActiveLightboxImg}
            />
          ))}
        </div>
      </div>

      {activeLightboxImg && (
        <div
          className="modal-overlay"
          onClick={() => setActiveLightboxImg(null)}
          style={{ background: 'rgba(6, 42, 54, 0.92)', zIndex: 99999 }}
        >
          <div
            className="modal-dialog"
            onClick={e => e.stopPropagation()}
            style={{ maxWidth: '850px', padding: '1rem', background: '#592106', border: '1px solid #f5c349' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#ffcc4e', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {activeLightboxImg.category || 'Campus Highlights'}
                </span>
                <h3 style={{ margin: '0.2rem 0 0', color: '#ffffff', fontSize: '1.2rem' }}>
                  {activeLightboxImg.label}
                </h3>
                {activeLightboxImg.description && (
                  <p style={{ margin: '0.35rem 0 0', color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.45 }}>
                    {activeLightboxImg.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxImg(null)}
                style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '1.5rem', cursor: 'pointer', padding: '0.25rem 0.5rem' }}
                aria-label="Close Preview"
              >
                &times;
              </button>
            </div>
            <div style={{ maxHeight: '70vh', overflow: 'hidden', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={activeLightboxImg.url}
                alt={activeLightboxImg.label}
                style={{ maxWidth: '100%', maxHeight: '68vh', objectFit: 'contain', borderRadius: '6px' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
