class Carousel {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.slideContents = document.querySelectorAll('.slide-content');
        this.dots = document.querySelectorAll('.dot');
        this.thumbnails = document.querySelectorAll('.thumbnail');
        this.prevBtn = document.querySelector('.carousel-btn.prev');
        this.nextBtn = document.querySelector('.carousel-btn.next');
        
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 secondes
        
        this.init();
    }

    init() {
        // Event listeners pour les boutons de navigation
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Event listeners pour les points
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Event listeners pour les vignettes
        this.thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Pause l'auto-play au survol
        document.querySelector('.carousel-main').addEventListener('mouseenter', () => this.stopAutoPlay());
        document.querySelector('.carousel-main').addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Pause l'auto-play lors du toucher (mobile)
        document.querySelector('.carousel-main').addEventListener('touchstart', () => this.stopAutoPlay());
        document.querySelector('.carousel-main').addEventListener('touchend', () => this.startAutoPlay());
        
        // Démarre l'auto-play
        this.startAutoPlay();
    }

    showSlide(index) {
        // Boucle circulaire
        if (index >= this.slides.length) {
            this.currentIndex = 0;
        } else if (index < 0) {
            this.currentIndex = this.slides.length - 1;
        } else {
            this.currentIndex = index;
        }

        // Retire la classe active de tous les slides, contenus et points
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.slideContents.forEach(content => content.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        this.thumbnails.forEach(thumbnail => thumbnail.classList.remove('active'));

        // Ajoute la classe active au slide, contenu, point et vignette courants
        this.slides[this.currentIndex].classList.add('active');
        this.slideContents[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');
        this.thumbnails[this.currentIndex].classList.add('active');
    }

    nextSlide() {
        this.showSlide(this.currentIndex + 1);
    }

    prevSlide() {
        this.showSlide(this.currentIndex - 1);
    }

    goToSlide(index) {
        this.showSlide(index);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Initialise le carousel au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    new Carousel();
});