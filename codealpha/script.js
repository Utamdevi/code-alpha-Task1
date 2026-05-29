document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // State Variables
    let activeImages = []; // Stores currently filtered visible images
    let currentIndex = 0;

    // Initialize the collection of active images on load
    updateActiveImages();

    /* -----------------------------------------
       1. Lightbox Navigation & Functionality
    ----------------------------------------- */
    
    function updateActiveImages() {
        // Find all gallery items that are NOT hidden by filter
        activeImages = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    }

    function openLightbox(index) {
        currentIndex = index;
        const currentItem = activeImages[currentIndex];
        const imgElement = currentItem.querySelector('.gallery-img');
        
        // Update lightbox elements
        lightboxImg.src = imgElement.src;
        lightboxCaption.textContent = imgElement.alt;
        
        // Show lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    function showNext() {
        if (activeImages.length <= 1) return;
        currentIndex = (currentIndex + 1) % activeImages.length;
        openLightbox(currentIndex);
    }

    function showPrev() {
        if (activeImages.length <= 1) return;
        currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
        openLightbox(currentIndex);
    }

    // Event listeners to open lightbox on image item clicks
    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            // Find current item index within the currently filtered visible pool
            const relativeIndex = activeImages.indexOf(item);
            if (relativeIndex !== -1) {
                openLightbox(relativeIndex);
            }
        });
    });

    // Control Button click triggers
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
    
    // Close lightbox if user clicks backdrop mask area
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard controls support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });


    /* -----------------------------------------
       2. Bonus: Category Filtering System
    ----------------------------------------- */
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Toggle active visual indicator on buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const selectedFilter = e.target.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Show/Hide matching categories
                if (selectedFilter === 'all' || itemCategory === selectedFilter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });

            // Re-index array so navigation next/prev skips filtered-out items
            updateActiveImages();
        });
    });
});s