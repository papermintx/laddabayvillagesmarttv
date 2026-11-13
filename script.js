/**
 * Hotel TV Interface - Premium Remote Control Navigation
 * Target: 32" Polytron Smart TV (1366×768)
 */

// ========================================
// CONFIGURATION - Easy to update posters
// ========================================

const categories = {
    room: {
        title: 'ROOM',
        posters: [
            'assets/room/T.png',
            'assets/room/V%201.png',
            'assets/room/V2.png'
        ]
    },
    menu: {
        title: 'MENU',
        posters: [
            'assets/menu/Buku%20Resto%20Depan.png',
            'assets/menu/baru%204.png',
            'assets/menu/Breakfast%20Set.png',
            'assets/menu/Indonesia.png',
            'assets/menu/Indonesia%20(2).png',
            'assets/menu/Pasta.png',
            'assets/menu/baru%201.png',
            'assets/menu/Snack%20%26%20Seafood.png',
            'assets/menu/Snack%20%26%20Seafood%20(2).png',
            'assets/menu/New%20Menu.png',
            'assets/menu/baru%202.png',
            'assets/menu/baru%203.png'
        ]
    },
    destination: {
        title: 'DESTINATION',
        posters: [
            'assets/destination/des%201.png',
            'assets/destination/des%203.png',
            'assets/destination/des%202.png'
        ]
    },
    'beach-club': {
        title: 'BEACH CLUB',
        posters: [
            'assets/beach%20club/24.png',
            'assets/beach%20club/25.png'
        ]
    },
    regulations: {
        title: 'REGULATIONS',
        posters: [
            'assets/regulations/6.png'
        ]
    },
    activity: {
        title: 'ACTIVITY',
        posters: [
            'assets/activity/22.png',
            'assets/activity/23.png'
        ]
    },
    'hotline': {
        title: 'HOTLINE',
        posters: [
            'assets/hotline/21.png'
        ]
    }
};

// ========================================
// STATE MANAGEMENT
// ========================================

const state = {
    currentScreen: 'home',
    currentCategory: null,
    currentPosterIndex: 0,
    focusedNavIndex: 0
};

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
    homeScreen: document.getElementById('home-screen'),
    categoryScreen: document.getElementById('category-screen'),
    navButtons: document.querySelectorAll('.nav-btn'),
    backBtn: document.getElementById('back-btn'),
    categoryTitle: document.getElementById('category-title'),
    currentPoster: document.getElementById('current-poster'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    indicatorText: document.querySelector('.indicator-text'),
    indicatorDots: document.getElementById('indicator-dots')
};

// ========================================
// INITIALIZATION
// ========================================

function init() {
    setupEventListeners();
    focusNavigation(0);
    setupBackgroundImage();
}

function setupBackgroundImage() {
    const v = document.getElementById('hotel-bg');
    if (!v) return;

    let soundOn = false;

    const safePlay = function() {
        try {
            const p = v.play();
            if (p && p.catch) p.catch(function() {});
        } catch (e) {}
    };

    // Mode aman: video SELALU bergerak (bisu dulu)
    const startMuted = function() {
        v.muted = true;
        v.volume = 1;
        safePlay();
    };

    // Buka suara; kalau browser menolak/menjeda, balik ke mode aman
    const trySound = function() {
        v.muted = false;
        v.volume = 1;
        safePlay();
        setTimeout(function() {
            if (v.paused) {
                startMuted();
            } else if (!v.muted) {
                soundOn = true;
            }
        }, 300);
    };

    // 1. Mulai bergerak (muted = selalu diizinkan autoplay)
    startMuted();

    // 2. Coba langsung buka suara
    trySound();

    // 3. Watchdog: kalau video berhenti/stuck, nyalakan lagi otomatis
    setInterval(function() {
        if (v.paused && !v.seeking && !v.ended) startMuted();
    }, 2000);

    // 4. Suara nyala saat interaksi pertama (tekan remote / klik) — dicoba terus sampai berhasil
    const onInteract = function() {
        if (!soundOn) trySound();
    };
    ['keydown', 'click', 'touchstart', 'pointerdown'].forEach(function(ev) {
        document.addEventListener(ev, onInteract, { passive: true });
    });

    // 5. Kalau tab sempat disembunyikan, resume saat tampil lagi
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && v.paused) startMuted();
    });

    v.addEventListener('error', function() {
        this.style.display = 'none';
    });
}

// ========================================
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    document.addEventListener('keydown', handleKeyPress);
    
    elements.navButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            openCategory(this.dataset.category);
        });
    });
    
    elements.backBtn.addEventListener('click', goBack);
    elements.prevBtn.addEventListener('click', showPreviousPoster);
    elements.nextBtn.addEventListener('click', showNextPoster);
}

// ========================================
// REMOTE CONTROL / KEYBOARD HANDLER
// ========================================

function handleKeyPress(e) {
    var key = e.key;
    
    var handledKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Backspace'];
    if (handledKeys.indexOf(key) !== -1) {
        e.preventDefault();
    }
    
    if (state.currentScreen === 'home') {
        handleHomeScreenKeys(key);
    } else if (state.currentScreen === 'category') {
        handleCategoryScreenKeys(key);
    }
}

// ========================================
// HOME SCREEN KEY HANDLER
// ========================================

function handleHomeScreenKeys(key) {
    var navCount = elements.navButtons.length;
    
    switch (key) {
        case 'ArrowLeft':
            state.focusedNavIndex = Math.max(0, state.focusedNavIndex - 1);
            focusNavigation(state.focusedNavIndex);
            break;
            
        case 'ArrowRight':
            state.focusedNavIndex = Math.min(navCount - 1, state.focusedNavIndex + 1);
            focusNavigation(state.focusedNavIndex);
            break;
            
        case 'ArrowUp':
            state.focusedNavIndex = Math.max(0, state.focusedNavIndex - 1);
            focusNavigation(state.focusedNavIndex);
            break;
            
        case 'ArrowDown':
            state.focusedNavIndex = Math.min(navCount - 1, state.focusedNavIndex + 1);
            focusNavigation(state.focusedNavIndex);
            break;
            
        case 'Enter':
        case 'OK':
            var category = elements.navButtons[state.focusedNavIndex].dataset.category;
            openCategory(category);
            break;
    }
}

// ========================================
// CATEGORY SCREEN KEY HANDLER
// ========================================

function handleCategoryScreenKeys(key) {
    switch (key) {
        case 'ArrowLeft':
            showPreviousPoster();
            break;
            
        case 'ArrowRight':
            showNextPoster();
            break;
            
        case 'ArrowUp':
        case 'Escape':
        case 'Backspace':
            goBack();
            break;
            
        case 'Enter':
        case 'OK':
            if (elements.backBtn.classList.contains('focused')) {
                goBack();
            }
            break;
    }
}

// ========================================
// FOCUS MANAGEMENT
// ========================================

function focusNavigation(index) {
    elements.navButtons.forEach(function(btn) {
        btn.classList.remove('focused');
    });
    
    elements.navButtons[index].classList.add('focused');
}

function clearAllFocus() {
    elements.navButtons.forEach(function(btn) {
        btn.classList.remove('focused');
    });
    elements.backBtn.classList.remove('focused');
    elements.prevBtn.classList.remove('focused');
    elements.nextBtn.classList.remove('focused');
}

// ========================================
// SCREEN NAVIGATION
// ========================================

function openCategory(categoryKey) {
    var category = categories[categoryKey];
    if (!category) return;
    
    state.currentCategory = categoryKey;
    state.currentPosterIndex = 0;
    state.currentScreen = 'category';
    
    elements.categoryTitle.textContent = category.title;
    
    if (category.posters.length > 0) {
        buildIndicatorDots(category.posters.length);
        loadPoster(0);
        showPosterControls(true);
    } else {
        elements.currentPoster.src = '';
        elements.currentPoster.alt = 'No content available';
        elements.indicatorText.textContent = '';
        elements.indicatorDots.innerHTML = '';
        showPosterControls(false);
    }
    
    elements.homeScreen.classList.remove('active');
    elements.categoryScreen.classList.add('active');
    
    clearAllFocus();
}

function goBack() {
    state.currentScreen = 'home';
    state.currentCategory = null;
    
    elements.categoryScreen.classList.remove('active');
    elements.homeScreen.classList.add('active');
    
    clearAllFocus();
    focusNavigation(state.focusedNavIndex);
}

function showPosterControls(show) {
    if (show) {
        elements.prevBtn.style.display = '';
        elements.nextBtn.style.display = '';
        elements.indicatorDots.parentElement.style.display = '';
    } else {
        elements.prevBtn.style.display = 'none';
        elements.nextBtn.style.display = 'none';
        elements.indicatorDots.parentElement.style.display = 'none';
    }
}

// ========================================
// POSTER INDICATOR DOTS
// ========================================

function buildIndicatorDots(count) {
    elements.indicatorDots.innerHTML = '';
    
    // Show dots only for reasonable number of posters
    var maxDots = Math.min(count, 15);
    
    for (var i = 0; i < maxDots; i++) {
        var dot = document.createElement('span');
        dot.className = 'indicator-dot';
        elements.indicatorDots.appendChild(dot);
    }
    
    updateIndicatorDots();
}

function updateIndicatorDots() {
    var dots = elements.indicatorDots.querySelectorAll('.indicator-dot');
    dots.forEach(function(dot, index) {
        if (index === state.currentPosterIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ========================================
// POSTER NAVIGATION
// ========================================

function loadPoster(index) {
    var category = categories[state.currentCategory];
    if (!category || category.posters.length === 0) return;
    
    state.currentPosterIndex = index;
    
    elements.currentPoster.classList.add('loading');
    
    var posterSrc = category.posters[index];
    
    function handlePosterLoad() {
        elements.currentPoster.classList.remove('loading');
        elements.currentPoster.classList.add('loaded');
        setTimeout(function() {
            elements.currentPoster.classList.remove('loaded');
        }, 280);
    }
    
    function handlePosterError() {
        elements.currentPoster.classList.remove('loading');
        elements.currentPoster.alt = 'Image not available';
    }
    
    elements.currentPoster.onload = handlePosterLoad;
    elements.currentPoster.onerror = handlePosterError;
    
    elements.currentPoster.alt = category.title + ' - Poster ' + (index + 1);
    elements.currentPoster.src = posterSrc;
    
    if (elements.currentPoster.complete && elements.currentPoster.naturalWidth > 0) {
        handlePosterLoad();
    }
    
    updateIndicator();
    updateIndicatorDots();
    updateControlButtons();
}

function showPreviousPoster() {
    var category = categories[state.currentCategory];
    if (!category || category.posters.length === 0) return;
    
    var newIndex = state.currentPosterIndex > 0
        ? state.currentPosterIndex - 1
        : category.posters.length - 1;
    
    loadPoster(newIndex);
}

function showNextPoster() {
    var category = categories[state.currentCategory];
    if (!category || category.posters.length === 0) return;
    
    var newIndex = state.currentPosterIndex < category.posters.length - 1
        ? state.currentPosterIndex + 1
        : 0;
    
    loadPoster(newIndex);
}

function updateIndicator() {
    var category = categories[state.currentCategory];
    if (!category) return;
    
    var total = category.posters.length;
    var current = total > 0 ? state.currentPosterIndex + 1 : 0;
    
    elements.indicatorText.textContent = current + ' / ' + total;
}

function updateControlButtons() {
    var category = categories[state.currentCategory];
    if (!category) return;
    
    var hasMultiple = category.posters.length > 1;
    elements.prevBtn.disabled = !hasMultiple;
    elements.nextBtn.disabled = !hasMultiple;
}

// ========================================
// INITIALIZE
// ========================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
