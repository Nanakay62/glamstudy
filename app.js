// app.js - Glamorous Nails Training Portal

// Video Data
const videoData = [
  {
    "format": "Short",
    "category": "Polygel & Acrylic Sculpting",
    "id": "LzGXO-UPIZ4",
    "url": "https://youtube.com/shorts/LzGXO-UPIZ4?si=ubApVvXs9BZPgtjL",
    "title": "Learn Acrylic, Polygel, and Soft Gel Basics"
  },
  {
    "format": "Short",
    "category": "Polygel & Acrylic Sculpting",
    "id": "KoTGGH2_ETo",
    "url": "https://youtube.com/shorts/KoTGGH2_ETo?si=QT1pG-y-GD0Y3mY9",
    "title": "Quick Polygel Form Placement"
  },
  {
    "format": "Short",
    "category": "Polygel & Acrylic Sculpting",
    "id": "rjC1_DHyV5E",
    "url": "https://youtube.com/shorts/rjC1_DHyV5E?si=HGOpaXxd0svO67h3",
    "title": "Speed Acrylic Application Hacks"
  },
  {
    "format": "Short",
    "category": "Gel-X & Full-Cover Extensions",
    "id": "ZZzF0BjEtOg",
    "url": "https://youtube.com/shorts/ZZzF0BjEtOg?si=bkUF6HoTjFH2NzP0",
    "title": "Perfecting the Gel-X Cuticle Flush"
  },
  {
    "format": "Short",
    "category": "Gel-X & Full-Cover Extensions",
    "id": "3ZgOrduZYXg",
    "url": "https://youtube.com/shorts/3ZgOrduZYXg?si=IknQ0AHpWr30tGlE",
    "title": "Flawless Soft Gel Tip Bonding"
  },
  {
    "format": "Short",
    "category": "Gel-X & Full-Cover Extensions",
    "id": "-GUHmqjQHnY",
    "url": "https://youtube.com/shorts/-GUHmqjQHnY?si=m1gmBLvcVtdTgq9K",
    "title": "Seamless Extension Blending"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "DlaiIxYcgZw",
    "url": "https://youtube.com/shorts/DlaiIxYcgZw?si=r6MDaCIXkXiHK4uo",
    "title": "Pinterest Micro-French Guide"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "au5YSvYSDs4",
    "url": "https://youtube.com/shorts/au5YSvYSDs4?si=OB5SlHXg3H_I6lJ",
    "title": "Chrome Pigment Burnishing Hacks"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "REc9eYn0fNI",
    "url": "https://youtube.com/shorts/REc9eYn0fNI?si=kUXCQLWqI8t6-aXB",
    "title": "3D Sculpting Gel Mastery"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "w3xDJf8z0R4",
    "url": "https://youtube.com/shorts/w3xDJf8z0R4?si=QBChnfKgflpQW70Z",
    "title": "Viral Tortoiseshell Layering"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "GTd_JTYQGyY",
    "url": "https://youtube.com/shorts/GTd_JTYQGyY?si=eZvwOsyi13cwKkoi",
    "title": "Encapsulated Glitter Inlays"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "O7cPgFkGTiY",
    "url": "https://youtube.com/shorts/O7cPgFkGTiY?si=ts5FVtPbqpKi_Okn",
    "title": "Line Work Precision Drills"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "iN996jw0iVs",
    "url": "https://youtube.com/shorts/iN996jw0iVs?si=8jHLQqrJgYo-49ly",
    "title": "Perfecting Velvet Cat-Eye Nails"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "Wux9bbetVew",
    "url": "https://youtube.com/shorts/Wux9bbetVew?si=49BmgdCSEIMz_bSb",
    "title": "Securing Chunky Charms Permanently"
  },
  {
    "format": "Short",
    "category": "Precision Nail Art & Trending Aesthetics",
    "id": "F2sHGYevuoI",
    "url": "https://youtube.com/shorts/F2sHGYevuoI?si=WqaYwC-mwMs5QF-F",
    "title": "Ombré Blending Workflows"
  },
  {
    "format": "Long-Form",
    "category": "Core Systems: Polygel & Extensions",
    "id": "39lqNylLYpQ",
    "url": "https://youtu.be/39lqNylLYpQ?si=8PKJH-WBE3KSL296",
    "title": "Polygel Nail Masterclass for Beginners"
  },
  {
    "format": "Long-Form",
    "category": "Core Systems: Polygel & Extensions",
    "id": "Ne-bND7Igjo",
    "url": "https://youtu.be/Ne-bND7Igjo?si=Le-cRGEmsAjU7zYb",
    "title": "Ultimate Foundation Prep & Easy Extension Overlay"
  },
  {
    "format": "Long-Form",
    "category": "Core Systems: Polygel & Extensions",
    "id": "NHhe3IcOfx8",
    "url": "https://youtu.be/NHhe3IcOfx8?si=8tk50_guskF4s20v",
    "title": "Advanced E-File Cuticle Prep Workflows"
  },
  {
    "format": "Long-Form",
    "category": "Core Systems: Polygel & Extensions",
    "id": "wTfJtODpgBk",
    "url": "https://youtu.be/wTfJtODpgBk?si=tjzCJPtlWFveLY05",
    "title": "The Lazy Girl Polygel Method"
  },
  {
    "format": "Long-Form",
    "category": "Structural Mechanics & Problem Solving",
    "id": "VspmmMUV19g",
    "url": "https://youtu.be/VspmmMUV19g?si=1DisCDT4oKo6RqA9",
    "title": "Perfecting the Apex & Structural Architecture"
  },
  {
    "format": "Long-Form",
    "category": "Structural Mechanics & Problem Solving",
    "id": "-AKOe5Xhfz4",
    "url": "https://youtu.be/-AKOe5Xhfz4?si=xPQknu_olteqzeNc",
    "title": "Troubleshooting Gel Lifting & Air Pockets"
  },
  {
    "format": "Long-Form",
    "category": "Structural Mechanics & Problem Solving",
    "id": "-KBoQyyaZ6I",
    "url": "https://youtu.be/-KBoQyyaZ6I?si=yKT7vgspEgCrRkHY",
    "title": "Mastering Salon Shapes: Square, Almond, and Coffin"
  },
  {
    "format": "Long-Form",
    "category": "Structural Mechanics & Problem Solving",
    "id": "-4NfF0bBWMs",
    "url": "https://youtu.be/-4NfF0bBWMs?si=g9ja1yS_q076Etz5",
    "title": "Safe Extension Removals & E-File Bulk Reduction"
  },
  {
    "format": "Long-Form",
    "category": "Elite Art & Specialized Services",
    "id": "fvSeYVEA9xA",
    "url": "https://youtu.be/fvSeYVEA9xA?si=Ilt9-aAcAmHgmWcP",
    "title": "Autumn Texture Masterclass: 3D Gold & Tortoiseshell"
  },
  {
    "format": "Long-Form",
    "category": "Elite Art & Specialized Services",
    "id": "sys15QNUeK8",
    "url": "https://youtu.be/sys15QNUeK8?si=ljtdojo_bexhECV1",
    "title": "Bridal Lace & French Smile Line Architecture"
  },
  {
    "format": "Long-Form",
    "category": "Elite Art & Specialized Services",
    "id": "9lua_2r9vHk",
    "url": "https://youtu.be/9lua_2r9vHk?si=V55TBstGfM81Fvv",
    "title": "Pinterest Aesthetic Styling & Color Layering"
  },
  {
    "format": "Long-Form",
    "category": "Elite Art & Specialized Services",
    "id": "7-jqiQQfDOc",
    "url": "https://youtu.be/7-jqiQQfDOc?si=-QVndkzKtDR9o_yE",
    "title": "Salon Business Strategy & Client Management"
  }
];

// Application State
let appState = {
  currentView: 'curriculumView',
  currentVideo: null,
  progress: {},
  notes: {},
  categories: [],
  activeCategory: 'all'
};

// DOM Elements
const elements = {
  views: {
    curriculum: document.getElementById('curriculumView'),
    videoPlayer: document.getElementById('videoPlayerView'),
    progress: document.getElementById('progressView'),
    notes: document.getElementById('notesView')
  },
  videoGrid: document.getElementById('videoGrid'),
  searchInput: document.getElementById('searchInput'),
  categoryFilter: document.getElementById('categoryFilter'),
  categoryTabs: document.querySelector('.flex.overflow-x-auto'),
  videoContainer: document.getElementById('videoContainer'),
  videoTitle: document.getElementById('videoTitle'),
  videoCategory: document.getElementById('videoCategory'),
  videoFormat: document.getElementById('videoFormat'),
  completedCheckbox: document.getElementById('completedCheckbox'),
  progressStatus: document.getElementById('progressStatus'),
  videoNotes: document.getElementById('videoNotes'),
  relatedVideos: document.getElementById('relatedVideos'),
  backToCurriculum: document.getElementById('backToCurriculum'),
  overallProgressBar: document.getElementById('overallProgressBar'),
  overallProgressText: document.getElementById('overallProgressText'),
  overallProgressDetails: document.getElementById('overallProgressDetails'),
  categoryProgress: document.getElementById('categoryProgress'),
  recentActivity: document.getElementById('recentActivity'),
  notesList: document.getElementById('notesList'),
  noNotesMessage: document.getElementById('noNotesMessage'),
  navTabs: document.querySelectorAll('.nav-tab'),
  offlineIndicator: document.getElementById('offlineIndicator'),
  toast: document.getElementById('toast'),
  installBtn: document.getElementById('installBtn'),
  installBanner: document.getElementById('installBanner'),
  installActionBtn: document.getElementById('installActionBtn'),
  installCloseBtn: document.getElementById('installCloseBtn')
};

// Initialize the application
function initApp() {
  // Load saved state from localStorage
  loadState();
  
  // Extract unique categories
  extractCategories();
  
  // Populate category filter and tabs
  populateCategoryFilters();
  
  // Render video grid
  renderVideoGrid();
  
  // Set up event listeners
  setupEventListeners();
  
  // Check online status
  checkOnlineStatus();
  
  // Set up PWA install prompt
  setupInstallPrompt();
}

// Load saved state from localStorage
function loadState() {
  const savedProgress = localStorage.getItem('glamNailsProgress');
  const savedNotes = localStorage.getItem('glamNailsNotes');
  
  if (savedProgress) {
    appState.progress = JSON.parse(savedProgress);
  }
  
  if (savedNotes) {
    appState.notes = JSON.parse(savedNotes);
  }
}

// Save state to localStorage
function saveState() {
  localStorage.setItem('glamNailsProgress', JSON.stringify(appState.progress));
  localStorage.setItem('glamNailsNotes', JSON.stringify(appState.notes));
}

// Extract unique categories from video data
function extractCategories() {
  const categories = new Set();
  videoData.forEach(video => {
    categories.add(video.category);
  });
  appState.categories = Array.from(categories);
}

// Populate category filter dropdown and tabs
function populateCategoryFilters() {
  // Populate filter dropdown
  appState.categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    elements.categoryFilter.appendChild(option);
  });
  
  // Populate category tabs
  appState.categories.forEach(category => {
    const tab = document.createElement('button');
    tab.className = 'category-tab px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap mr-2 bg-glam-charcoal text-gray-300';
    tab.dataset.category = category;
    tab.textContent = category;
    elements.categoryTabs.appendChild(tab);
  });
}

// Render video grid
function renderVideoGrid() {
  elements.videoGrid.innerHTML = '';
  
  const searchTerm = elements.searchInput.value.toLowerCase();
  const filterCategory = elements.categoryFilter.value;
  const activeCategory = appState.activeCategory;
  
  const filteredVideos = videoData.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm);
    const matchesFilter = filterCategory === 'all' || video.category === filterCategory;
    const matchesActiveCategory = activeCategory === 'all' || video.category === activeCategory;
    
    return matchesSearch && matchesFilter && matchesActiveCategory;
  });
  
  if (filteredVideos.length === 0) {
    elements.videoGrid.innerHTML = `
      <div class="col-span-full text-center py-8">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-glam-charcoal flex items-center justify-center">
          <i class="fas fa-search text-2xl text-glam-gold"></i>
        </div>
        <h3 class="text-lg font-medium mb-1">No Videos Found</h3>
        <p class="text-gray-400 text-sm">Try adjusting your search or filter</p>
      </div>
    `;
    return;
  }
  
  filteredVideos.forEach(video => {
    const progress = appState.progress[video.id] || { completed: false, timestamp: null };
    const progressClass = progress.completed ? 'bg-glam-gold text-glam-dark' : 'bg-glam-gray text-gray-300';
    const progressText = progress.completed ? 'Completed' : 'Not Started';
    
    const card = document.createElement('div');
    card.className = 'video-card bg-glam-charcoal rounded-xl overflow-hidden transition-all cursor-pointer';
    card.dataset.videoId = video.id;
    
    card.innerHTML = `
      <div class="relative">
        <div class="w-full pt-[56.25%] bg-glam-gray">
          <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg" alt="${video.title}" class="absolute inset-0 w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-glam-dark to-transparent opacity-70"></div>
          <div class="absolute bottom-2 right-2 bg-glam-dark bg-opacity-80 px-2 py-1 rounded text-xs">
            ${video.format}
          </div>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-medium mb-2 line-clamp-2">${video.title}</h3>
        <div class="flex items-center justify-between">
          <span class="text-xs text-gray-400">${video.category}</span>
          <span class="text-xs px-2 py-1 rounded ${progressClass}">${progressText}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openVideoPlayer(video.id));
    elements.videoGrid.appendChild(card);
  });
}

// Open video player
function openVideoPlayer(videoId) {
  const video = videoData.find(v => v.id === videoId);
  if (!video) return;
  
  appState.currentVideo = video;
  
  // Update video player UI
  elements.videoTitle.textContent = video.title;
  elements.videoCategory.textContent = video.category;
  elements.videoFormat.textContent = video.format;
  
  // Set progress status
  const progress = appState.progress[videoId] || { completed: false, timestamp: null };
  elements.completedCheckbox.checked = progress.completed;
  updateProgressStatus(progress.completed);
  
  // Set notes
  elements.videoNotes.value = appState.notes[videoId] || '';
  
  // Create YouTube iframe
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube.com/embed/${video.id}`;
  iframe.className = 'absolute inset-0 w-full h-full';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  
  elements.videoContainer.innerHTML = '';
  elements.videoContainer.appendChild(iframe);
  
  // Render related videos
  renderRelatedVideos(video);
  
  // Show video player view
  showView('videoPlayerView');
}

// Update progress status text
function updateProgressStatus(completed) {
  if (completed) {
    elements.progressStatus.textContent = 'Completed';
    elements.progressStatus.className = 'text-sm font-medium text-glam-gold';
  } else {
    elements.progressStatus.textContent = 'In Progress';
    elements.progressStatus.className = 'text-sm font-medium text-gray-400';
  }
}

// Render related videos
function renderRelatedVideos(currentVideo) {
  elements.relatedVideos.innerHTML = '';
  
  const relatedVideos = videoData
    .filter(v => v.id !== currentVideo.id && v.category === currentVideo.category)
    .slice(0, 2);
  
  if (relatedVideos.length === 0) {
    elements.relatedVideos.innerHTML = `
      <div class="col-span-full text-center py-4 text-gray-400 text-sm">
        No related videos found
      </div>
    `;
    return;
  }
  
  relatedVideos.forEach(video => {
    const progress = appState.progress[video.id] || { completed: false, timestamp: null };
    const progressClass = progress.completed ? 'bg-glam-gold text-glam-dark' : 'bg-glam-gray text-gray-300';
    const progressText = progress.completed ? 'Completed' : 'Not Started';
    
    const card = document.createElement('div');
    card.className = 'video-card bg-glam-charcoal rounded-xl overflow-hidden transition-all cursor-pointer';
    card.dataset.videoId = video.id;
    
    card.innerHTML = `
      <div class="relative">
        <div class="w-full pt-[56.25%] bg-glam-gray">
          <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg" alt="${video.title}" class="absolute inset-0 w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-glam-dark to-transparent opacity-70"></div>
        </div>
      </div>
      <div class="p-3">
        <h3 class="font-medium text-sm mb-1 line-clamp-2">${video.title}</h3>
        <div class="flex items-center justify-between">
          <span class="text-xs text-gray-400">${video.format}</span>
          <span class="text-xs px-2 py-1 rounded ${progressClass}">${progressText}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openVideoPlayer(video.id));
    elements.relatedVideos.appendChild(card);
  });
}

// Show specific view
function showView(viewId) {
  // Hide all views
  Object.values(elements.views).forEach(view => {
    view.classList.add('hidden');
  });
  
  // Show selected view
  document.getElementById(viewId).classList.remove('hidden');
  
  // Update navigation tabs
  elements.navTabs.forEach(tab => {
    if (tab.dataset.view === viewId) {
      tab.classList.remove('text-gray-400');
      tab.classList.add('text-glam-gold');
    } else {
      tab.classList.remove('text-glam-gold');
      tab.classList.add('text-gray-400');
    }
  });
  
  // Update current view in state
  appState.currentView = viewId;
  
  // If showing progress view, update progress data
  if (viewId === 'progressView') {
    updateProgressView();
  }
  
  // If showing notes view, update notes list
  if (viewId === 'notesView') {
    updateNotesView();
  }
}

// Update progress view
function updateProgressView() {
  // Calculate overall progress
  const totalVideos = videoData.length;
  const completedVideos = Object.values(appState.progress).filter(p => p.completed).length;
  const progressPercentage = Math.round((completedVideos / totalVideos) * 100);
  
  // Update overall progress UI
  elements.overallProgressBar.style.width = `${progressPercentage}%`;
  elements.overallProgressText.textContent = `${progressPercentage}%`;
  elements.overallProgressDetails.textContent = `${completedVideos} of ${totalVideos} videos completed`;
  
  // Calculate progress by category
  const categoryProgress = {};
  appState.categories.forEach(category => {
    const categoryVideos = videoData.filter(v => v.category === category);
    const completedInCategory = categoryVideos.filter(v => appState.progress[v.id]?.completed).length;
    const percentage = Math.round((completedInCategory / categoryVideos.length) * 100);
    
    categoryProgress[category] = {
      total: categoryVideos.length,
      completed: completedInCategory,
      percentage
    };
  });
  
  // Render category progress bars
  elements.categoryProgress.innerHTML = '';
  Object.entries(categoryProgress).forEach(([category, data]) => {
    const progressBar = document.createElement('div');
    progressBar.className = 'mb-3';
    
    progressBar.innerHTML = `
      <div class="flex justify-between items-center mb-1">
        <span class="text-sm font-medium">${category}</span>
        <span class="text-sm text-gray-400">${data.completed}/${data.total}</span>
      </div>
      <div class="h-2 bg-glam-gray rounded-full overflow-hidden">
        <div class="progress-bar h-full rounded-full" style="width: ${data.percentage}%"></div>
      </div>
    `;
    
    elements.categoryProgress.appendChild(progressBar);
  });
  
  // Render recent activity
  elements.recentActivity.innerHTML = '';
  const recentActivity = Object.entries(appState.progress)
    .filter(([_, data]) => data.timestamp)
    .sort((a, b) => new Date(b[1].timestamp) - new Date(a[1].timestamp))
    .slice(0, 5);
  
  if (recentActivity.length === 0) {
    elements.recentActivity.innerHTML = `
      <div class="text-center py-4 text-gray-400 text-sm">
        No recent activity yet
      </div>
    `;
    return;
  }
  
  recentActivity.forEach(([videoId, data]) => {
    const video = videoData.find(v => v.id === videoId);
    if (!video) return;
    
    const activityItem = document.createElement('div');
    activityItem.className = 'flex items-center p-3 bg-glam-gray rounded-lg';
    
    const date = new Date(data.timestamp);
    const formattedDate = date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    
    activityItem.innerHTML = `
      <div class="w-10 h-10 rounded-lg overflow-hidden mr-3">
        <img src="https://img.youtube.com/vi/${videoId}/mqdefault.jpg" alt="${video.title}" class="w-full h-full object-cover">
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium truncate">${video.title}</p>
        <p class="text-xs text-gray-400">${formattedDate}</p>
      </div>
      <div class="ml-2">
        <span class="text-xs px-2 py-1 rounded ${data.completed ? 'bg-glam-gold text-glam-dark' : 'bg-glam-gray text-gray-300'}">
          ${data.completed ? 'Completed' : 'In Progress'}
        </span>
      </div>
    `;
    
    elements.recentActivity.appendChild(activityItem);
  });
}

// Update notes view
function updateNotesView() {
  elements.notesList.innerHTML = '';
  
  const notesEntries = Object.entries(appState.notes)
    .filter(([_, notes]) => notes.trim() !== '')
    .sort((a, b) => {
      // Sort by most recently updated
      const videoA = videoData.find(v => v.id === a[0]);
      const videoB = videoData.find(v => v.id === b[0]);
      return videoA?.title.localeCompare(videoB?.title) || 0;
    });
  
  if (notesEntries.length === 0) {
    elements.noNotesMessage.classList.remove('hidden');
    return;
  }
  
  elements.noNotesMessage.classList.add('hidden');
  
  notesEntries.forEach(([videoId, notes]) => {
    const video = videoData.find(v => v.id === videoId);
    if (!video) return;
    
    const progress = appState.progress[videoId] || { completed: false };
    
    const noteCard = document.createElement('div');
    noteCard.className = 'bg-glam-charcoal rounded-xl overflow-hidden';
    
    noteCard.innerHTML = `
      <div class="p-4 border-b border-glam-gray">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-medium">${video.title}</h3>
          <span class="text-xs px-2 py-1 rounded ${progress.completed ? 'bg-glam-gold text-glam-dark' : 'bg-glam-gray text-gray-300'}">
            ${progress.completed ? 'Completed' : 'In Progress'}
          </span>
        </div>
        <div class="flex items-center text-xs text-gray-400">
          <span class="mr-2">${video.category}</span>
          <span>•</span>
          <span class="ml-2">${video.format}</span>
        </div>
      </div>
      <div class="p-4">
        <p class="text-sm text-gray-300 whitespace-pre-line">${notes}</p>
      </div>
      <div class="px-4 pb-4 flex justify-end">
        <button class="text-sm text-glam-gold flex items-center view-video-btn" data-video-id="${videoId}">
          <i class="fas fa-play-circle mr-1"></i> Watch Video
        </button>
      </div>
    `;
    
    elements.notesList.appendChild(noteCard);
  });
  
  // Add event listeners to view video buttons
  document.querySelectorAll('.view-video-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const videoId = btn.dataset.videoId;
      openVideoPlayer(videoId);
    });
  });
}

// Set up event listeners
function setupEventListeners() {
  // Navigation tabs
  elements.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      showView(tab.dataset.view);
    });
  });
  
  // Back to curriculum button
  elements.backToCurriculum.addEventListener('click', () => {
    showView('curriculumView');
  });
  
  // Search input
  elements.searchInput.addEventListener('input', () => {
    renderVideoGrid();
  });
  
  // Category filter
  elements.categoryFilter.addEventListener('change', () => {
    appState.activeCategory = 'all';
    updateCategoryTabs();
    renderVideoGrid();
  });
  
  // Category tabs
  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      appState.activeCategory = tab.dataset.category;
      elements.categoryFilter.value = 'all';
      updateCategoryTabs();
      renderVideoGrid();
    });
  });
  
  // Completed checkbox
  elements.completedCheckbox.addEventListener('change', () => {
    if (!appState.currentVideo) return;
    
    const videoId = appState.currentVideo.id;
    const completed = elements.completedCheckbox.checked;
    
    appState.progress[videoId] = {
      completed,
      timestamp: completed ? new Date().toISOString() : null
    };
    
    updateProgressStatus(completed);
    saveState();
    
    // Show toast notification
    showToast(completed ? 'Marked as completed!' : 'Marked as in progress');
  });
  
  // Video notes
  let saveTimeout;
  elements.videoNotes.addEventListener('input', () => {
    if (!appState.currentVideo) return;
    
    const videoId = appState.currentVideo.id;
    appState.notes[videoId] = elements.videoNotes.value;
    
    // Debounce save
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      saveState();
      showToast('Notes saved');
    }, 1000);
  });
}

// Update category tabs UI
function updateCategoryTabs() {
  document.querySelectorAll('.category-tab').forEach(tab => {
    if (tab.dataset.category === appState.activeCategory) {
      tab.classList.remove('bg-glam-charcoal', 'text-gray-300');
      tab.classList.add('bg-glam-gold', 'text-glam-dark');
    } else {
      tab.classList.remove('bg-glam-gold', 'text-glam-dark');
      tab.classList.add('bg-glam-charcoal', 'text-gray-300');
    }
  });
}

// Check online status
function checkOnlineStatus() {
  const updateOnlineStatus = () => {
    if (navigator.onLine) {
      elements.offlineIndicator.style.display = 'none';
    } else {
      elements.offlineIndicator.style.display = 'block';
    }
  };
  
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  
  // Initial check
  updateOnlineStatus();
}

// Show toast notification
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}

// Set up PWA install prompt
function setupInstallPrompt() {
  let deferredPrompt;
  const installDismissed = localStorage.getItem('glamNailsInstallClosed') === 'true';

  function hideInstallBanner() {
    elements.installBanner.classList.add('hidden');
  }

  // Attach close button FIRST and unconditionally — no early returns above it
  elements.installCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    hideInstallBanner();
    localStorage.setItem('glamNailsInstallClosed', 'true');
  });

  elements.installActionBtn.addEventListener('click', () => {
    if (!deferredPrompt) {
      hideInstallBanner(); // close even if prompt isn't available
      return;
    }

    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        showToast('App installed successfully!');
      }
      deferredPrompt = null;
      hideInstallBanner();
    });
  });
  
  window.addEventListener('beforeinstallprompt', (e) => {
    if (installDismissed) {
      return;
    }

    // Prevent automatic prompt from showing immediately.
    e.preventDefault();
    deferredPrompt = e;

    // Show the install banner on supported devices.
    elements.installBanner.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    hideInstallBanner();
    localStorage.removeItem('glamNailsInstallClosed');
    showToast('Thanks for installing!');
  });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
