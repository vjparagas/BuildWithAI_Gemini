/**
 * SyncWEB - Client-Side Interactive Data Layer & Logic
 * Architected for Future Google Sheets & Drive API Integrations
 * Author: Antigravity - Senior Full-Stack Developer & UI/UX Architect
 */

// Global Application State Block
const state = {
  // ------------------------------------------------------------------------
  // DATA MODEL 1: Announcement Feed
  // NOTE: This array of objects represents rows in a Google Sheet spreadsheet.
  // In a production app, this will be hydrated dynamically via a 'GET' fetch call.
  // ------------------------------------------------------------------------
  announcements: [
    {
      id: "announce-1",
      title: "Mandatory All-Hands Briefing for Spring Gala Logistics",
      author: "Elena Rostova",
      role: "President",
      avatarClass: "pres",
      avatarInitials: "ER",
      category: "urgent",
      dateStr: "May 23, 2026 at 2:00 PM",
      content: "All members must attend tomorrow's logistics briefing in Hall B. We will finalize roles for the upcoming Spring Gala Showcase, including setup crew, ticket checks, and guest relations. If you have an academic conflict, please submit an excuse form in advance.",
      deadline: "2026-05-24T17:00:00", // ISO 8601 for accurate date operations
      baseAcks: 14,
      googleSheetRow: 2 // Maps to row index in the spreadsheet for updating
    },
    {
      id: "announce-2",
      title: "Synergy Corporate Sponsor Alignment Sheet Released",
      author: "Marcus Chen",
      role: "External Relations Chair",
      avatarClass: "relat",
      avatarInitials: "MC",
      category: "external-relations",
      dateStr: "May 22, 2026 at 11:30 AM",
      content: "The final sponsorship target spreadsheet has been uploaded to 'The Vault'. Please review your assigned corporate contacts and initiate outreach using our standardized email outreach kit. Contact Marcus directly for templates.",
      deadline: "2026-05-29T23:59:00",
      baseAcks: 8,
      googleSheetRow: 3
    },
    {
      id: "announce-3",
      title: "Creative Team Brand Assets Call for Contributions",
      author: "Siddharth Mehta",
      role: "Creative Director",
      avatarClass: "creat",
      avatarInitials: "SM",
      category: "general",
      dateStr: "May 20, 2026 at 4:15 PM",
      content: "We are refreshing our digital media directories for our archives. If you have high-quality photographs, vector shapes, or custom illustrations from past club events, please submit them to our shared media drive. Verify files match our newly uploaded Brand Identity Kit in the sidebar.",
      deadline: "2026-06-05T18:00:00",
      baseAcks: 11,
      googleSheetRow: 4
    },
    {
      id: "announce-4",
      title: "Annual Operations & Member Feedback Survey Now Open",
      author: "Chloe Vance",
      role: "Operations & Treasury",
      avatarClass: "treas",
      avatarInitials: "CV",
      category: "general",
      dateStr: "May 19, 2026 at 9:00 AM",
      content: "Help us make next semester even better! The annual operations survey is now live. Your feedback directly shapes our budget allocation, workshop schedules, and social events. It takes only 5 minutes to complete, and all submissions are anonymous.",
      deadline: "2026-06-01T23:59:00",
      baseAcks: 23,
      googleSheetRow: 5
    }
  ],

  // ------------------------------------------------------------------------
  // DATA MODEL 2: The Vault Resource Files
  // NOTE: This array of objects represents scraped records from a Google Drive folder.
  // Future integrations will query the Google Drive API to fetch files dynamically.
  // ------------------------------------------------------------------------
  vaultResources: [
    {
      id: "file-1",
      name: "Member_Directory_2026",
      type: "xlsx",
      meta: "2.4 MB • Updated Yesterday",
      driveId: "1A2b3C4d5E6f7G8h9I0j-xlsx", // Google Drive unique file identifier
      simulatedDownloadAlert: "Simulated secure download of Member Directory Spreadsheet."
    },
    {
      id: "file-2",
      name: "Brand_Identity_Kit_v2",
      type: "pdf",
      meta: "15.8 MB • Updated 1w ago",
      driveId: "2B3c4D5e6F7g8H9i0J1k-pdf",
      simulatedDownloadAlert: "Simulated secure download of Brand Identity Kit PDF."
    },
    {
      id: "file-3",
      name: "Q2_Event_Calendar",
      type: "cal",
      meta: "1.1 MB • Updated 3d ago",
      driveId: "3C4d5E6f7G8h9I0j1K2l-cal",
      simulatedDownloadAlert: "Simulated download of Q2 Event Calendar ICS file."
    },
    {
      id: "file-4",
      name: "Sponsorship_Proposal_Draft",
      type: "doc",
      meta: "840 KB • Updated 2w ago",
      driveId: "4D5e6F7g8H9i0J1k2L3m-doc",
      simulatedDownloadAlert: "Simulated secure download of Sponsorship Proposal Docx template."
    }
  ],

  // ------------------------------------------------------------------------
  // DATA MODEL 3: The Vault Event Flyers (CSS Abstract Visuals)
  // ------------------------------------------------------------------------
  vaultFlyers: [
    {
      id: "flyer-1",
      name: "Spring Gala 2026",
      dateBadge: "JUNE 15",
      gradient: "radial-gradient(circle at 10% 20%, var(--color-purple) 0%, transparent 60%), radial-gradient(circle at 90% 80%, var(--color-navy) 0%, transparent 80%), linear-gradient(135deg, #1b0c47 0%, #560866 100%)",
      cssClass: "gala",
      description: "Join us on June 15th at 7:00 PM for the annual spring showcase! Tickets are free for student members. Location: Great Hall Auditorium.",
      driveImageId: "image-12345"
    },
    {
      id: "flyer-2",
      name: "Synergy Hackathon",
      dateBadge: "JULY 22",
      gradient: "radial-gradient(circle at 80% 20%, var(--color-blue) 0%, transparent 70%), radial-gradient(circle at 20% 80%, var(--color-orange) 0%, transparent 80%), linear-gradient(135deg, var(--color-navy) 0%, var(--color-purple) 100%)",
      cssClass: "hackathon",
      description: "Our flagship 24-hour programming challenge is back! Teams of up to 4 can register. Over $5,000 in prizes, free food, and corporate recruiting booths.",
      driveImageId: "image-67890"
    }
  ],

  // Dynamic state tracks
  activeFilter: "all",
  searchQuery: "",
  currentlySpeakingId: null,
  speechUtterance: null
};

// ==========================================================================
// GOOGLE SHEETS API - 'GET' FETCH PLACEHOLDER (READ DATA)
// ==========================================================================
/**
 * Hydrates state.announcements dynamically from a Google Sheet.
 * Call this function during DOMContentLoaded to swap mock data for live API data.
 */
async function fetchAnnouncementsFromGoogleSheets() {
  console.log("🔄 [API CONNECT] Fetching announcements row data from Google Sheets API...");
  
  /*
  const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";
  const RANGE = "Announcements!A2:J"; 
  const API_KEY = "YOUR_GOOGLE_CLOUD_API_KEY";
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}?key=${API_KEY}`;

  try {
    const response = await fetch(url); // Or axios.get(url)
    const data = await response.json();
    const rows = data.values;
    
    if (rows && rows.length > 0) {
      // Map sheet array format into JavaScript object properties
      state.announcements = rows.map((row, index) => ({
        id: `announce-${index + 1}`,
        title: row[0],
        author: row[1],
        role: row[2],
        avatarClass: row[3],
        avatarInitials: row[4],
        category: row[5],
        dateStr: row[6],
        content: row[7],
        deadline: row[8],
        baseAcks: parseInt(row[9] || 0),
        googleSheetRow: index + 2
      }));
      
      renderAnnouncements();
      updateStatsDashboard();
    }
  } catch (error) {
    console.error("❌ Google Sheets GET Error:", error);
  }
  */
}


// ==========================================================================
// GOOGLE DRIVE API - 'GET' AUTO-SCRAPING PLACEHOLDER (FILE SYSTEM METADATA)
// ==========================================================================
/**
 * Hydrates 'The Vault' files and flyers list by scraping Google Drive folders.
 */
async function scrapeFilesFromGoogleDrive() {
  console.log("🔄 [API CONNECT] Scraping file metadata list from Google Drive folder...");

  /*
  const FOLDER_ID = "YOUR_GOOGLE_DRIVE_FOLDER_ID";
  const ACCESS_TOKEN = "YOUR_OAUTH_ACCESS_TOKEN"; // Scraping usually requires OAuth authorization
  const url = `https://www.googleapis.com/drive/v3/files?q='${FOLDER_ID}'+in+parents+and+trashed=false&fields=files(id,name,mimeType,size,modifiedTime)&key=API_KEY`;

  try {
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      }
    });
    const data = await response.json();
    
    // Parse Google Drive response files list into state.vaultResources
    if (data.files) {
      state.vaultResources = data.files.map(file => ({
        id: file.id,
        name: file.name.split('.')[0],
        type: file.mimeType.includes('spreadsheet') ? 'xlsx' : 'pdf', // Map MIME types to CSS icon classes
        meta: `${(file.size / 1024 / 1024).toFixed(1)} MB • Updated ${new Date(file.modifiedTime).toLocaleDateString()}`,
        driveId: file.id
      }));
      renderVaultFiles();
    }
  } catch (error) {
    console.error("❌ Google Drive Folder Scrape Error:", error);
  }
  */
}


// ==========================================================================
// GOOGLE SHEETS API - 'POST' INTERACTION PLACEHOLDER (WRITE ACKNOWLEDGEMENT)
// ==========================================================================
/**
 * Pushes a user's compliance confirmation back to the Google Sheet.
 * Triggered on click of the Acknowledge Button.
 */
async function postAcknowledgementToGoogleSheets(announcementId, isAcknowledged) {
  const ann = state.announcements.find(a => a.id === announcementId);
  if (!ann) return;

  console.log(`📡 [API CONNECT] POST: Setting row ${ann.googleSheetRow} (Acknowledge state to ${isAcknowledged}) on Google Sheet.`);

  /*
  const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";
  const ROW_INDEX = ann.googleSheetRow;
  const RANGE = `Announcements!J${ROW_INDEX}`; // Assumes Column J represents Acks
  const ACCESS_TOKEN = "YOUR_OAUTH_ACCESS_TOKEN"; // Requires OAuth with write permissions
  
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}?valueInputOption=USER_ENTERED`;

  try {
    const response = await fetch(url, {
      method: "PUT", // API values update requires PUT
      headers: {
        "Authorization": `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        values: [[ann.baseAcks + (isAcknowledged ? 1 : 0)]]
      })
    });
    
    const resData = await response.json();
    console.log("✅ Google Sheets Write Success:", resData);
  } catch (error) {
    console.error("❌ Google Sheets POST Error:", error);
  }
  */
}


// ==========================================================================
// Helper Methods & Compliance Engines
// ==========================================================================

// Local Storage Read/Write helpers
const getAcknowledgedList = () => {
  const list = localStorage.getItem("syncweb_acknowledged_ids");
  return list ? JSON.parse(list) : [];
};

const toggleAcknowledgeState = (id) => {
  let list = getAcknowledgedList();
  const index = list.indexOf(id);
  let acknowledged = false;

  if (index === -1) {
    list.push(id);
    acknowledged = true;
  } else {
    list.splice(index, 1);
  }

  localStorage.setItem("syncweb_acknowledged_ids", JSON.stringify(list));
  return acknowledged;
};

// Date compiler for dynamic calendar URL query params
const formatGCalDate = (isoString) => {
  const dateObj = new Date(isoString);
  const pad = (num) => String(num).padStart(2, '0');
  
  const year = dateObj.getUTCFullYear();
  const month = pad(dateObj.getUTCMonth() + 1);
  const day = pad(dateObj.getUTCDate());
  const hours = pad(dateObj.getUTCHours());
  const minutes = pad(dateObj.getUTCMinutes());
  const seconds = pad(dateObj.getUTCSeconds());
  
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
};

const generateGoogleCalendarUrl = (announcement) => {
  const title = encodeURIComponent(`[SyncWEB] ${announcement.title}`);
  
  const deadlineDate = new Date(announcement.deadline);
  const startDate = new Date(deadlineDate.getTime() - 60 * 60 * 1000); // Set start time to 1 hour prior
  
  const dates = `${formatGCalDate(startDate.toISOString())}/${formatGCalDate(announcement.deadline)}`;
  const details = encodeURIComponent(
    `${announcement.content}\n\nPublished by ${announcement.author} (${announcement.role})\nManaged via SyncWEB Board.`
  );
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&sf=true&output=xml`;
};

// Update compliance statistics widgets
const updateStatsDashboard = () => {
  const totalVal = document.querySelector("#stat-total-announcements .sync-stats__value");
  const rateVal = document.querySelector("#stat-acknowledged-rate .sync-stats__value");
  
  const acksList = getAcknowledgedList();
  const totalCount = state.announcements.length;
  const validAcksCount = state.announcements.filter(ann => acksList.includes(ann.id)).length;
  const ratePercent = totalCount > 0 ? Math.round((validAcksCount / totalCount) * 100) : 0;
  
  if (totalVal) totalVal.textContent = totalCount;
  if (rateVal) rateVal.textContent = `${ratePercent}%`;
};


// ==========================================================================
// Rendering Pipelines (Dynamic BEM Generation)
// ==========================================================================

// 1. Render Announcement Cards inside Feed
const renderAnnouncements = () => {
  const container = document.getElementById("feed-container");
  if (!container) return;

  const acksList = getAcknowledgedList();
  
  // Fuzzy text filters
  const filtered = state.announcements.filter(item => {
    const categoryMatches = state.activeFilter === "all" || item.category === state.activeFilter;
    
    const query = state.searchQuery.toLowerCase().trim();
    const searchMatches = !query || 
      item.title.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query) ||
      item.author.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query);
      
    return categoryMatches && searchMatches;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="sync-feed__empty">
        <svg class="sync-feed__empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        <h3 class="sync-feed__empty-title">No Updates Found</h3>
        <p class="sync-feed__empty-text">No announcements match your search queries or selected filters. Try clearing terms.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(ann => {
    const isAcked = acksList.includes(ann.id);
    const ackCount = ann.baseAcks + (isAcked ? 1 : 0);
    const gCalUrl = generateGoogleCalendarUrl(ann);
    const isSpeaking = state.currentlySpeakingId === ann.id;
    
    const prettyCategory = ann.category === 'urgent' ? 'Urgent' : 
                           ann.category === 'external-relations' ? 'External Relations' : 'General';
    
    const deadlineObj = new Date(ann.deadline);
    const deadlineStr = deadlineObj.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    // Semantic HTML template string utilizing strict BEM naming
    return `
      <article class="sync-card sync-card--${ann.category} ${isAcked ? 'sync-card--acknowledged' : ''}" id="${ann.id}">
        
        <div class="sync-card__header">
          <div class="sync-card__identity">
            <div class="sync-card__avatar sync-card__avatar--${ann.avatarClass}">${ann.avatarInitials}</div>
            <div class="sync-card__details">
              <span class="sync-card__name">${ann.author}</span>
              <span class="sync-card__role">${ann.role}</span>
            </div>
          </div>
          <span class="sync-card__badge">${prettyCategory}</span>
        </div>

        <div class="sync-card__body">
          <h3 class="sync-card__title">${ann.title}</h3>
          <p class="sync-card__text">${ann.content}</p>
          
          <div class="sync-card__deadline">
            <svg class="sync-card__deadline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Deadline: ${deadlineStr}</span>
          </div>
        </div>

        <div class="sync-card__actions">
          
          <button class="sync-card__btn sync-card__btn--acknowledge ${isAcked ? 'sync-card__btn--acknowledged' : ''}" 
                  onclick="handleAcknowledgeClick('${ann.id}')"
                  aria-label="Acknowledge card receipt">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>${isAcked ? 'Acknowledged' : 'Acknowledge'}</span>
            <span class="sync-card__btn-count" id="count-${ann.id}">${ackCount}</span>
          </button>

          <button class="sync-card__btn sync-card__btn--listen ${isSpeaking ? 'sync-card__btn--speaking' : ''}" 
                  onclick="handleListenClick('${ann.id}')"
                  aria-label="Read update out loud">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
            <span>${isSpeaking ? 'Stop Listening' : 'Listen to Update'}</span>
          </button>

          <a href="${gCalUrl}" target="_blank" rel="noopener noreferrer" class="sync-card__btn sync-card__btn--calendar" aria-label="Add due date to google calendar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Add to Calendar</span>
          </a>

        </div>
      </article>
    `;
  }).join('');
};

// 2. Render files in "The Vault" sidebar from data objects
const renderVaultFiles = () => {
  const container = document.getElementById("vault-files-container");
  if (!container) return;

  container.innerHTML = state.vaultResources.map(file => `
    <a href="#" class="sync-vault__file-card" download onclick="event.preventDefault(); alert('${file.simulatedDownloadAlert}\\nDrive ID: ${file.driveId}');">
      <div class="sync-vault__file-icon sync-vault__file-icon--${file.type}">
        <span>${file.type.toUpperCase()}</span>
      </div>
      <div class="sync-vault__file-info">
        <span class="sync-vault__file-name">${file.name}</span>
        <span class="sync-vault__file-meta">${file.meta}</span>
      </div>
      <div class="sync-vault__file-action">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
      </div>
    </a>
  `).join('');
};

// 3. Render event flyer thumbnails from objects array
const renderVaultFlyers = () => {
  const container = document.getElementById("vault-flyers-container");
  if (!container) return;

  container.innerHTML = state.vaultFlyers.map(flyer => `
    <div class="sync-flyer" onclick="showFlyerModal('${flyer.name}', '${flyer.gradient}', '${flyer.description}')">
      <div class="sync-flyer__pattern sync-flyer__pattern--${flyer.cssClass}" style="background: ${flyer.gradient}">
        <div class="sync-flyer__overlay"></div>
        <div class="sync-flyer__content">
          <span class="sync-flyer__badge">${flyer.dateBadge}</span>
          <h4 class="sync-flyer__name">${flyer.name}</h4>
        </div>
      </div>
    </div>
  `).join('');
};


// ==========================================================================
// INTERACTIVE MECHANICS & CORE ACTIONS
// ==========================================================================

// Handle Member Acknowledgement Toggles
window.handleAcknowledgeClick = (id) => {
  const isAckedNow = toggleAcknowledgeState(id);
  
  // Update state variables locally for latency-free UX
  const btn = document.querySelector(`#${id} .sync-card__btn--acknowledge`);
  const badge = document.getElementById(`count-${id}`);
  const card = document.getElementById(id);
  
  const announcement = state.announcements.find(ann => ann.id === id);
  if (!announcement) return;
  
  if (isAckedNow) {
    if (btn) btn.classList.add("sync-card__btn--acknowledged");
    if (btn) btn.querySelector('span').textContent = 'Acknowledged';
    if (badge) badge.textContent = announcement.baseAcks + 1;
    if (card) card.classList.add("sync-card--acknowledged");
  } else {
    if (btn) btn.classList.remove("sync-card__btn--acknowledged");
    if (btn) btn.querySelector('span').textContent = 'Acknowledge';
    if (badge) badge.textContent = announcement.baseAcks;
    if (card) card.classList.remove("sync-card--acknowledged");
  }

  // Update Statistics
  updateStatsDashboard();

  // Trigger Google Sheets POST handler hook!
  postAcknowledgementToGoogleSheets(id, isAckedNow);
};

// Speech Synthesis Access Control
window.handleListenClick = (id) => {
  if (state.currentlySpeakingId === id) {
    stopSpeechSynthesis();
    return;
  }

  // Stop previous voices instantly
  stopSpeechSynthesis();

  const announcement = state.announcements.find(ann => ann.id === id);
  if (!announcement) return;

  if (!('speechSynthesis' in window)) {
    alert("Web Speech Synthesis API not supported. Try using Google Chrome.");
    return;
  }

  // Configure text utterance
  const speakText = `Update by ${announcement.author}, Role ${announcement.role}. Title: ${announcement.title}. Body: ${announcement.content}`;
  const utterance = new SpeechSynthesisUtterance(speakText);
  utterance.rate = 0.98;
  utterance.pitch = 1.0;
  
  // Grab natural english speaker voice if registered
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Natural')) || 
                voices.find(v => v.lang.startsWith('en')) || 
                voices[0];
  if (voice) utterance.voice = voice;

  // Synthesis Callbacks
  utterance.onstart = () => {
    state.currentlySpeakingId = id;
    state.speechUtterance = utterance;
    
    // Toggle active voice badge on the card
    const listenBtn = document.querySelector(`#${id} .sync-card__btn--listen`);
    if (listenBtn) {
      listenBtn.classList.add("sync-card__btn--speaking");
      listenBtn.querySelector('span').textContent = "Stop Listening";
    }

    // Toggle Equalizer Indicator HUD
    const overlay = document.getElementById("speech-indicator-bar");
    const title = document.getElementById("speaking-card-title");
    if (overlay) overlay.classList.add("active");
    if (title) title.textContent = announcement.title;
  };

  utterance.onend = () => {
    cleanupSpeechVisuals(id);
  };

  utterance.onerror = (e) => {
    console.error("Speech Synthesis Error Event:", e);
    cleanupSpeechVisuals(id);
  };

  window.speechSynthesis.speak(utterance);
};

const stopSpeechSynthesis = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (state.currentlySpeakingId) {
    cleanupSpeechVisuals(state.currentlySpeakingId);
  }
};

const cleanupSpeechVisuals = (id) => {
  const listenBtn = document.querySelector(`#${id} .sync-card__btn--listen`);
  if (listenBtn) {
    listenBtn.classList.remove("sync-card__btn--speaking");
    listenBtn.querySelector('span').textContent = "Listen to Update";
  }

  const overlay = document.getElementById("speech-indicator-bar");
  if (overlay) overlay.classList.remove("active");

  state.currentlySpeakingId = null;
  state.speechUtterance = null;
};

// Modal Operations
window.showFlyerModal = (title, gradient, description) => {
  const modal = document.getElementById("flyer-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalBanner = document.getElementById("modal-banner-bg");

  if (modal && modalTitle && modalDesc && modalBanner) {
    modalTitle.textContent = title;
    modalDesc.textContent = description;
    modalBanner.style.background = gradient;
    
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Block page scrolling
  }
};

window.closeFlyerModal = () => {
  const modal = document.getElementById("flyer-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};


// ==========================================================================
// APPLICATION HYDRATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Initial State Render
  renderAnnouncements();
  renderVaultFiles();
  renderVaultFlyers();
  updateStatsDashboard();

  // 2. Hydrate dynamic API layers (Fetch call triggers)
  fetchAnnouncementsFromGoogleSheets();
  scrapeFilesFromGoogleDrive();

  // Search filter key bindings
  const searchInput = document.getElementById("announcement-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderAnnouncements();
    });
  }

  // Filter button triggers
  const filterBtns = document.querySelectorAll(".sync-filters__btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("sync-filters__btn--active"));
      btn.classList.add("sync-filters__btn--active");
      
      state.activeFilter = btn.getAttribute("data-filter");
      renderAnnouncements();
    });
  });

  // Modal closing bindings
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalOverlay = document.getElementById("flyer-modal");
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeFlyerModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeFlyerModal();
    });
  }

  // Floating speech override button
  const stopAudioBtn = document.getElementById("global-speech-stop-btn");
  if (stopAudioBtn) {
    stopAudioBtn.addEventListener("click", stopSpeechSynthesis);
  }

  // Escape key controls
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeFlyerModal();
      stopSpeechSynthesis();
    }
  });

  // Hotfix speech voice indexing for web browsers
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
});

// Cancel active voices on navigation exit
window.addEventListener("beforeunload", () => {
  stopSpeechSynthesis();
});
