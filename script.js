// script.js - for index.html (gallery)
document.addEventListener('DOMContentLoaded', () => {
    // Gallery images data
    const galleryImages = [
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

    const galleryGrid = document.getElementById('galleryGrid');
    
    if (galleryGrid) {
        galleryImages.forEach((img, index) => {
            const item = document.createElement('div');
            item.className = 'grid-item fade-in';
            item.style.animationDelay = `${index * 0.05}s`;
            item.innerHTML = `
                <img src="${img.src}" alt="${img.caption}" loading="lazy">
                <div class="grid-caption">${img.caption}</div>
            `;
            galleryGrid.appendChild(item);
        });
    }

    // Handle active nav state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});


// admin.js - for admin.html
document.addEventListener('DOMContentLoaded', () => {
    const loginBox = document.getElementById('loginBox');
    const dashboard = document.getElementById('dashboard');
    const passwordInput = document.getElementById('passwordInput');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const previewGrid = document.getElementById('previewGrid');
    const manageGrid = document.getElementById('manageGrid');

    const ADMIN_PASS = "studio";

    // Mock gallery data for management
    let galleryImages = [
        { id: 1, src: 'https://picsum.photos/800/1000?grayscale&seed=arch1', caption: 'drift series I' },
        { id: 2, src: 'https://picsum.photos/800/1000?grayscale&seed=arch2', caption: 'drift series II' },
        { id: 3, src: 'https://picsum.photos/800/1000?grayscale&seed=arch3', caption: 'pale fire' }
    ];

    // Render manage grid
    function renderManageGrid() {
        if (!manageGrid) return;
        manageGrid.innerHTML = '';
        galleryImages.forEach((img) => {
            const div = document.createElement('div');
            div.className = 'manage-item';
            div.innerHTML = `
                <img src="${img.src}" alt="">
                <div class="manage-actions">
                    <button class="mini-btn edit-btn" data-id="${img.id}">edit</button>
                    <button class="mini-btn delete-btn" data-id="${img.id}">delete</button>
                </div>
            `;
            manageGrid.appendChild(div);
        });

        // Delete events
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                galleryImages = galleryImages.filter(img => img.id !== id);
                renderManageGrid();
            });
        });

        // Edit caption
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                const img = galleryImages.find(i => i.id === id);
                const newCaption = prompt('edit caption:', img.caption);
                if (newCaption !== null && newCaption.trim() !== '') {
                    img.caption = newCaption.trim();
                    renderManageGrid();
                }
            });
        });
    }

    // Handle file uploads
    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'preview-item';
                    previewItem.innerHTML = `
                        <img src="${e.target.result}" alt="preview">
                        <div class="preview-actions">
                            <button class="mini-btn publish-btn">publish</button>
                            <button class="mini-btn discard-btn">discard</button>
                        </div>
                    `;
                    previewGrid.appendChild(previewItem);

                    // Publish
                    previewItem.querySelector('.publish-btn').addEventListener('click', () => {
                        const newId = Date.now() + Math.random();
                        galleryImages.push({
                            id: newId,
                            src: e.target.result,
                            caption: 'untitled'
                        });
                        renderManageGrid();
                        previewItem.remove();
                    });

                    // Discard
                    previewItem.querySelector('.discard-btn').addEventListener('click', () => {
                        previewItem.remove();
                    });
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Drag & drop
    if (dropZone) {
        dropZone.addEventListener('click', () => fileInput.click());
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.background = '#f0f0f0';
        });
        dropZone.addEventListener('dragleave', () => {
            dropZone.style.background = '#fafafa';
        });
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.background = '#fafafa';
            handleFiles(e.dataTransfer.files);
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
            fileInput.value = '';
        });
    }

    // Login
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (passwordInput.value === ADMIN_PASS) {
                loginBox.style.display = 'none';
                dashboard.style.display = 'block';
                renderManageGrid();
            } else {
                alert('incorrect passcode (hint: studio)');
            }
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            loginBox.style.display = 'flex';
            dashboard.style.display = 'none';
            passwordInput.value = '';
            previewGrid.innerHTML = '';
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