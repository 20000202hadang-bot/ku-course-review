// KUrse - Application Engine

// 1. STATE & STORAGE MANAGEMENT
const STORAGE_KEYS = {
  COURSES: "kurse_courses_db",
  USER: "kurse_current_user",
  USERS_LIST: "kurse_registered_users",
  BOOKMARKS: "kurse_user_bookmarks"
};

// Initialize or reset localStorage database if old version is detected
const storedCoursesRaw = localStorage.getItem(STORAGE_KEYS.COURSES);
let mustInit = false;
if (!storedCoursesRaw) {
  mustInit = true;
} else {
  try {
    const parsed = JSON.parse(storedCoursesRaw);
    if (!parsed || parsed.length < 300 || !parsed[0].college || !parsed[0].college.includes("(")) {
      mustInit = true;
    }
  } catch (e) {
    mustInit = true;
  }
}

if (mustInit) {
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(window.INITIAL_COURSES));
  localStorage.removeItem(STORAGE_KEYS.BOOKMARKS); // Reset bookmarks to prevent mismatches
}

if (!localStorage.getItem(STORAGE_KEYS.USERS_LIST)) {
  localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) {
  localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify([]));
}

const state = {
  courses: JSON.parse(localStorage.getItem(STORAGE_KEYS.COURSES)),
  currentUser: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER)) || null,
  bookmarks: JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) || [],
  
  // Filtering state
  filters: {
    search: "",
    college: "",
    department: "",
    semesters: [],
    languages: [],
    types: [],
    onlyBookmarks: false
  },
  
  // Sorting state
  sort: "rating-desc",
  
  // Active course for details
  activeCourseId: null,
  
  // Modal tracking
  pendingVerificationUser: null,
  verificationCode: null,
  selectedReviewStars: 0
};

// Save helpers
function saveCoursesToStorage() {
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(state.courses));
}
function saveBookmarksToStorage() {
  localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(state.bookmarks));
}
function saveCurrentUserToStorage() {
  if (state.currentUser) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
}

// 2. ROUTING SYSTEM
function handleRoute() {
  const hash = window.location.hash || "#/explore";
  
  // Reset view visibility
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  
  if (hash.startsWith("#/course/")) {
    const courseId = hash.replace("#/course/", "");
    state.activeCourseId = courseId;
    document.getElementById("detail-view").classList.remove("hidden");
    renderCourseDetail(courseId);
  } else if (hash === "#/bookmarks") {
    state.filters.onlyBookmarks = true;
    document.getElementById("explore-view").classList.remove("hidden");
    document.getElementById("nav-bookmarks").classList.add("active");
    renderExplore();
  } else {
    // Default: explore
    state.filters.onlyBookmarks = false;
    document.getElementById("explore-view").classList.remove("hidden");
    document.getElementById("nav-explore").classList.add("active");
    renderExplore();
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 3. UI RENDERING ENGINES

// Toaster Notification System
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "";
  if (type === "success") {
    icon = `<svg style="width:20px;height:20px;fill:currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`;
  } else if (type === "danger") {
    icon = `<svg style="width:20px;height:20px;fill:currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
  } else {
    icon = `<svg style="width:20px;height:20px;fill:currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;
  }
  
  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
    <button class="toast-close">&times;</button>
  `;
  
  container.appendChild(toast);
  
  // Close handler
  toast.querySelector(".toast-close").addEventListener("click", () => {
    toast.remove();
  });
  
  // Auto remove
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = "slideInRight 0.3s reverse forwards";
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

// Render Header Navigation Block
function renderNavbar() {
  const userBlock = document.getElementById("user-nav-block");
  if (state.currentUser) {
    userBlock.innerHTML = `
      <div style="display:flex;align-items:center;gap:1rem;">
        <div style="text-align:right;">
          <div style="font-weight:700;font-size:0.95rem;">${state.currentUser.nickname}</div>
          <div style="font-size:0.75rem;color:var(--success);font-weight:600;display:flex;align-items:center;gap:0.25rem;">
            <svg style="width:12px;height:12px;fill:currentColor;" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            KU Verified
          </div>
        </div>
        <button class="btn-secondary" id="logout-btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Logout</button>
      </div>
    `;
    
    // Logout listener
    document.getElementById("logout-btn").addEventListener("click", () => {
      state.currentUser = null;
      saveCurrentUserToStorage();
      renderNavbar();
      showToast("Logged out successfully.", "info");
      // If we are on details page, refresh it to toggle writing privileges
      if (window.location.hash.startsWith("#/course/")) {
        renderCourseDetail(state.activeCourseId);
      }
    });
  } else {
    userBlock.innerHTML = `
      <button class="btn-primary" id="login-btn">
        <svg style="width:18px;height:18px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg>
        Login
      </button>
    `;
    
    document.getElementById("login-btn").addEventListener("click", () => {
      openModal("auth");
    });
  }
}

// Generate stars HTML block
function getStarsHTML(rating) {
  const roundedRating = Math.round(rating * 2) / 2; // round to nearest 0.5
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= roundedRating) {
      stars += `<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
    } else if (i - 0.5 === roundedRating) {
      stars += `<svg viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;
    } else {
      stars += `<svg viewBox="0 0 24 24" style="color:var(--text-muted)"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;
    }
  }
  return stars;
}

// Render Course Exploration Grid
function renderExplore() {
  const grid = document.getElementById("course-grid");
  grid.innerHTML = "";
  
  // Filter courses logic
  let filtered = state.courses.filter(course => {
    // Search
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      const matchName = course.name.toLowerCase().includes(q);
      const matchProf = course.professor.toLowerCase().includes(q);
      const matchId = course.id.toLowerCase().includes(q);
      if (!matchName && !matchProf && !matchId) return false;
    }
    
    // College
    if (state.filters.college && course.college !== state.filters.college) return false;
    
    // Department
    if (state.filters.department && course.department !== state.filters.department) return false;
    
    // Language
    if (state.filters.languages.length > 0 && !state.filters.languages.includes(course.language)) return false;
    
    // Type
    if (state.filters.types.length > 0 && !state.filters.types.includes(course.type)) return false;
    
    // Semester
    if (state.filters.semesters.length > 0) {
      const matchSem = course.semesters.some(sem => state.filters.semesters.includes(sem));
      if (!matchSem) return false;
    }
    
    // Bookmarks only
    if (state.filters.onlyBookmarks && !state.bookmarks.includes(course.id)) return false;
    
    return true;
  });
  
  // Sort courses logic
  filtered.sort((a, b) => {
    if (state.sort === "rating-desc") return b.rating - a.rating;
    if (state.sort === "reviews-desc") return b.reviewsCount - a.reviewsCount;
    if (state.sort === "name-asc") return a.name.localeCompare(b.name);
    return 0;
  });
  
  // Update result counter
  const resultTitle = state.filters.onlyBookmarks ? "Bookmarked Courses" : "Explore Courses";
  document.getElementById("results-count").textContent = `${filtered.length} ${filtered.length === 1 ? 'Course' : 'Courses'} Found`;
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <svg style="width:64px;height:64px;color:var(--text-muted);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
        <h3 style="font-size:1.5rem;margin-top:1rem;">No Courses Match Your Criteria</h3>
        <p style="color:var(--text-secondary);">Try clearing filters or search terms to browse all available options.</p>
      </div>
    `;
    return;
  }
  
  // Build cards
  filtered.forEach(course => {
    const isBookmarked = state.bookmarks.includes(course.id);
    const bookmarkClass = isBookmarked ? "card-bookmark-btn bookmarked" : "card-bookmark-btn";
    
    const isRequired = course.type === "Major Required";
    const typeTagClass = isRequired ? "card-type-tag required" : "card-type-tag";
    const langClass = course.language === "English" ? "meta-tag lang-en" : "meta-tag";
    
    const card = document.createElement("div");
    card.className = "course-card";
    card.setAttribute("data-id", course.id);
    
    card.innerHTML = `
      <div class="card-header">
        <span class="${typeTagClass}">${course.type}</span>
        <button class="${bookmarkClass}" data-course-id="${course.id}" aria-label="Bookmark Course">
          <svg style="width:20px;height:20px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      </div>
      <div class="course-id">${course.id}</div>
      <h3 class="course-name">${course.name}</h3>
      <div class="course-professor">${course.professor}</div>
      
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.25rem;">
        <span class="rating-badge">${course.rating.toFixed(1)}</span>
        <div class="rating-stars">${getStarsHTML(course.rating)}</div>
        <span style="font-size:0.8rem;color:var(--text-muted);">(${course.reviewsCount})</span>
      </div>
      
      <div class="card-meta">
        <span class="${langClass}">
          <svg style="width:12px;height:12px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          ${course.language}
        </span>
        <span class="meta-tag">
          <svg style="width:12px;height:12px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          ${course.department}
        </span>
        <span class="meta-tag">
          <svg style="width:12px;height:12px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
          English: ${course.foreignStudentInfo.englishRatio}%
        </span>
      </div>
    `;
    
    // Bookmark Toggle Click Handler
    card.querySelector(".card-bookmark-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const courseId = e.currentTarget.getAttribute("data-course-id");
      toggleBookmark(courseId);
    });
    
    // Main Card Navigation Click
    card.addEventListener("click", () => {
      window.location.hash = `#/course/${course.id}`;
    });
    
    grid.appendChild(card);
  });
}

// Render Course Details View
function renderCourseDetail(id) {
  const course = state.courses.find(c => c.id === id);
  if (!course) {
    showToast("Course not found.", "danger");
    window.location.hash = "#/explore";
    return;
  }
  
  // Bookmark details state
  const isBookmarked = state.bookmarks.includes(course.id);
  const bookmarkText = isBookmarked ? "Bookmarked" : "Bookmark Course";
  const bookmarkSVG = isBookmarked ? "fill:currentColor" : "fill:none";
  
  // Render main header block
  const headerCard = document.getElementById("detail-header-card");
  headerCard.innerHTML = `
    <div class="detail-header-top">
      <div class="detail-title-block">
        <span class="card-type-tag required" style="margin-bottom:0.5rem;display:inline-block;">${course.type}</span>
        <h1>${course.name}</h1>
        <div class="detail-meta-row">
          <span class="detail-meta-item" style="font-weight:600;color:var(--primary);">${course.id}</span>
          <span class="detail-meta-item">•</span>
          <span class="detail-meta-item">Faculty: <strong>${course.professor}</strong></span>
          <span class="detail-meta-item">•</span>
          <span class="detail-meta-item">${course.department} (${course.college})</span>
        </div>
      </div>
      
      <div class="detail-rating-block">
        <div class="detail-rating-number">${course.rating.toFixed(1)}</div>
        <div class="rating-stars detail-rating-stars">${getStarsHTML(course.rating)}</div>
        <div class="detail-rating-count">Based on ${course.reviewsCount} reviews</div>
      </div>
    </div>
    
    <div style="display:flex;gap:1rem;margin-top:2rem;">
      <button class="btn-primary" id="detail-bookmark-btn" style="box-shadow:none;">
        <svg style="width:18px;height:18px;${bookmarkSVG};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        <span>${bookmarkText}</span>
      </button>
      
      <div class="meta-tag lang-en" style="font-size:0.95rem;padding:0.5rem 1rem;">
        <svg style="width:16px;height:16px;margin-right:0.25rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
        Medium of Instruction: <strong>${course.language}</strong>
      </div>
    </div>
  `;
  
  // Bind Header Bookmark Event
  document.getElementById("detail-bookmark-btn").addEventListener("click", () => {
    toggleBookmark(course.id);
    renderCourseDetail(course.id); // Re-render to update UI
  });

  // Render Features Grid
  const featuresGrid = document.getElementById("detail-features-grid");
  featuresGrid.innerHTML = `
    <div class="feature-box">
      <span class="label">Homework load</span>
      <span class="value">${course.courseFeatures.homework}</span>
    </div>
    <div class="feature-box">
      <span class="label">Presentation required</span>
      <span class="value">${course.courseFeatures.presentation}</span>
    </div>
    <div class="feature-box">
      <span class="label">Primary assessment format</span>
      <span class="value">${course.courseFeatures.examType}</span>
    </div>
    <div class="feature-box">
      <span class="label">Attendance check</span>
      <span class="value">${course.courseFeatures.attendance}</span>
    </div>
  `;

  // Render Sidebar Foreign-Student Specific metrics
  const sidebarMetrics = document.getElementById("detail-metrics-card");
  sidebarMetrics.innerHTML = `
    <h3>International Student Metrics</h3>
    
    <div class="metric-row">
      <div class="metric-info">
        <span class="metric-label">English Usage Ratio</span>
        <span class="metric-value">${course.foreignStudentInfo.englishRatio}%</span>
      </div>
      <div class="metric-bar-bg">
        <div class="metric-bar-fill success" style="width: ${course.foreignStudentInfo.englishRatio}%"></div>
      </div>
      <p style="font-size:0.75rem;color:var(--text-muted);margin-top:0.25rem;">Lectures, textbooks, examinations, and project scopes in English.</p>
    </div>
    
    <div class="metric-row">
      <div class="metric-info">
        <span class="metric-label">Korean Barrier Difficulty</span>
        <span class="metric-value" style="color:var(--accent);">${course.foreignStudentInfo.koreanDifficulty}</span>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);font-weight:500;margin-bottom:0.25rem;">
        ${course.foreignStudentInfo.koreanDifficulty === 'Easy' ? 'Ideal for non-Korean speakers. Slides and communication are fully in English.' : 
          course.foreignStudentInfo.koreanDifficulty === 'Moderate' ? 'Some understanding of Korean is beneficial for secondary discussions.' : 
          'Demands high vocabulary/writing capabilities in Korean.'}
      </p>
    </div>
    
    <div class="metric-row">
      <div class="metric-info">
        <span class="metric-label">Global Recommend Ratio</span>
        <span class="metric-value">${course.foreignStudentInfo.recommendRatio}%</span>
      </div>
      <div class="metric-bar-bg">
        <div class="metric-bar-fill" style="width: ${course.foreignStudentInfo.recommendRatio}%"></div>
      </div>
      <p style="font-size:0.75rem;color:var(--text-muted);margin-top:0.25rem;">Percentage of international alumni who recommend this lecture.</p>
    </div>
  `;

  // Render Reviews List
  const reviewsList = document.getElementById("reviews-list");
  reviewsList.innerHTML = "";
  
  if (!course.reviews || course.reviews.length === 0) {
    reviewsList.innerHTML = `
      <div style="text-align:center;padding:3rem;background-color:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-md);color:var(--text-secondary);">
        <p>No reviews have been written for this class yet. Be the first to leave a review!</p>
      </div>
    `;
    return;
  }
  
  // Sort reviews: highest likes / recent dates
  const sortedReviews = [...course.reviews].sort((a, b) => b.likes - a.likes || new Date(b.date) - new Date(a.date));
  
  sortedReviews.forEach(review => {
    const isLiked = state.currentUser && review.likedBy && review.likedBy.includes(state.currentUser.email);
    const likeBtnClass = isLiked ? "help-btn liked" : "help-btn";
    
    const initial = review.author[0].toUpperCase();
    
    const revItem = document.createElement("div");
    revItem.className = "review-item";
    
    revItem.innerHTML = `
      <div class="review-item-header">
        <div class="review-author-info">
          <div class="author-avatar">${initial}</div>
          <div>
            <div class="author-name">${review.author}</div>
            <div class="review-semester">Taken in: ${review.semester}</div>
          </div>
        </div>
        
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <div class="rating-stars">${getStarsHTML(review.rating)}</div>
          <span style="font-weight:700;color:var(--accent);">${review.rating}/5</span>
        </div>
      </div>
      
      <p class="review-text">${review.text}</p>
      
      <div class="review-item-meta">
        <span class="meta-tag">English: ${review.englishRatio}%</span>
        <span class="meta-tag">Korean Barrier: ${review.koreanDifficulty}</span>
        <span class="meta-tag">Homework: ${review.homework}</span>
        <span class="meta-tag">Presentation: ${review.presentation}</span>
        <span class="meta-tag">Exam: ${review.examType}</span>
        <span class="meta-tag">Attendance: ${review.attendance}</span>
      </div>
      
      <div class="review-footer">
        <span class="review-date">Published on ${review.date}</span>
        <button class="${likeBtnClass}" data-review-id="${review.id}">
          <svg style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
          Helpful (${review.likes})
        </button>
      </div>
    `;
    
    // Helpful Button Click
    revItem.querySelector(".help-btn").addEventListener("click", () => {
      toggleReviewLike(course.id, review.id);
    });
    
    reviewsList.appendChild(revItem);
  });
}

// 4. BUSINESS LOGIC OPERATIONS

// Bookmark Toggle
function toggleBookmark(courseId) {
  const index = state.bookmarks.indexOf(courseId);
  if (index === -1) {
    state.bookmarks.push(courseId);
    showToast(`Bookmarked ${courseId}.`, "success");
  } else {
    state.bookmarks.splice(index, 1);
    showToast(`Removed bookmark for ${courseId}.`, "info");
  }
  saveBookmarksToStorage();
  
  // If we are currently looking at bookmark view, refresh explore list
  if (window.location.hash === "#/bookmarks") {
    renderExplore();
  } else if (window.location.hash === "#/explore") {
    // Refresh card elements
    renderExplore();
  }
}

// Review Like Toggle
function toggleReviewLike(courseId, reviewId) {
  if (!state.currentUser) {
    showToast("Please log in to vote on reviews.", "info");
    openModal("auth");
    return;
  }
  
  const course = state.courses.find(c => c.id === courseId);
  if (!course) return;
  
  const review = course.reviews.find(r => r.id === reviewId);
  if (!review) return;
  
  if (!review.likedBy) {
    review.likedBy = [];
  }
  
  const userEmail = state.currentUser.email;
  const likedIndex = review.likedBy.indexOf(userEmail);
  
  if (likedIndex === -1) {
    review.likedBy.push(userEmail);
    review.likes += 1;
    showToast("Marked review as helpful.", "success");
  } else {
    review.likedBy.splice(likedIndex, 1);
    review.likes -= 1;
    showToast("Removed helpful marker.", "info");
  }
  
  saveCoursesToStorage();
  renderCourseDetail(courseId);
}

// Write Review Submit Handler
function handleReviewSubmit(e) {
  e.preventDefault();
  
  if (!state.currentUser) {
    showToast("Authentication required.", "danger");
    openModal("auth");
    return;
  }
  
  const courseId = state.activeCourseId;
  const course = state.courses.find(c => c.id === courseId);
  if (!course) return;
  
  const rating = state.selectedReviewStars;
  if (rating === 0) {
    showToast("Please select a star rating.", "info");
    return;
  }
  
  const text = document.getElementById("review-text").value.trim();
  const semester = document.getElementById("review-semester").value;
  const anonymous = document.getElementById("review-anonymous").checked;
  
  const englishRatio = parseInt(document.getElementById("review-english-ratio").value);
  const koreanDifficulty = document.getElementById("review-korean-diff").value;
  const recommend = document.getElementById("review-recommend").value === "true";
  
  const homework = document.getElementById("review-homework").value;
  const presentation = document.getElementById("review-presentation").value;
  const examType = document.getElementById("review-exam").value;
  const attendance = document.getElementById("review-attendance").value;
  
  const authorName = anonymous ? "Anonymous" : state.currentUser.nickname;
  const today = new Date().toISOString().split('T')[0];
  
  const newReview = {
    id: "rev_" + Date.now(),
    author: authorName,
    rating: rating,
    semester: semester,
    text: text,
    date: today,
    likes: 0,
    likedBy: [],
    englishRatio: englishRatio,
    koreanDifficulty: koreanDifficulty,
    recommend: recommend,
    homework: homework,
    presentation: presentation,
    examType: examType,
    attendance: attendance
  };
  
  // Push review and recalculate averages
  course.reviews.push(newReview);
  course.reviewsCount = course.reviews.length;
  
  // Recalculate stars average
  const totalStars = course.reviews.reduce((sum, r) => sum + r.rating, 0);
  course.rating = totalStars / course.reviewsCount;
  
  // Recalculate foreign stats
  const totalEnglish = course.reviews.reduce((sum, r) => sum + r.englishRatio, 0);
  course.foreignStudentInfo.englishRatio = Math.round(totalEnglish / course.reviewsCount);
  
  const totalRecommends = course.reviews.reduce((sum, r) => sum + (r.recommend ? 1 : 0), 0);
  course.foreignStudentInfo.recommendRatio = Math.round((totalRecommends / course.reviewsCount) * 100);
  
  // Recalculate Korean difficulty (majority vote)
  const diffs = course.reviews.map(r => r.koreanDifficulty);
  const counts = { Easy: 0, Moderate: 0, Hard: 0 };
  diffs.forEach(d => counts[d] = (counts[d] || 0) + 1);
  let modeDiff = "Easy";
  if (counts.Moderate >= counts.Easy && counts.Moderate >= counts.Hard) modeDiff = "Moderate";
  if (counts.Hard >= counts.Easy && counts.Hard >= counts.Moderate) modeDiff = "Hard";
  course.foreignStudentInfo.koreanDifficulty = modeDiff;
  
  // Update attributes (homework, exams, presentations, attendance) to match most recent
  course.courseFeatures.homework = homework;
  course.courseFeatures.presentation = presentation;
  course.courseFeatures.examType = examType;
  course.courseFeatures.attendance = attendance;
  
  saveCoursesToStorage();
  closeModal("review");
  
  // Reset Form
  document.getElementById("review-form").reset();
  resetStarRatingInput();
  
  showToast("Your review has been successfully posted!", "success");
  renderCourseDetail(courseId);
}

// 5. AUTHENTICATION PROCEDURES (MOCKED SIGN UP & EMAIL VERIFICATION FLOW)
function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;
  
  if (!email.endsWith("@korea.ac.kr")) {
    showToast("Access Restricted. Requires a valid Korea University email (@korea.ac.kr)", "danger");
    return;
  }
  
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_LIST));
  const user = users.find(u => u.email === email && u.password === pass);
  
  if (user) {
    state.currentUser = user;
    saveCurrentUserToStorage();
    renderNavbar();
    closeModal("auth");
    showToast(`Welcome back, ${user.nickname}!`, "success");
    // Refresh page details view to enable review forms
    if (window.location.hash.startsWith("#/course/")) {
      renderCourseDetail(state.activeCourseId);
    }
  } else {
    showToast("Invalid credentials. If you are new, please Sign Up first.", "danger");
  }
}

function handleSignupSubmit(e) {
  e.preventDefault();
  const nickname = document.getElementById("signup-nickname").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const pass = document.getElementById("signup-pass").value;
  
  if (!email.endsWith("@korea.ac.kr")) {
    showToast("A valid @korea.ac.kr email is required.", "danger");
    return;
  }
  
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_LIST));
  if (users.some(u => u.email === email)) {
    showToast("This email is already registered.", "info");
    return;
  }
  
  // Trigger simulated verification
  state.pendingVerificationUser = { nickname, email, password: pass };
  state.verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Update verification code in modal simulation container
  document.getElementById("simulation-verification-code").textContent = state.verificationCode;
  
  closeModal("auth");
  openModal("verification");
  
  showToast("Verification code generated in Sandbox emitter below.", "info");
}

function handleVerificationSubmit(e) {
  e.preventDefault();
  const enteredCode = document.getElementById("verification-code-input").value.trim();
  
  if (enteredCode === state.verificationCode) {
    // Success: register user
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_LIST));
    users.push(state.pendingVerificationUser);
    localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(users));
    
    // Log in user
    state.currentUser = state.pendingVerificationUser;
    saveCurrentUserToStorage();
    
    // Reset verification states
    state.pendingVerificationUser = null;
    state.verificationCode = null;
    document.getElementById("verification-code-input").value = "";
    
    renderNavbar();
    closeModal("verification");
    showToast("Account activated successfully! Welcome to KUrse.", "success");
    
    if (window.location.hash.startsWith("#/course/")) {
      renderCourseDetail(state.activeCourseId);
    }
  } else {
    showToast("Incorrect verification code. Please check and try again.", "danger");
  }
}

// 6. EVENT BINDINGS & DOM CONTROLS

// Modal visibility helpers
function openModal(modalType) {
  let modal;
  if (modalType === "auth") modal = document.getElementById("auth-modal");
  else if (modalType === "verification") modal = document.getElementById("verification-modal");
  else if (modalType === "review") modal = document.getElementById("review-modal");
  
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // disable body scrolling
  }
}

function closeModal(modalType) {
  let modal;
  if (modalType === "auth") modal = document.getElementById("auth-modal");
  else if (modalType === "verification") modal = document.getElementById("verification-modal");
  else if (modalType === "review") modal = document.getElementById("review-modal");
  
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // restore scrolling
  }
}

function resetStarRatingInput() {
  state.selectedReviewStars = 0;
  document.getElementById("review-rating-val").value = "";
  document.querySelectorAll("#review-star-input .star-input-btn").forEach(btn => {
    btn.classList.remove("active");
  });
}

// Populate Filter Options (Colleges & Departments)
function initFilterPickers() {
  const collegeSelect = document.getElementById("filter-college");
  const deptSelect = document.getElementById("filter-dept");
  
  // Populate Colleges
  for (const college in window.COLLEGES_AND_DEPARTMENTS) {
    const opt = document.createElement("option");
    opt.value = college;
    opt.textContent = college;
    collegeSelect.appendChild(opt);
  }
  
  collegeSelect.addEventListener("change", (e) => {
    const selectedColl = e.target.value;
    state.filters.college = selectedColl;
    state.filters.department = ""; // reset dept on college change
    
    deptSelect.innerHTML = `<option value="">All Departments</option>`;
    
    if (selectedColl) {
      deptSelect.disabled = false;
      const depts = window.COLLEGES_AND_DEPARTMENTS[selectedColl];
      depts.forEach(dept => {
        const opt = document.createElement("option");
        opt.value = dept;
        opt.textContent = dept;
        deptSelect.appendChild(opt);
      });
    } else {
      deptSelect.disabled = true;
      deptSelect.innerHTML = `<option value="">Select College First</option>`;
    }
    
    renderExplore();
  });
  
  deptSelect.addEventListener("change", (e) => {
    state.filters.department = e.target.value;
    renderExplore();
  });
}

// Bind all listeners
function bindEventListeners() {
  // Theme Toggle Button
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    
    // Toggle icon SVGs
    if (nextTheme === "dark") {
      document.getElementById("theme-icon-moon").classList.remove("hidden");
      document.getElementById("theme-icon-sun").classList.add("hidden");
    } else {
      document.getElementById("theme-icon-moon").classList.add("hidden");
      document.getElementById("theme-icon-sun").classList.remove("hidden");
    }
  });

  // Search Input Handler
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.filters.search = e.target.value.trim();
    renderExplore();
  });
  
  // Filter checkboxes (Semesters, Languages, Types)
  document.querySelectorAll(".filter-semester").forEach(box => {
    box.addEventListener("change", () => {
      state.filters.semesters = Array.from(document.querySelectorAll(".filter-semester:checked")).map(b => b.value);
      renderExplore();
    });
  });
  
  document.querySelectorAll(".filter-lang").forEach(box => {
    box.addEventListener("change", () => {
      state.filters.languages = Array.from(document.querySelectorAll(".filter-lang:checked")).map(b => b.value);
      renderExplore();
    });
  });
  
  document.querySelectorAll(".filter-type").forEach(box => {
    box.addEventListener("change", () => {
      state.filters.types = Array.from(document.querySelectorAll(".filter-type:checked")).map(b => b.value);
      renderExplore();
    });
  });
  
  // Sort selection
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderExplore();
  });
  
  // Reset Filters Button
  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    document.getElementById("filter-college").value = "";
    
    const deptSelect = document.getElementById("filter-dept");
    deptSelect.value = "";
    deptSelect.disabled = true;
    deptSelect.innerHTML = `<option value="">Select College First</option>`;
    
    document.querySelectorAll(".filter-semester, .filter-lang, .filter-type").forEach(box => box.checked = false);
    
    state.filters = {
      search: "",
      college: "",
      department: "",
      semesters: [],
      languages: [],
      types: [],
      onlyBookmarks: state.filters.onlyBookmarks // keep bookmarks filter state
    };
    
    renderExplore();
    showToast("Filters cleared.", "info");
  });

  // Back Button inside detail view
  document.getElementById("detail-back-btn").addEventListener("click", () => {
    // Navigate back in history or default hash
    window.location.hash = "#/explore";
  });

  // Modal Closers
  document.getElementById("auth-modal-close").addEventListener("click", () => closeModal("auth"));
  document.getElementById("verify-modal-close").addEventListener("click", () => closeModal("verification"));
  document.getElementById("review-modal-close").addEventListener("click", () => closeModal("review"));

  // Outside click closes modal
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal("auth");
      closeModal("verification");
      closeModal("review");
    }
  });

  // Auth Modal Tab Toggles
  const tabLogin = document.getElementById("tab-login-btn");
  const tabSignup = document.getElementById("tab-signup-btn");
  const formLogin = document.getElementById("login-form");
  const formSignup = document.getElementById("signup-form");
  
  tabLogin.addEventListener("click", () => {
    tabLogin.style.color = "var(--primary)";
    tabLogin.style.borderBottom = "2px solid var(--primary)";
    tabSignup.style.color = "var(--text-secondary)";
    tabSignup.style.borderBottom = "none";
    formLogin.classList.remove("hidden");
    formSignup.classList.add("hidden");
    document.getElementById("auth-modal-title").textContent = "Welcome back to KUrse";
    document.getElementById("auth-modal-desc").textContent = "Login to share reviews and bookmark courses.";
  });

  tabSignup.addEventListener("click", () => {
    tabSignup.style.color = "var(--primary)";
    tabSignup.style.borderBottom = "2px solid var(--primary)";
    tabLogin.style.color = "var(--text-secondary)";
    tabLogin.style.borderBottom = "none";
    formSignup.classList.remove("hidden");
    formLogin.classList.add("hidden");
    document.getElementById("auth-modal-title").textContent = "Create KU Account";
    document.getElementById("auth-modal-desc").textContent = "Enter your Korea University email to start verifying.";
  });

  // Form Submission Listeners
  formLogin.addEventListener("submit", handleLoginSubmit);
  formSignup.addEventListener("submit", handleSignupSubmit);
  document.getElementById("verification-form").addEventListener("submit", handleVerificationSubmit);
  document.getElementById("review-form").addEventListener("submit", handleReviewSubmit);

  // Write Review Button click trigger
  document.getElementById("write-review-btn").addEventListener("click", () => {
    if (!state.currentUser) {
      showToast("Verification required. Please log in first.", "info");
      openModal("auth");
    } else {
      openModal("review");
      // Set title on modal to indicate which course we are writing for
      const course = state.courses.find(c => c.id === state.activeCourseId);
      if (course) {
        document.getElementById("review-modal-subtitle").textContent = `Reviewing: ${course.id} - ${course.name}`;
      }
    }
  });

  // Star input selection logic
  const starsContainer = document.getElementById("review-star-input");
  const starBtns = starsContainer.querySelectorAll(".star-input-btn");
  
  starBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = parseInt(btn.getAttribute("data-value"));
      state.selectedReviewStars = val;
      document.getElementById("review-rating-val").value = val;
      
      // Update UI stars
      starBtns.forEach(b => {
        const bVal = parseInt(b.getAttribute("data-value"));
        if (bVal <= val) {
          b.classList.add("active");
        } else {
          b.classList.remove("active");
        }
      });
    });
  });

  // Review Slider Dynamic Value Display
  const englishSlider = document.getElementById("review-english-ratio");
  const englishVal = document.getElementById("english-ratio-val");
  englishSlider.addEventListener("input", (e) => {
    englishVal.textContent = `${e.target.value}%`;
  });
}

// 7. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initFilterPickers();
  bindEventListeners();
  renderNavbar();
  
  // Router initialization
  window.addEventListener("hashchange", handleRoute);
  handleRoute(); // initial trigger
});
