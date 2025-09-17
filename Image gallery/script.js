document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    let visibleItems = [];

    // --- Filter Functionality ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Manage active button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // Show/hide items based on filter
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // --- Lightbox Functionality ---
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Update visibleItems array based on current filter
            visibleItems = Array.from(document.querySelectorAll('.gallery-item:not(.hide)'));
            currentIndex = visibleItems.indexOf(item);
            
            // Open lightbox
            updateLightbox();
            lightbox.style.display = 'flex';
        });
    });

    function updateLightbox() {
        const item = visibleItems[currentIndex];
        const imgSrc = item.querySelector('img').src;
        lightboxImg.src = imgSrc;
    }
    
    // Navigation functions
    function showNextImage() {
        currentIndex = (currentIndex + 1) % visibleItems.length;
        updateLightbox();
    }
    
    function showPrevImage() {
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightbox();
    }
    
    function closeLightbox() {
        lightbox.style.display = 'none';
    }

    // Event Listeners for lightbox
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);
    closeBtn.addEventListener('click', closeLightbox);
    
    // Close lightbox on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });
});