
// CLOUDFLARE R2 MEDIA STORAGE

const R2_BASE_URL = "https://pub-e911ba5cb8934094b6c105989b0ae852.r2.dev";

// Automatically redirect images and video paths to Cloudflare
document.querySelectorAll("[src], [data-video]").forEach((element) => {

    ["src", "data-video"].forEach((attribute) => {

        const originalPath = element.getAttribute(attribute);

        if (!originalPath) return;

        // Avoid modifying URLs that are already absolute
        if (originalPath.startsWith("http://") ||
            originalPath.startsWith("https://")) return;

        const cleanPath = originalPath.replace(/^\.?\//, "");

        if (
            cleanPath.startsWith("images/") ||
            cleanPath.startsWith("videos/")
        ) {
            element.setAttribute(
                attribute,
                `${R2_BASE_URL}/${cleanPath}`
            );
        }
    });
});




// PHOTOGRAPHY GALLERY

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const gallery = document.querySelector(".gallery");
const loadMoreButton = document.getElementById("load-more-btn");

// Number of photographs displayed at a time
const photosPerLoad = 30;
let visiblePhotos = photosPerLoad;

// Shuffle photographs when the page loads
const shuffledPhotos = Array.from(galleryItems);

shuffledPhotos.sort(() => Math.random() - 0.5);

shuffledPhotos.forEach(photo => {
    gallery.appendChild(photo);
});

// Display photographs based on category and visible count
function displayPhotos(filter = "all") {

    const matchingPhotos = Array.from(galleryItems).filter(item => {
        const categories = item.dataset.category.split(" ");

        return filter === "all" || categories.includes(filter);
    });

    galleryItems.forEach(item => {
        item.style.display = "none";
    });

    matchingPhotos.forEach((item, index) => {
        if (index < visiblePhotos) {
            item.style.display = "block";
        }
    });

    // Hide Load More when all matching photos are displayed
    loadMoreButton.style.display =
        matchingPhotos.length > visiblePhotos ? "inline-block" : "none";
}

// Category filters
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        // Reset to the first 30 photos when changing categories
        visiblePhotos = photosPerLoad;

        displayPhotos(filter);
    });
});

// Load More button
loadMoreButton.addEventListener("click", () => {

    visiblePhotos += photosPerLoad;

    const activeButton = document.querySelector(".filter-btn.active");
    const currentFilter = activeButton.dataset.filter;

    displayPhotos(currentFilter);
});

// Initially display the first 30 photographs
displayPhotos();



// Full-screen image viewer
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");

galleryItems.forEach(item => {
    const image = item.querySelector("img");
    const title = item.querySelector("h3");
    const description = item.querySelector("p");

    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxCaption.innerHTML = `
            <h2>${title.textContent}</h2>
            <p>${description.textContent}</p>
        `;

        lightbox.showModal();
        
    });
});

// Disable right-click on fullscreen images
lightboxImage.addEventListener("contextmenu", event => {
    event.preventDefault();
});

// Close using the X button
closeButton.addEventListener("click", () => {
    lightbox.close();
});

// Close by clicking the dark background
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

// Close using the X button
closeButton.addEventListener("click", () => {
    lightbox.close();
});

// Close by clicking the dark background
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

// FULLSCREEN VIDEO VIEWER

const videoItems = document.querySelectorAll(".video-item");

const videoLightbox = document.getElementById("video-lightbox");
const fullscreenVideo = document.getElementById("fullscreen-video");

// Disable right-click on fullscreen video
fullscreenVideo.addEventListener("contextmenu", event => {
    event.preventDefault();
});

const videoTitle = document.getElementById("video-title");
const videoDescription = document.getElementById("video-description");

const videoClose = document.querySelector(".video-close");

// Open video viewer
videoItems.forEach(item => {

    item.addEventListener("click", () => {

        const videoFile = item.dataset.video;
        const title = item.dataset.title;
        const description = item.dataset.description;

        fullscreenVideo.src = videoFile;
        fullscreenVideo.load();

        videoTitle.textContent = title;
        videoDescription.textContent = description;

        videoLightbox.showModal();

    });

});

// Close video viewer
videoClose.addEventListener("click", () => {

    fullscreenVideo.pause();
    fullscreenVideo.removeAttribute("src");
    fullscreenVideo.load();

    videoLightbox.close();

});

// Close by clicking outside the video area
videoLightbox.addEventListener("click", event => {

    if (event.target === videoLightbox) {

        fullscreenVideo.pause();
        fullscreenVideo.removeAttribute("src");
        fullscreenVideo.load();

        videoLightbox.close();

    }

});

// Stop playback when Escape closes the dialog
videoLightbox.addEventListener("close", () => {

    fullscreenVideo.pause();
    fullscreenVideo.removeAttribute("src");
    fullscreenVideo.load();

});

// Disable right-click on images to prevent downloading
document.querySelectorAll(".gallery img").forEach(image => {
    image.addEventListener("contextmenu", event => {
        event.preventDefault();
    });
});

// FEATURED VIDEO PLAY / PAUSE
const featuredVideo = document.getElementById("featured-video");

// Disable right-click on featured video
featuredVideo.addEventListener("contextmenu", event => {
    event.preventDefault();
});

featuredVideo.addEventListener("click", () => {

    if (featuredVideo.paused) {
        featuredVideo.play();
    } else {
        featuredVideo.pause();
    }

});

// Disable right-click on all videos
document.querySelectorAll("video").forEach(video => {
    video.addEventListener("contextmenu", event => {
        event.preventDefault();
    });
});