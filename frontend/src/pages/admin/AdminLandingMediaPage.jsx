import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Image, Plus, Trash2, Edit3, CheckCircle2, Layers
} from 'lucide-react';

const HIGHLIGHT_CATEGORIES = [
  'Students Activity',
  'Seminars',
  'Infrastructure',
  'Library',
  'Foreign Dignitary',
  'Official Dignitary',
  'MoU Signing'
];

function PhotoAdminCard({ item, onEdit, onDelete, onToggle }) {
  return (
    <div className="data-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: '175px', position: 'relative', background: '#592106' }}>
        <img
          src={item.imageUrl}
          alt={item.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <span style={{
          position: 'absolute', top: '10px', left: '10px', background: '#592106',
          color: '#ffcc4e', padding: '0.2rem 0.55rem', borderRadius: '4px',
          fontSize: '0.72rem', fontWeight: 800
        }}>
          {item.category}
        </span>
        <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            onClick={() => onEdit(item)}
            style={{ background: '#ffffff', color: '#592106', borderRadius: '4px', padding: '0.3rem 0.55rem', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
            title="Edit photo"
          >
            <Edit3 size={13} /> Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            style={{ background: '#ef4444', color: '#fff', borderRadius: '4px', padding: '0.3rem 0.5rem', border: 'none', cursor: 'pointer' }}
            title="Delete photo"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div style={{ padding: '1rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h4 style={{ fontSize: '0.98rem', color: 'var(--primary-navy)', margin: '0 0 0.4rem' }}>
            {item.title}
          </h4>
          <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
            {item.caption || 'No caption added.'}
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0', fontSize: '0.78rem' }}>
          <span style={{ color: '#64748b' }}>
            Order: <strong>{item.displayOrder ?? 0}</strong>
          </span>
          <button
            type="button"
            onClick={() => onToggle(item)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, color: item.active !== false ? '#16a34a' : '#dc2626' }}
          >
            {item.active !== false ? '● Live on both sections' : 'â—‹ Hidden'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminLandingMediaPage() {
  const {
    heroSlides, addHeroSlide, updateHeroSlide, deleteHeroSlide,
    gallery, galleryCategories, addGalleryItem, updateGalleryItem,
    deleteGalleryItem, uploadFile
  } = useApp();

  const [activeTab, setActiveTab] = useState('highlights'); // 'hero' | 'highlights' | 'gallery'
  const [galleryFilter, setGalleryFilter] = useState('All');

  // Hero slide modal
  const [heroModalOpen, setHeroModalOpen] = useState(false);
  const [editingHero, setEditingHero] = useState(null);
  const [heroForm, setHeroForm] = useState({
    tag: '',
    title: '',
    description: '',
    caption: '',
    bgImage: '',
    order: 1,
    isActive: true
  });

  // Shared Campus Highlights / Photo Gallery modal
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);
  const [photoForm, setPhotoForm] = useState({
    category: HIGHLIGHT_CATEGORIES[0],
    title: '',
    caption: '',
    imageUrl: '',
    displayOrder: 0,
    active: true
  });

  const categories = useMemo(() => {
    const merged = [
      ...HIGHLIGHT_CATEGORIES,
      ...(galleryCategories || []),
      ...gallery.map(item => item.category).filter(Boolean)
    ];
    return Array.from(new Set(merged));
  }, [galleryCategories, gallery]);

  const categoryCount = (category) => gallery.filter(item => item.category === category).length;

  const galleryPhotos = galleryFilter === 'All'
    ? gallery
    : gallery.filter(item => item.category === galleryFilter);

  const handleFileChange = async (e, callback, folder = 'gallery') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadFile(file, folder);
      callback(url);
    }
  };

  // --- Hero handlers -------------------------------------------------------
  const handleOpenHeroModal = (slide = null) => {
    if (slide) {
      setEditingHero(slide);
      setHeroForm({
        tag: slide.tag || '',
        title: slide.title || '',
        description: slide.description || slide.caption || '',
        caption: slide.caption || slide.description || '',
        bgImage: slide.bgImage || '',
        order: slide.order ?? slide.displayOrder ?? 1,
        isActive: slide.isActive !== false
      });
    } else {
      setEditingHero(null);
      setHeroForm({
        tag: 'CAMPUS OVERVIEW',
        title: '',
        description: '',
        caption: '',
        bgImage: '',
        order: heroSlides.length + 1,
        isActive: true
      });
    }
    setHeroModalOpen(true);
  };

  const handleSaveHero = (e) => {
    e.preventDefault();
    if (!heroForm.bgImage) {
      alert('Please upload a local image file for the banner slide.');
      return;
    }
    if (editingHero) {
      updateHeroSlide(editingHero.id, heroForm);
    } else {
      addHeroSlide(heroForm);
    }
    setHeroModalOpen(false);
  };

  // --- Shared photo handlers ----------------------------------------------
  const handleOpenPhotoModal = (item = null) => {
    if (item) {
      setEditingPhoto(item);
      setPhotoForm({
        category: item.category || HIGHLIGHT_CATEGORIES[0],
        title: item.title || '',
        caption: item.caption || item.description || '',
        imageUrl: item.imageUrl || item.photoUrl || '',
        displayOrder: Number(item.displayOrder ?? 0),
        active: item.active !== false
      });
    } else {
      setEditingPhoto(null);
      setPhotoForm({
        category: galleryFilter !== 'All' ? galleryFilter : HIGHLIGHT_CATEGORIES[0],
        title: '',
        caption: '',
        imageUrl: '',
        displayOrder: gallery.length,
        active: true
      });
    }
    setPhotoModalOpen(true);
  };

  const handleSavePhoto = (e) => {
    e.preventDefault();
    if (!photoForm.imageUrl) {
      alert('Please upload a local image file for this photo.');
      return;
    }
    if (editingPhoto) {
      updateGalleryItem(editingPhoto.id, photoForm);
    } else {
      addGalleryItem(photoForm);
    }
    setPhotoModalOpen(false);
  };

  const handleDeletePhoto = (item) => {
    if (window.confirm(`Delete photo "${item.title}" from Campus Highlights and Photo Gallery?`)) {
      deleteGalleryItem(item.id);
    }
  };

  const handleTogglePhoto = (item) => {
    updateGalleryItem(item.id, { active: item.active === false });
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Landing Page &amp; Media CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '800px' }}>
            Update the hero slider and manage one shared set of category-wise photos.
            Every published photo appears in <strong>both</strong> the Campus Highlights matrix on the landing page and the public Photo Gallery.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem' }}>
          {activeTab === 'hero' && (
            <button onClick={() => handleOpenHeroModal()} className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
              <Plus size={16} /> Add Landing Banner Slide
            </button>
          )}
          {(activeTab === 'highlights' || activeTab === 'gallery') && (
            <button onClick={() => handleOpenPhotoModal()} className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
              <Plus size={16} /> Upload Category Photo
            </button>
          )}
        </div>
      </div>

      {/* Tabs Bar */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('hero')}
          style={{
            padding: '0.75rem 1.25rem', fontWeight: 800, fontSize: '0.9rem', border: 'none',
            borderBottom: activeTab === 'hero' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'hero' ? '#592106' : '#64748b', background: 'none', cursor: 'pointer'
          }}
        >
          1. Landing Page Photo Update (Hero Slider) ({heroSlides?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('highlights')}
          style={{
            padding: '0.75rem 1.25rem', fontWeight: 800, fontSize: '0.9rem', border: 'none',
            borderBottom: activeTab === 'highlights' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'highlights' ? '#592106' : '#64748b', background: 'none', cursor: 'pointer'
          }}
        >
          4. Campus Highlights by Category ({gallery?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('gallery')}
          style={{
            padding: '0.75rem 1.25rem', fontWeight: 800, fontSize: '0.9rem', border: 'none',
            borderBottom: activeTab === 'gallery' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'gallery' ? '#592106' : '#64748b', background: 'none', cursor: 'pointer'
          }}
        >
          19. Campus Photo Gallery ({gallery?.length || 0})
        </button>
      </div>

      {/* TAB 1: HERO SLIDER PHOTOS */}
      {activeTab === 'hero' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {heroSlides.map((slide, idx) => (
            <div key={slide.id} className="data-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '180px', position: 'relative', background: '#592106' }}>
                <img
                  src={slide.bgImage}
                  alt={slide.tag}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute', top: '10px', left: '10px', background: 'rgba(6, 42, 54, 0.85)',
                  color: '#fde047', padding: '0.2rem 0.55rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800
                }}>
                  Slide #{idx + 1} • {slide.tag}
                </span>

                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '0.4rem' }}>
                  <button
                    onClick={() => handleOpenHeroModal(slide)}
                    style={{ background: '#ffffff', color: '#592106', borderRadius: '4px', padding: '0.35rem 0.6rem', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    title="Edit Slide"
                  >
                    <Edit3 size={13} /> Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete slide: "${slide.title || slide.description || slide.caption}"?`)) {
                        deleteHeroSlide(slide.id);
                      }
                    }}
                    style={{ background: '#ef4444', color: '#ffffff', borderRadius: '4px', padding: '0.35rem 0.5rem', border: 'none', cursor: 'pointer' }}
                    title="Delete Slide"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <div style={{ padding: '1rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                    {slide.tag}
                  </div>
                  {slide.title && (
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', margin: '0.3rem 0 0.25rem', fontWeight: 800 }}>
                      {slide.title}
                    </h4>
                  )}
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0.2rem 0 0.5rem', lineHeight: 1.45 }}>
                    {slide.description || slide.caption}
                  </p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0', fontSize: '0.8rem', color: '#64748b' }}>
                  <span>Status: <strong style={{ color: slide.isActive !== false ? '#16a34a' : '#dc2626' }}>{slide.isActive !== false ? 'Live on Landing' : 'Hidden'}</strong></span>
                  <button
                    onClick={() => updateHeroSlide(slide.id, { isActive: slide.isActive === false })}
                    style={{ background: 'none', border: 'none', color: '#472510', cursor: 'pointer', fontWeight: 700 }}
                  >
                    {slide.isActive !== false ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: CAMPUS HIGHLIGHTS BY CATEGORY */}
      {activeTab === 'highlights' && (
        <div>
          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#334155', alignSelf: 'center', marginRight: '0.5rem' }}>
              Shared categories:
            </span>
            {categories.map(cat => (
              <span key={cat} style={{ background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.25rem 0.65rem', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>
                {cat} ({categoryCount(cat)})
              </span>
            ))}
          </div>

          {gallery.length === 0 ? (
            <div style={{ padding: '2.5rem', textAlign: 'center', background: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
              <Layers size={30} style={{ marginBottom: '0.5rem', color: '#94a3b8' }} />
              <div style={{ fontWeight: 700, color: '#334155' }}>No category-wise photos uploaded yet.</div>
              <div style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
                Use “Upload Category Photo” to add the first photo. It will instantly appear in both Campus Highlights and the Photo Gallery.
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {gallery.map(item => (
                <PhotoAdminCard
                  key={item.id}
                  item={item}
                  onEdit={handleOpenPhotoModal}
                  onDelete={handleDeletePhoto}
                  onToggle={handleTogglePhoto}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CAMPUS PHOTO GALLERY */}
      {activeTab === 'gallery' && (
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {['All', ...categories].map(cat => {
              const count = cat === 'All' ? gallery.length : categoryCount(cat);
              const isActive = galleryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  style={{
                    padding: '0.4rem 0.9rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700,
                    border: `1.5px solid ${isActive ? '#592106' : '#e2e8f0'}`,
                    background: isActive ? '#592106' : '#ffffff',
                    color: isActive ? '#ffffff' : '#334155', cursor: 'pointer'
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {galleryPhotos.length === 0 ? (
            <div style={{ padding: '2.5rem', textAlign: 'center', background: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
              <Image size={30} style={{ marginBottom: '0.5rem', color: '#94a3b8' }} />
              <div style={{ fontWeight: 700, color: '#334155' }}>No photos in this category.</div>
              <div style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
                Upload a photo to publish it to the public Photo Gallery and Campus Highlights.
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {galleryPhotos.map(item => (
                <PhotoAdminCard
                  key={item.id}
                  item={item}
                  onEdit={handleOpenPhotoModal}
                  onDelete={handleDeletePhoto}
                  onToggle={handleTogglePhoto}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* HERO SLIDE MODAL */}
      {heroModalOpen && (
        <div className="modal-overlay" onClick={() => setHeroModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingHero ? 'Edit Landing Banner Photo' : 'Upload New Landing Banner Photo'}
              </h3>
              <button onClick={() => setHeroModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer' }}>&times;</button>
            </div>
            <form onSubmit={handleSaveHero}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Banner Category Tag (e.g. CAMPUS OVERVIEW, CAREER LAUNCHPAD)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. CAMPUS OVERVIEW"
                    value={heroForm.tag}
                    onChange={e => setHeroForm({ ...heroForm, tag: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Banner Title *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Enter banner title / headline"
                    value={heroForm.title}
                    onChange={e => setHeroForm({ ...heroForm, title: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Banner Description *</label>
                  <textarea
                    rows="3"
                    required
                    className="form-control"
                    placeholder="Enter banner description shown on the landing page"
                    value={heroForm.description}
                    onChange={e => setHeroForm({ ...heroForm, description: e.target.value, caption: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Upload Banner Image File *</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={e => handleFileChange(e, (url) => setHeroForm({ ...heroForm, bgImage: url }), 'hero')}
                  />
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                    *Recommended size: 1920x800px. High resolution JPG or PNG.
                  </div>
                </div>

                {heroForm.bgImage && (
                  <div style={{ marginTop: '1rem', borderRadius: '8px', overflow: 'hidden', height: '140px', border: '1px solid #cbd5e1' }}>
                    <img src={heroForm.bgImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setHeroModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold">
                  {editingHero ? 'Update Slide' : 'Publish Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SHARED CAMPUS HIGHLIGHT / GALLERY PHOTO MODAL */}
      {photoModalOpen && (
        <div className="modal-overlay" onClick={() => setPhotoModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '620px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingPhoto ? 'Edit Category Photo' : 'Upload Category Photo'}
              </h3>
              <button onClick={() => setPhotoModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer' }}>&times;</button>
            </div>
            <form onSubmit={handleSavePhoto}>
              <div className="modal-body">
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af', padding: '0.65rem 0.85rem', borderRadius: '8px', fontSize: '0.8rem', marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={16} style={{ marginTop: '0.1rem', flexShrink: 0 }} />
                  <span>
                    This single record powers <strong>Campus Highlights</strong> on the landing page and the
                    <strong> Photo Gallery</strong> page. No duplicate upload is needed.
                  </span>
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select
                    className="form-control"
                    value={photoForm.category}
                    onChange={e => setPhotoForm({ ...photoForm, category: e.target.value })}
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                    Categories are shared with the Campus Highlights matrix.
                  </div>
                </div>

                <div className="form-group">
                  <label>Photo Title / Event Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={photoForm.title}
                    onChange={e => setPhotoForm({ ...photoForm, title: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Caption / Description</label>
                  <textarea
                    rows="3"
                    className="form-control"
                    value={photoForm.caption}
                    onChange={e => setPhotoForm({ ...photoForm, caption: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Upload Image File *</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={e => handleFileChange(e, (url) => setPhotoForm({ ...photoForm, imageUrl: url }))}
                  />
                </div>

                {photoForm.imageUrl && (
                  <div style={{ marginTop: '0.75rem', borderRadius: '8px', overflow: 'hidden', height: '150px', border: '1px solid #cbd5e1' }}>
                    <img src={photoForm.imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div className="form-group" style={{ marginBottom: 0, flex: '0 0 140px' }}>
                    <label>Display Order</label>
                    <input
                      type="number"
                      className="form-control"
                      value={photoForm.displayOrder}
                      onChange={e => setPhotoForm({ ...photoForm, displayOrder: Number(e.target.value) })}
                    />
                  </div>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginTop: '1.1rem' }}>
                    <input
                      type="checkbox"
                      checked={photoForm.active !== false}
                      onChange={e => setPhotoForm({ ...photoForm, active: e.target.checked })}
                    />
                    Publish live on both sections
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setPhotoModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold">
                  {editingPhoto ? 'Update Photo' : 'Publish Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
