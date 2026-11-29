class Carusel {
    constructor(rootSelector) {
        this.root = document.querySelector(rootSelector);

        if (!this.root) {
            throw new Error("No se encuentra el carrusel");
        }

        this.trail = this.root.querySelector(".carusel-trail");
        this.slides = this.root.querySelectorAll(".carusel-trail > section");
        this.slidesCount = this.slides.length;
        this.currentIndex = 0;
        this.indexedButtonsItems = [];
        this.timer = null;
        this.intervalTime = 3000;

        if (!this.trail || this.slidesCount < 3) {
            throw new Error("El carrusel requiere al menos 3 diapositivas");
        }

        this.generateLateralsUX();
        this.generateIndexedUX();
        this.moveSlide();
        this.startAutoPlay();
    }

    generateIndexedUX() {
        this.indexedButtons = document.createElement("div");
        this.indexedButtons.classList.add("carusel-indexed-btns");

        for (let i = 0; i < this.slidesCount; i++) {
            const btnIdx = document.createElement("button");

            btnIdx.type = "button";
            btnIdx.setAttribute("aria-label", `Ir a diapositiva ${i + 1}`);

            btnIdx.addEventListener("click", () => {
                this.currentIndex = i;
                this.moveSlide();
                this.startAutoPlay();
            });

            this.indexedButtons.appendChild(btnIdx);
            this.indexedButtonsItems.push(btnIdx);
        }

        this.root.appendChild(this.indexedButtons);
    }

    updateCurrentIndexedBtn() {
        this.indexedButtonsItems.forEach((button, index) => {
            const isCurrent = index === this.currentIndex;

            button.classList.toggle("current", isCurrent);
            button.setAttribute("aria-pressed", String(isCurrent));
        });
    }

    generateLateralsUX() {
        this.btnLeft = document.createElement("button");
        this.btnRight = document.createElement("button");

        this.btnLeft.type = "button";
        this.btnRight.type = "button";

        this.btnLeft.textContent = "‹";
        this.btnRight.textContent = "›";

        this.btnLeft.setAttribute("aria-label", "Diapositiva anterior");
        this.btnRight.setAttribute("aria-label", "Diapositiva siguiente");

        this.btnLeft.classList.add("carusel-btn", "carusel-btn-left");
        this.btnRight.classList.add("carusel-btn", "carusel-btn-right");

        this.btnLeft.addEventListener("click", () => {
            this.previousSlide();
            this.startAutoPlay();
        });

        this.btnRight.addEventListener("click", () => {
            this.nextSlide();
            this.startAutoPlay();
        });

        this.root.appendChild(this.btnLeft);
        this.root.appendChild(this.btnRight);
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slidesCount;
        this.moveSlide();
    }

    previousSlide() {
        this.currentIndex =
            (this.currentIndex - 1 + this.slidesCount) % this.slidesCount;
        this.moveSlide();
    }

    moveSlide() {
        this.trail.style.transform = `translateX(${-100 * this.currentIndex}%)`;
        this.updateCurrentIndexedBtn();
    }

    startAutoPlay() {
        this.stopAutoPlay();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        this.timer = setInterval(() => {
            this.nextSlide();
        }, this.intervalTime);
    }

    stopAutoPlay() {
        clearInterval(this.timer);
        this.timer = null;
    }
}

if (document.querySelector(".carusel")) {
    try {
        new Carusel(".carusel");
    } catch (error) {
        console.error(error.message);
    }
}