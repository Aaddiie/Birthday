// Birthday Celebration JavaScript

// Global variables
let isMusicPlaying = false;
let giftOpened = false;
let magicCount = 0;
let currentImageIndex = 0;
let images = [];
let modalCurrentIndex = 0;

// Sample image URLs - Replace these with your actual image URLs
const sampleImages = [
    'assests/WhatsApp Image 2025-11-23 at 10.51.18 PM.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.18 PM1.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.19 PM.jpeg',
    // 'assests/WhatsApp Image 2025-11-23 at 10.51.19 PM1.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.19 PM2.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.19 PM3.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.19 PM4.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.20 PM5.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.20 PM6.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.21 PM7.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.22 PM.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.22 PM11.jpeg',
    'assests/WhatsApp Image 2025-11-23 at 10.51.23 PM9.jpeg',
    
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize gallery
    initializeGallery();
    
    // Add initial animations
    setTimeout(() => {
        createConfetti();
    }, 1000);
    
    // Add some floating hearts periodically
    setInterval(createFloatingHeart, 3000);
    
    // Add rainbow effect to title periodically
    setInterval(toggleRainbowTitle, 4000);
});

// Initialize gallery
function initializeGallery() {
    images = [...sampleImages];
    loadGalleryImages();
    updateImageCounter();
}

// Load gallery images
function loadGalleryImages() {
    const gallery = document.getElementById('imageGallery');
    gallery.innerHTML = '';
    
    // Show first 12 images in the main gallery
    const imagesToShow = images.slice(0, 12);
    
    imagesToShow.forEach((imageUrl, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => openImageModal(index);
        
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';
        
        // Add loading animation
        img.style.opacity = '0';
        img.onload = function() {
            img.style.transition = 'opacity 0.5s ease';
            img.style.opacity = '1';
        };
        
        galleryItem.appendChild(img);
        gallery.appendChild(galleryItem);
    });
    
    // Add placeholder for remaining images if any
    if (images.length > 12) {
        const placeholder = document.createElement('div');
        placeholder.className = 'gallery-item placeholder';
        placeholder.innerHTML = `<i class="fas fa-plus"></i><br><small>+${images.length - 12} more</small>`;
        placeholder.onclick = () => openGalleryModal();
        gallery.appendChild(placeholder);
    }
}

// Update image counter
function updateImageCounter() {
    const counter = document.getElementById('imageCounter');
    counter.textContent = `${currentImageIndex + 1} / ${images.length}`;
}

// Previous image
function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    loadGalleryImages();
    updateImageCounter();
    createConfetti();
}

// Next image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    loadGalleryImages();
    updateImageCounter();
    createConfetti();
}

// Open gallery modal
function openGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.add('active');
    loadModalImages();
    updateModalCounter();
    
    // Add confetti effect
    createConfetti();
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close gallery modal
function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// Load modal images
function loadModalImages() {
    const modalGallery = document.getElementById('modalGallery');
    modalGallery.innerHTML = '';
    
    images.forEach((imageUrl, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => {
            modalCurrentIndex = index;
            updateModalCounter();
            showFullSizeImage(imageUrl, index);
        };
        
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';
        
        galleryItem.appendChild(img);
        modalGallery.appendChild(galleryItem);
    });
}

// Show full size image
function showFullSizeImage(imageUrl, index) {
    // Create full size image modal
    const fullSizeModal = document.createElement('div');
    fullSizeModal.className = 'full-size-modal';
    fullSizeModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 20000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: modalAppear 0.3s ease-out;
    `;
    
    const imageContainer = document.createElement('div');
    imageContainer.style.cssText = `
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        text-align: center;
    `;
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 10px;
    `;
    closeBtn.onclick = () => document.body.removeChild(fullSizeModal);
    
    const imageInfo = document.createElement('div');
    imageInfo.style.cssText = `
        color: white;
        margin-top: 15px;
        font-size: 1.1rem;
    `;
    imageInfo.textContent = `Memory ${index + 1} of ${images.length}`;
    
    imageContainer.appendChild(img);
    imageContainer.appendChild(closeBtn);
    imageContainer.appendChild(imageInfo);
    fullSizeModal.appendChild(imageContainer);
    
    // Close on background click
    fullSizeModal.onclick = (e) => {
        if (e.target === fullSizeModal) {
            document.body.removeChild(fullSizeModal);
        }
    };
    
    document.body.appendChild(fullSizeModal);
    
    // Add confetti effect
    createConfetti();
}

// Previous modal image
function previousModalImage() {
    modalCurrentIndex = (modalCurrentIndex - 1 + images.length) % images.length;
    updateModalCounter();
    createConfetti();
}

// Next modal image
function nextModalImage() {
    modalCurrentIndex = (modalCurrentIndex + 1) % images.length;
    updateModalCounter();
    createConfetti();
}

// Update modal counter
function updateModalCounter() {
    const counter = document.getElementById('modalCounter');
    counter.textContent = `${modalCurrentIndex + 1} / ${images.length}`;
}

// Shuffle gallery
function shuffleGallery() {
    // Fisher-Yates shuffle algorithm
    for (let i = images.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [images[i], images[j]] = [images[j], images[i]];
    }
    
    loadGalleryImages();
    createConfetti();
    
    // Show shuffle message
    showMessage('🎲 Gallery shuffled!', 'success');
}

// Show message
function showMessage(text, type = 'info') {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? 'linear-gradient(45deg, #28a745, #20c997)' : 'linear-gradient(45deg, #ff6b9d, #c44569)'};
        color: white;
        padding: 15px 30px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        animation: cardAppear 0.5s ease-out;
    `;
    message.textContent = text;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, 3000);
}

// Open image modal (for individual images)
function openImageModal(index) {
    modalCurrentIndex = index;
    openGalleryModal();
    updateModalCounter();
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#f093fb', '#ffd93d', '#6bcf7f', '#4d9de0'];
    const container = document.getElementById('confetti-container');
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            
            container.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }, i * 100);
    }
}

// Create floating heart
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
    heart.style.animationDelay = '0s';
    
    document.querySelector('.floating-hearts').appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 8000);
}

// Magic button functionality
function createMagic() {
    magicCount++;
    
    // Create magic sparkles
    const sparkles = ['✨', '🌟', '💫', '⭐', '🎆', '🎇'];
    const magicButton = document.querySelector('.magic-button');
    
    // Add sparkle effect around button
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('span');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.left = (Math.random() * 200 - 100) + 'px';
            sparkle.style.top = (Math.random() * 200 - 100) + 'px';
            sparkle.style.animation = 'sparkle 1s ease-out forwards';
            
            magicButton.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
    
    // Change button text based on magic count
    const buttonText = magicButton.querySelector('span') || magicButton;
    if (magicCount === 1) {
        buttonText.innerHTML = '<i class="fas fa-magic"></i> More Magic!';
    } else if (magicCount === 2) {
        buttonText.innerHTML = '<i class="fas fa-star"></i> Even More Magic!';
    } else if (magicCount === 3) {
        buttonText.innerHTML = '<i class="fas fa-crown"></i> Ultimate Magic!';
    } else {
        buttonText.innerHTML = '<i class="fas fa-infinity"></i> Infinite Magic!';
    }
    
    // Add rainbow effect to card
    const card = document.querySelector('.birthday-card');
    card.classList.add('rainbow-text');
    setTimeout(() => {
        card.classList.remove('rainbow-text');
    }, 2000);
    
    // Create more confetti
    createConfetti();
    
    // Add shake effect
    card.classList.add('shake');
    setTimeout(() => {
        card.classList.remove('shake');
    }, 500);
}

// Gift opening functionality
function openGift() {
    if (giftOpened) return;
    
    giftOpened = true;
    const giftBox = document.querySelector('.gift-box');
    const giftText = document.querySelector('.gift-text');
    
    // Open the gift
    giftBox.classList.add('opened');
    
    // Change text
    giftText.textContent = 'Surprise! 🎉';
    giftText.style.color = '#ff6b9d';
    giftText.style.fontWeight = 'bold';
    
    // Create special effects
    createConfetti();
    
    // Show special message
    setTimeout(() => {
        showSpecialMessage();
    }, 1000);
    
    // Add floating emojis
    const emojis = ['🎁', '💝', '💖', '🎂', '🎈', '🎊'];
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createFloatingEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
        }, i * 200);
    }
}

// Show special message
function showSpecialMessage() {
    const message = document.createElement('div');
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.background = 'linear-gradient(45deg, #ff6b9d, #c44569)';
    message.style.color = 'white';
    message.style.padding = '30px 40px';
    message.style.borderRadius = '20px';
    message.style.fontSize = '1.5rem';
    message.style.fontWeight = 'bold';
    message.style.zIndex = '10000';
    message.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    message.style.animation = 'cardAppear 0.5s ease-out';
    message.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 15px;">🎉</div>
            <div>You're the most amazing person!</div>
            <div style="font-size: 1rem; margin-top: 10px; opacity: 0.9;">Every day with you is a gift ❤️</div>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, 3000);
}

// Create floating emoji
function createFloatingEmoji(emoji) {
    const emojiElement = document.createElement('div');
    emojiElement.textContent = emoji;
    emojiElement.style.position = 'fixed';
    emojiElement.style.fontSize = '2rem';
    emojiElement.style.pointerEvents = 'none';
    emojiElement.style.zIndex = '1000';
    emojiElement.style.left = Math.random() * 100 + '%';
    emojiElement.style.top = '100vh';
    emojiElement.style.animation = 'float 4s ease-in-out forwards';
    
    document.body.appendChild(emojiElement);
    
    setTimeout(() => {
        if (emojiElement.parentNode) {
            emojiElement.parentNode.removeChild(emojiElement);
        }
    }, 4000);
}

// Add wish functionality
function addWish() {
    const wishes = [
        "You make every day feel like a celebration! 🎊",
        "Your smile brightens up my world! ☀️",
        "You're absolutely perfect just the way you are! ✨",
        "Thank you for being you! 💖",
        "You deserve all the happiness in the world! 🌍",
        "You're my favorite person ever! 🥰",
        "Every moment with you is precious! 💎",
        "You're the reason I believe in magic! 🪄",
        "You're more beautiful than all the stars! ⭐",
        "You're my everything! 💕"
    ];
    
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
    const wishesList = document.getElementById('wishesList');
    
    const newWish = document.createElement('div');
    newWish.className = 'wish';
    newWish.textContent = randomWish;
    
    wishesList.appendChild(newWish);
    
    // Add rainbow effect to new wish
    newWish.classList.add('rainbow-text');
    setTimeout(() => {
        newWish.classList.remove('rainbow-text');
    }, 2000);
    
    // Scroll to new wish
    newWish.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Toggle rainbow title effect
function toggleRainbowTitle() {
    const title = document.querySelector('.birthday-title');
    title.classList.add('rainbow-text');
    setTimeout(() => {
        title.classList.remove('rainbow-text');
    }, 2000);
}

// Music player functionality
function toggleMusic() {
    const musicBtn = document.getElementById('musicIcon');
    const audio = document.getElementById('birthdayMusic');
    
    if (isMusicPlaying) {
        audio.pause();
        musicBtn.className = 'fas fa-music';
        musicBtn.parentElement.classList.remove('playing');
        isMusicPlaying = false;
    } else {
        audio.play().catch(e => {
            console.log('Audio play failed:', e);
            // Fallback: show message that music is not available
            showMusicMessage();
        });
        musicBtn.className = 'fas fa-pause';
        musicBtn.parentElement.classList.add('playing');
        isMusicPlaying = true;
    }
}

// Show music message
function showMusicMessage() {
    const message = document.createElement('div');
    message.style.position = 'fixed';
    message.style.bottom = '100px';
    message.style.right = '30px';
    message.style.background = 'rgba(0, 0, 0, 0.8)';
    message.style.color = 'white';
    message.style.padding = '10px 15px';
    message.style.borderRadius = '10px';
    message.style.fontSize = '0.9rem';
    message.style.zIndex = '10000';
    message.textContent = '🎵 Music not available';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, 3000);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'm':
        case 'M':
            toggleMusic();
            break;
        case ' ':
            e.preventDefault();
            createMagic();
            break;
        case 'g':
        case 'G':
            openGift();
            break;
        case 'w':
        case 'W':
            addWish();
            break;
        case 'Escape':
            closeGalleryModal();
            break;
        case 'ArrowLeft':
            if (document.getElementById('galleryModal').classList.contains('active')) {
                previousModalImage();
            } else {
                previousImage();
            }
            break;
        case 'ArrowRight':
            if (document.getElementById('galleryModal').classList.contains('active')) {
                nextModalImage();
            } else {
                nextImage();
            }
            break;
    }
});

// Add mouse trail effect
let mouseTrail = [];
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.1) { // 10% chance to create sparkle
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '1rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        sparkle.textContent = '✨';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
});

// Add page load celebration
window.addEventListener('load', function() {
    // Create initial confetti burst
    setTimeout(() => {
        createConfetti();
    }, 500);
    
    // Add welcome message
    setTimeout(() => {
        const welcomeMsg = document.createElement('div');
        welcomeMsg.style.position = 'fixed';
        welcomeMsg.style.top = '20px';
        welcomeMsg.style.left = '50%';
        welcomeMsg.style.transform = 'translateX(-50%)';
        welcomeMsg.style.background = 'linear-gradient(45deg, #ff6b9d, #c44569)';
        welcomeMsg.style.color = 'white';
        welcomeMsg.style.padding = '15px 30px';
        welcomeMsg.style.borderRadius = '25px';
        welcomeMsg.style.fontSize = '1.1rem';
        welcomeMsg.style.fontWeight = 'bold';
        welcomeMsg.style.zIndex = '10000';
        welcomeMsg.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        welcomeMsg.style.animation = 'cardAppear 0.5s ease-out';
        welcomeMsg.innerHTML = '🎉 Welcome to your special day! 🎉';
        
        document.body.appendChild(welcomeMsg);
        
        setTimeout(() => {
            if (welcomeMsg.parentNode) {
                welcomeMsg.parentNode.removeChild(welcomeMsg);
            }
        }, 3000);
    }, 1000);
});

// Add Easter egg - click on title
document.querySelector('.birthday-title').addEventListener('click', function() {
    this.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        this.style.animation = '';
    }, 500);
    
    // Create special effect
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFloatingEmoji('💖');
        }, i * 100);
    }
});

// Add instructions tooltip
setTimeout(() => {
    const instructions = document.createElement('div');
    instructions.style.position = 'fixed';
    instructions.style.bottom = '20px';
    instructions.style.left = '20px';
    instructions.style.background = 'rgba(0, 0, 0, 0.8)';
    instructions.style.color = 'white';
    instructions.style.padding = '15px';
    instructions.style.borderRadius = '10px';
    instructions.style.fontSize = '0.8rem';
    instructions.style.zIndex = '1000';
    instructions.style.maxWidth = '200px';
    instructions.innerHTML = `
        <strong>Keyboard Shortcuts:</strong><br>
        M - Toggle Music<br>
        Space - Magic Effect<br>
        G - Open Gift<br>
        W - Add Wish<br>
        ←/→ - Navigate Gallery<br>
        Esc - Close Modal<br>
        Click title for surprise! 💖
    `;
    
    document.body.appendChild(instructions);
    
    setTimeout(() => {
        if (instructions.parentNode) {
            instructions.parentNode.removeChild(instructions);
        }
    }, 8000);
}, 5000); 