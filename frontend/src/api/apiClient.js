const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || 'http://localhost:8080';
const API_BASE = `${API_ORIGIN}/api/v1`;

/**
 * Resolves a backend-relative file path (e.g. /api/v1/public/files/...) into an
 * absolute URL. Absolute URLs and inline data URLs are returned unchanged.
 */
export function resolveAssetUrl(url) {
  if (!url) return '';
  if (url.startsWith('data:') || url.startsWith('blob:') || /^https?:\/\//i.test(url)) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${API_ORIGIN}${url}`;
  }
  return url;
}

function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, value);
    }
  });
  const query = search.toString();
  return query ? `?${query}` : '';
}

function getAuthHeaders(isJson = true) {
  const token = localStorage.getItem('iifccms_auth_token');
  const headers = { Accept: 'application/json' };
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function clearSession() {
  localStorage.removeItem('iifccms_auth_token');
  localStorage.removeItem('iifccms_auth_user');
  window.dispatchEvent(new CustomEvent('iifccms:auth-changed', { detail: { authenticated: false } }));
}

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const timeoutMs = options.timeoutMs ?? (isFormData ? 30000 : 5000);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: options.signal || controller.signal,
      headers: {
        ...getAuthHeaders(!isFormData),
        ...(options.headers || {})
      }
    });
  } catch (networkError) {
    const error = new Error(
      networkError.name === 'AbortError'
        ? 'Backend request timed out. Showing default website data.'
        : 'Unable to reach the IIFCCMS server. Please check that the backend is running.'
    );
    error.cause = networkError;
    error.status = 0;
    throw error;
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    let message = errText;
    try {
      const parsed = JSON.parse(errText);
      message = parsed.message || parsed.error || errText;
    } catch {
      // Keep the raw response text when the body is not JSON.
    }

    if (res.status === 401) {
      clearSession();
    }

    const error = new Error(message || `HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }

  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export const apiClient = {
  // Authentication
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: email, password })
    }),

  getMe: () => request('/auth/me'),
  getAuthStatus: () => request('/auth/status'),
  changePassword: (oldPassword, newPassword) =>
    request('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword })
    }),

  // File Uploads
  uploadAdminFile: (file, folder = 'general') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    return request('/admin/upload', { method: 'POST', body: formData });
  },

  uploadPublicFile: (file, folder = 'applications') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    return request('/public/upload', { method: 'POST', body: formData });
  },

  // Public GETs
  getPublicCourses: () => request('/public/courses'),
  getPublicCourse: (code) => request(`/public/courses/${encodeURIComponent(code)}`),
  getPublicNotices: () => request('/public/notices'),
  getPublicNoticeCategories: () => request('/public/notice-categories'),
  getPublicPinnedNotices: () => request('/public/notices/pinned'),
  getPublicNotice: (slug) => request(`/public/notices/${encodeURIComponent(slug)}`),
  getPublicFaculty: (departmentId) =>
    request(`/public/faculty${buildQuery({ departmentId })}`),
  getPublicGovernance: (committeeType) =>
    request(`/public/governance${buildQuery({ committeeType })}`),
  getPublicPrincipalDesk: () => request('/public/principal-desk'),
  getPublicRegulatoryDocs: (docType) =>
    request(`/public/regulatory-docs${buildQuery({ docType })}`),
  getPublicSocialInitiatives: () => request('/public/social-initiatives'),
  getPublicScholarships: () => request('/public/scholarships'),
  getPublicFeeParticulars: () => request('/public/fee-particulars'),
  getPublicFacilities: (sectionType) =>
    request(`/public/facilities${buildQuery({ sectionType })}`),
  getPublicGallery: (category) =>
    request(`/public/gallery${buildQuery({ category })}`),
  getPublicGalleryCategories: () => request('/public/gallery/categories'),
  getPublicHeroSlides: () => request('/public/hero-slides'),
  getPublicTestimonials: () => request('/public/testimonials'),
  getPublicCampusUpdates: (updateType) =>
    request(`/public/campus-updates${buildQuery({ updateType })}`),
  getPublicWeblinks: () => request('/public/weblinks'),
  getPublicConfigurations: () => request('/public/configurations'),

  // Public POSTs & status lookup
  submitApplication: (payload, courseId) =>
    request(`/public/admissions/apply${buildQuery({ courseId })}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getApplicationStatus: (applicationId) =>
    request(`/public/admissions/status/${encodeURIComponent(applicationId)}`),
  submitInquiry: (payload) =>
    request('/public/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Admin Dashboard
  getDashboardStats: () => request('/admin/dashboard/stats'),

  // Admin Admissions
  getAdminAdmissions: (params = {}) => {
    const filters = typeof params === 'number' ? { page: params, size: 100 } : params;
    return request(`/admin/admissions${buildQuery({ page: 0, size: 100, ...filters })}`);
  },
  getAdminAdmission: (id) => request(`/admin/admissions/${id}`),
  updateAdmissionStatus: (id, status, counselorNotes) =>
    request(`/admin/admissions/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, counselorNotes })
    }),
  deleteAdmission: (id) =>
    request(`/admin/admissions/${id}`, { method: 'DELETE' }),

  // Admin Courses
  getAdminCourses: () => request('/admin/courses'),
  createCourse: (payload) =>
    request('/admin/courses', { method: 'POST', body: JSON.stringify(payload) }),
  updateCourse: (id, payload) =>
    request(`/admin/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  toggleCourseAdmissions: (id) =>
    request(`/admin/courses/${id}/toggle-admissions`, { method: 'PATCH' }),
  deleteCourse: (id) =>
    request(`/admin/courses/${id}`, { method: 'DELETE' }),

  // Admin Notices
  getAdminNotices: (category) => request(`/admin/notices${buildQuery({ category })}`),
  getAdminNoticeCategories: () => request('/admin/notice-categories'),
  createNotice: (payload, categoryId, category) =>
    request(`/admin/notices${buildQuery({ categoryId, category })}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateNotice: (id, payload, categoryId, category) =>
    request(`/admin/notices/${id}${buildQuery({ categoryId, category })}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  deleteNotice: (id) =>
    request(`/admin/notices/${id}`, { method: 'DELETE' }),

  // Admin Faculty
  getAdminFaculty: () => request('/admin/faculty'),
  createFaculty: (payload, departmentId) =>
    request(`/admin/faculty${buildQuery({ departmentId })}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateFaculty: (id, payload, departmentId) =>
    request(`/admin/faculty/${id}${buildQuery({ departmentId })}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  deleteFaculty: (id) =>
    request(`/admin/faculty/${id}`, { method: 'DELETE' }),

  // Admin Governance & Principal's Desk
  getAdminGovernance: () => request('/admin/governance'),
  createGovernanceMember: (payload) =>
    request('/admin/governance', { method: 'POST', body: JSON.stringify(payload) }),
  updateGovernanceMember: (id, payload) =>
    request(`/admin/governance/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteGovernanceMember: (id) =>
    request(`/admin/governance/${id}`, { method: 'DELETE' }),

  getAdminPrincipalDesk: () => request('/admin/principal-desk'),
  createPrincipalDesk: (payload) =>
    request('/admin/principal-desk', { method: 'POST', body: JSON.stringify(payload) }),
  updatePrincipalDesk: (id, payload) =>
    request(`/admin/principal-desk/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deletePrincipalDesk: (id) =>
    request(`/admin/principal-desk/${id}`, { method: 'DELETE' }),

  // Admin Regulatory Docs & Social Initiatives
  getAdminRegulatoryDocs: (docType) =>
    request(`/admin/regulatory-docs${buildQuery({ docType })}`),
  createRegulatoryDoc: (payload) =>
    request('/admin/regulatory-docs', { method: 'POST', body: JSON.stringify(payload) }),
  updateRegulatoryDoc: (id, payload) =>
    request(`/admin/regulatory-docs/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteRegulatoryDoc: (id) =>
    request(`/admin/regulatory-docs/${id}`, { method: 'DELETE' }),

  getAdminSocialInitiatives: () => request('/admin/social-initiatives'),
  createSocialInitiative: (payload) =>
    request('/admin/social-initiatives', { method: 'POST', body: JSON.stringify(payload) }),
  updateSocialInitiative: (id, payload) =>
    request(`/admin/social-initiatives/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSocialInitiative: (id) =>
    request(`/admin/social-initiatives/${id}`, { method: 'DELETE' }),

  // Admin Scholarships & Fee Particulars
  getAdminScholarships: () => request('/admin/scholarships'),
  createScholarship: (payload) =>
    request('/admin/scholarships', { method: 'POST', body: JSON.stringify(payload) }),
  updateScholarship: (id, payload) =>
    request(`/admin/scholarships/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteScholarship: (id) =>
    request(`/admin/scholarships/${id}`, { method: 'DELETE' }),

  getAdminFeeParticulars: () => request('/admin/fee-particulars'),
  createFeeParticular: (payload) =>
    request('/admin/fee-particulars', { method: 'POST', body: JSON.stringify(payload) }),
  updateFeeParticular: (id, payload) =>
    request(`/admin/fee-particulars/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteFeeParticular: (id) =>
    request(`/admin/fee-particulars/${id}`, { method: 'DELETE' }),

  // Admin Facilities
  getAdminFacilities: (sectionType) =>
    request(`/admin/facilities${buildQuery({ sectionType })}`),
  createFacility: (payload) =>
    request('/admin/facilities', { method: 'POST', body: JSON.stringify(payload) }),
  updateFacility: (id, payload) =>
    request(`/admin/facilities/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteFacility: (id) =>
    request(`/admin/facilities/${id}`, { method: 'DELETE' }),

  // Admin Gallery & Hero Slides & Testimonials
  getAdminGallery: (category) =>
    request(`/admin/gallery${buildQuery({ category })}`),
  getAdminGalleryCategories: () => request('/admin/gallery/categories'),
  createGalleryItem: (payload) =>
    request('/admin/gallery', { method: 'POST', body: JSON.stringify(payload) }),
  updateGalleryItem: (id, payload) =>
    request(`/admin/gallery/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteGalleryItem: (id) =>
    request(`/admin/gallery/${id}`, { method: 'DELETE' }),

  getAdminHeroSlides: () => request('/admin/hero-slides'),
  createHeroSlide: (payload) =>
    request('/admin/hero-slides', { method: 'POST', body: JSON.stringify(payload) }),
  updateHeroSlide: (id, payload) =>
    request(`/admin/hero-slides/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteHeroSlide: (id) =>
    request(`/admin/hero-slides/${id}`, { method: 'DELETE' }),

  getAdminTestimonials: () => request('/admin/testimonials'),
  createTestimonial: (payload) =>
    request('/admin/testimonials', { method: 'POST', body: JSON.stringify(payload) }),
  updateTestimonial: (id, payload) =>
    request(`/admin/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteTestimonial: (id) =>
    request(`/admin/testimonials/${id}`, { method: 'DELETE' }),

  // Admin Campus Updates & Weblinks
  getAdminCampusUpdates: (updateType) =>
    request(`/admin/campus-updates${buildQuery({ updateType })}`),
  createCampusUpdate: (payload) =>
    request('/admin/campus-updates', { method: 'POST', body: JSON.stringify(payload) }),
  updateCampusUpdate: (id, payload) =>
    request(`/admin/campus-updates/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCampusUpdate: (id) =>
    request(`/admin/campus-updates/${id}`, { method: 'DELETE' }),

  getAdminWeblinks: () => request('/admin/weblinks'),
  createWeblink: (payload) =>
    request('/admin/weblinks', { method: 'POST', body: JSON.stringify(payload) }),
  updateWeblink: (id, payload) =>
    request(`/admin/weblinks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteWeblink: (id) =>
    request(`/admin/weblinks/${id}`, { method: 'DELETE' }),

  // Admin Inquiries & Site Configurations
  getAdminInquiries: (params = {}) =>
    request(`/admin/inquiries${buildQuery({ page: 0, size: 100, ...params })}`),
  updateInquiryStatus: (id, status) =>
    request(`/admin/inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),
  getAdminConfigurations: () => request('/admin/configurations'),
  saveConfiguration: (configKey, configValue, description) =>
    request('/admin/configurations', {
      method: 'POST',
      body: JSON.stringify({ configKey, configValue, description })
    })
};
