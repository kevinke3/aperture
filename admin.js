// admin.js - Complete Admin Panel Functionality
document.addEventListener('DOMContentLoaded', () => {
    // ============ DATA STORES (shared across pages) ============
    // Initialize from localStorage or use defaults
    let galleryImages = JSON.parse(localStorage.getItem('aperture_gallery')) || [
        { id: 1, src: 'https://picsum.photos/800/1000?grayscale&seed=arch1', caption: 'drift series I' },
        { id: 2, src: 'https://picsum.photos/800/1000?grayscale&seed=arch2', caption: 'drift series II' },
        { id: 3, src: 'https://picsum.photos/800/1000?grayscale&seed=arch3', caption: 'pale fire' },
        { id: 4, src: 'https://picsum.photos/800/1000?grayscale&seed=arch4', caption: 'horizon' },
        { id: 5, src: 'https://picsum.photos/800/1000?grayscale&seed=arch5', caption: 'solitude' },
        { id: 6, src: 'https://picsum.photos/800/1000?grayscale&seed=arch6', caption: 'pavilion' },
        { id: 7, src: 'https://picsum.photos/800/1000?grayscale&seed=arch7', caption: 'echo' },
        { id: 8, src: 'https://picsum.photos/800/1000?grayscale&seed=arch8', caption: 'silence' },
        { id: 9, src: 'https://picsum.photos/800/1000?grayscale&seed=arch9', caption: 'horizon II' },
        { id: 10, src: 'https://picsum.photos/800/1000?grayscale&seed=arch10', caption: 'drift III' }
    ];

    let seriesData = JSON.parse(localStorage.getItem('aperture_series')) || [
        { 
            id: 1, 
            title: 'liminal spaces', 
            year: '2024–2025', 
            description: 'Architectural thresholds, corridors, and transitional spaces photographed across european capitals. The work examines how empty architecture holds memory and anticipation.',
            meta: '12 images · medium format',
            image: 'https://picsum.photos/800/1000?grayscale&seed=series1'
        },
        { 
            id: 2, 
            title: 'drift', 
            year: '2023–2024', 
            description: 'Coastal observatories and weather stations along the north sea. A meditation on isolation, infrastructure, and the human impulse to measure the uncontrollable.',
            meta: '8 images · large format',
            image: 'https://picsum.photos/800/1000?grayscale&seed=series2'
        },
        { 
            id: 3, 
            title: 'pale fire', 
            year: '2022–2023', 
            description: 'Lighthouse interiors along the norwegian coast. The series explores the contrast between brutalist exteriors and intimate, domestic spaces within.',
            meta: '15 images · medium format',
            image: 'https://picsum.photos/800/1000?grayscale&seed=series3'
        }
    ];

    let journalData = JSON.parse(localStorage.getItem('aperture_journal')) || [
        {
            id: 1,
            date: "27 march 2025",
            title: "on light and shadow",
            location: "copenhagen / malmö",
            excerpt: "The most compelling images live in the threshold—where light barely grazes the subject and shadow claims the rest...",
            fullContent: {
                introduction: "For the past three months, I've been documenting the Øresund region—the bridge, the coastline, the modernist architecture that punctuates both cities.",
                body: "The challenge with photographing in these conditions is the extreme dynamic range...",
                technicalNote: "All images in this series were shot on a Hasselblad 503CW with 80mm f/2.8 lens...",
                reflection: "What I'm realizing is that these threshold images aren't really about the buildings at all...",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=light1", caption: "Øresund Bridge, 18:47" }
                ],
                camera: "Hasselblad 503CW, 80mm f/2.8",
                film: "Ilford Delta 400 @ 800",
                year: "2025"
            }
        }
    ];

    // ============ DOM Elements ============
    const loginBox = document.getElementById('loginBox');
    const dashboard = document.getElementById('dashboard');
    const passwordInput = document.getElementById('passwordInput');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Tab elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // Gallery elements
    const galleryDropZone = document.getElementById('galleryDropZone');
    const galleryFileInput = document.getElementById('galleryFileInput');
    const galleryPreviewGrid = document.getElementById('galleryPreviewGrid');
    const galleryManageGrid = document.getElementById('galleryManageGrid');
    
    // Series elements
    const addSeriesBtn = document.getElementById('addSeriesBtn');
    const seriesManageGrid = document.getElementById('seriesManageGrid');
    
    // Journal elements
    const addJournalBtn = document.getElementById('addJournalBtn');
    const journalManageGrid = document.getElementById('journalManageGrid');

    const ADMIN_PASS = "studio";

    // ============ Helper Functions ============
    function showMessage(text, type = 'success') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `admin-message ${type}`;
        msgDiv.textContent = text;
        dashboard.insertBefore(msgDiv, dashboard.firstChild);
        setTimeout(() => msgDiv.remove(), 3000);
    }

    function saveAllData() {
        localStorage.setItem('aperture_gallery', JSON.stringify(galleryImages));
        localStorage.setItem('aperture_series', JSON.stringify(seriesData));
        localStorage.setItem('aperture_journal', JSON.stringify(journalData));
    }

    // ============ Gallery Management ============
    function renderGalleryManage() {
        if (!galleryManageGrid) return;
        galleryManageGrid.innerHTML = '';
        galleryImages.forEach((img) => {
            const div = document.createElement('div');
            div.className = 'manage-item';
            div.innerHTML = `
                <img src="${img.src}" alt="${img.caption}">
                <div class="manage-actions">
                    <button class="mini-btn edit-gallery" data-id="${img.id}">edit</button>
                    <button class="mini-btn delete-gallery" data-id="${img.id}">delete</button>
                </div>
            `;
            galleryManageGrid.appendChild(div);
        });

        // Delete handlers
        document.querySelectorAll('.delete-gallery').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                galleryImages = galleryImages.filter(img => img.id !== id);
                renderGalleryManage();
                saveAllData();
                showMessage('Image deleted successfully');
            });
        });

        // Edit handlers
        document.querySelectorAll('.edit-gallery').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                const img = galleryImages.find(i => i.id === id);
                const newCaption = prompt('Edit caption:', img.caption);
                if (newCaption !== null && newCaption.trim() !== '') {
                    img.caption = newCaption.trim();
                    renderGalleryManage();
                    saveAllData();
                    showMessage('Caption updated');
                }
            });
        });
    }

    // Handle gallery file uploads
    function handleGalleryFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'preview-item';
                    previewItem.innerHTML = `
                        <img src="${e.target.result}" alt="preview">
                        <div class="preview-actions">
                            <button class="mini-btn publish-gallery">publish</button>
                            <button class="mini-btn discard-preview">discard</button>
                        </div>
                    `;
                    galleryPreviewGrid.appendChild(previewItem);

                    // Publish
                    previewItem.querySelector('.publish-gallery').addEventListener('click', () => {
                        const newId = Date.now() + Math.random();
                        const caption = prompt('Enter caption for this image:', 'untitled');
                        galleryImages.push({
                            id: newId,
                            src: e.target.result,
                            caption: caption || 'untitled'
                        });
                        renderGalleryManage();
                        previewItem.remove();
                        saveAllData();
                        showMessage('Image published to gallery');
                    });

                    // Discard
                    previewItem.querySelector('.discard-preview').addEventListener('click', () => {
                        previewItem.remove();
                    });
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // ============ Series Management ============
    function renderSeriesManage() {
        if (!seriesManageGrid) return;
        seriesManageGrid.innerHTML = '';
        seriesData.forEach((series) => {
            const div = document.createElement('div');
            div.className = 'series-admin-item';
            div.innerHTML = `
                <span>${series.title} (${series.year})</span>
                <div class="item-actions">
                    <button class="mini-btn edit-series" data-id="${series.id}">edit</button>
                    <button class="mini-btn delete-series" data-id="${series.id}">delete</button>
                </div>
            `;
            seriesManageGrid.appendChild(div);
        });

        // Delete handlers
        document.querySelectorAll('.delete-series').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                seriesData = seriesData.filter(s => s.id !== id);
                renderSeriesManage();
                saveAllData();
                showMessage('Series deleted');
            });
        });

        // Edit handlers
        document.querySelectorAll('.edit-series').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                const series = seriesData.find(s => s.id === id);
                const newTitle = prompt('Edit title:', series.title);
                if (newTitle) {
                    series.title = newTitle;
                    series.year = prompt('Edit year:', series.year) || series.year;
                    series.description = prompt('Edit description:', series.description) || series.description;
                    renderSeriesManage();
                    saveAllData();
                    showMessage('Series updated');
                }
            });
        });
    }

    // ============ Journal Management ============
    function renderJournalManage() {
        if (!journalManageGrid) return;
        journalManageGrid.innerHTML = '';
        journalData.forEach((entry) => {
            const div = document.createElement('div');
            div.className = 'journal-admin-item';
            div.innerHTML = `
                <span>${entry.title} (${entry.date})</span>
                <div class="item-actions">
                    <button class="mini-btn edit-journal" data-id="${entry.id}">edit</button>
                    <button class="mini-btn delete-journal" data-id="${entry.id}">delete</button>
                </div>
            `;
            journalManageGrid.appendChild(div);
        });

        // Delete handlers
        document.querySelectorAll('.delete-journal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                journalData = journalData.filter(j => j.id !== id);
                renderJournalManage();
                saveAllData();
                showMessage('Journal entry deleted');
            });
        });

        // Edit handlers (simplified - would open full editor in production)
        document.querySelectorAll('.edit-journal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                const entry = journalData.find(j => j.id === id);
                const newTitle = prompt('Edit title:', entry.title);
                if (newTitle) {
                    entry.title = newTitle;
                    entry.date = prompt('Edit date:', entry.date) || entry.date;
                    renderJournalManage();
                    saveAllData();
                    showMessage('Journal entry updated');
                }
            });
        });
    }

    // ============ Tab Switching ============
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            // Update active states
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabPanes.forEach(pane => pane.style.display = 'none');
            document.getElementById(`${tab}Tab`).style.display = 'block';
        });
    });

    // ============ Event Listeners ============
    
    // Gallery upload
    if (galleryDropZone) {
        galleryDropZone.addEventListener('click', () => galleryFileInput.click());
        
        galleryDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            galleryDropZone.style.background = '#f0f0f0';
        });
        
        galleryDropZone.addEventListener('dragleave', () => {
            galleryDropZone.style.background = '#fafafa';
        });
        
        galleryDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            galleryDropZone.style.background = '#fafafa';
            handleGalleryFiles(e.dataTransfer.files);
        });
    }

    if (galleryFileInput) {
        galleryFileInput.addEventListener('change', (e) => {
            handleGalleryFiles(e.target.files);
            galleryFileInput.value = '';
        });
    }

    // Add series
    if (addSeriesBtn) {
        addSeriesBtn.addEventListener('click', () => {
            const title = document.getElementById('newSeriesTitle')?.value;
            const year = document.getElementById('newSeriesYear')?.value;
            const description = document.getElementById('newSeriesDescription')?.value;
            const meta = document.getElementById('newSeriesMeta')?.value;
            const image = document.getElementById('newSeriesImage')?.value;

            if (!title || !year || !description) {
                showMessage('Please fill in required fields (title, year, description)', 'error');
                return;
            }

            const newSeries = {
                id: Date.now(),
                title,
                year,
                description,
                meta: meta || 'new series',
                image: image || `https://picsum.photos/800/1000?grayscale&seed=${Date.now()}`
            };

            seriesData.push(newSeries);
            renderSeriesManage();
            saveAllData();
            
            // Clear form
            ['newSeriesTitle', 'newSeriesYear', 'newSeriesDescription', 'newSeriesMeta', 'newSeriesImage'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            
            showMessage('Series added successfully');
        });
    }

    // Add journal entry
    if (addJournalBtn) {
        addJournalBtn.addEventListener('click', () => {
            const title = document.getElementById('newJournalTitle')?.value;
            const date = document.getElementById('newJournalDate')?.value;
            const location = document.getElementById('newJournalLocation')?.value;
            const excerpt = document.getElementById('newJournalExcerpt')?.value;
            const intro = document.getElementById('newJournalIntro')?.value;
            const body = document.getElementById('newJournalBody')?.value;
            const technical = document.getElementById('newJournalTechnical')?.value;
            const reflection = document.getElementById('newJournalReflection')?.value;
            const camera = document.getElementById('newJournalCamera')?.value;
            const film = document.getElementById('newJournalFilm')?.value;

            if (!title || !date || !excerpt) {
                showMessage('Please fill in required fields (title, date, excerpt)', 'error');
                return;
            }

            const newEntry = {
                id: Date.now(),
                date,
                title,
                location: location || 'unknown',
                excerpt,
                fullContent: {
                    introduction: intro || 'Introduction pending...',
                    body: body || 'Field notes pending...',
                    technicalNote: technical || 'Technical details pending...',
                    reflection: reflection || 'Reflection pending...',
                    images: [{ src: 'https://picsum.photos/600/450?grayscale', caption: 'placeholder' }],
                    camera: camera || 'not specified',
                    film: film || 'not specified',
                    year: date.split(' ').pop() || '2025'
                }
            };

            journalData.push(newEntry);
            renderJournalManage();
            saveAllData();
            
            // Clear form
            ['newJournalTitle', 'newJournalDate', 'newJournalLocation', 'newJournalExcerpt', 
             'newJournalIntro', 'newJournalBody', 'newJournalTechnical', 'newJournalReflection',
             'newJournalCamera', 'newJournalFilm'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            
            showMessage('Journal entry added successfully');
        });
    }

    // ============ Login / Logout ============
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (passwordInput.value === ADMIN_PASS) {
                loginBox.style.display = 'none';
                dashboard.style.display = 'block';
                
                // Render all management views
                renderGalleryManage();
                renderSeriesManage();
                renderJournalManage();
                
                showMessage('Welcome, curator');
            } else {
                alert('Incorrect passcode (hint: studio)');
            }
        });

        // Allow Enter key
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginBtn.click();
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            loginBox.style.display = 'flex';
            dashboard.style.display = 'none';
            passwordInput.value = '';
            galleryPreviewGrid.innerHTML = '';
            showMessage('Logged out successfully');
        });
    }

    // Handle active nav state
    const currentPage = window.location.pathname.split('/').pop() || 'admin.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});