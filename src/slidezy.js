function Slidezy(selector, options) {
  this.container = document.querySelector(selector);

  if (!this.container)
    return console.error(`Slidezy: Container "${selector} not found"`);

  this.opt = Object.assign(
    {
      items: 1,
      loop: false,
      speed: 300,
      nav: true,
    },
    options,
  );

  this.slides = Array.from(this.container.children);
  this.currentIndex = this.opt.loop ? this.opt.items : 0;

  this._init();
}

Slidezy.prototype.moveSlide = function (step) {
  if (this._isAnimating) return;
  this._isAnimating = true;

  const maxIndex = this.slides.length - this.opt.items;
  this.currentIndex = Math.min(Math.max(this.currentIndex + step, 0), maxIndex);

  setTimeout(() => {
    if (this.opt.loop) {
      if (this.currentIndex <= 0) {
        this.currentIndex = maxIndex - this.opt.items;
        this._updatePosition(true);
      } else if (this.currentIndex >= maxIndex) {
        this.currentIndex = this.opt.items;
        this._updatePosition(true);
      }
    }
    this._isAnimating = false;
  }, this.opt.speed);

  this._updatePosition();
};

Slidezy.prototype._updatePosition = function (instant = false) {
  this.offset = -this.currentIndex * (100 / this.opt.items);
  this.track.style.transition = instant
    ? "none"
    : `transform ${this.opt.speed}ms ease`;
  this.track.style.transform = `translateX(${this.offset}%)`;

  if (this.opt.nav && !instant) this._updateNav();
};

Slidezy.prototype._updateNav = function () {
  let realIndex = this.currentIndex;

  if (this.opt.loop) {
    const slideCount = this.slides.length - this.opt.items * 2;
    realIndex = (this.currentIndex - this.opt.items + slideCount) % slideCount;
  }

  const pageIndex = Math.floor(realIndex / this.opt.items);
  const dots = Array.from(this.navWrapper.children);

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === pageIndex);
  });
};

Slidezy.prototype._init = function () {
  this.container.classList.add("slidezy-wrapper");

  this._createContent();
  this._createTrack();
  this._createControl();

  if (this.opt.nav) this._createNav();
  this._updatePosition();
};

Slidezy.prototype._createContent = function () {
  this.content = document.createElement("div");
  this.content.className = "slidezy-content";
  this.container.appendChild(this.content);
};

Slidezy.prototype._createTrack = function () {
  this.track = document.createElement("div");
  this.track.className = "slidezy-track";

  if (this.opt.loop) {
    const headClone = this.slides
      .slice(-this.opt.items)
      .map((slide) => slide.cloneNode(true));
    const tailClone = this.slides
      .slice(0, this.opt.items)
      .map((slide) => slide.cloneNode(true));
    this.slides = headClone.concat(this.slides.concat(tailClone));
  }

  this.slides.forEach((slide) => {
    slide.classList.add("slidezy-slide");
    slide.style.flexBasis = `${100 / this.opt.items}%`;
    this.track.appendChild(slide);
  });

  this.content.appendChild(this.track);
};

Slidezy.prototype._createControl = function () {
  this.preBtn = document.createElement("button");
  this.nextBtn = document.createElement("button");

  this.preBtn.className = "slidezy-prev";
  this.nextBtn.className = "slidezy-next";

  this.preBtn.textContent = "<";
  this.nextBtn.textContent = ">";

  this.content.append(this.preBtn, this.nextBtn);

  this.preBtn.onclick = () => this.moveSlide(-1);
  this.nextBtn.onclick = () => this.moveSlide(1);
};

Slidezy.prototype._createNav = function () {
  this.navWrapper = document.createElement("div");
  this.navWrapper.className = "slidezy-nav";

  const pageCount = Math.ceil(
    (this.slides.length - (this.opt.loop ? this.opt.items * 2 : 0)) /
      this.opt.items,
  );

  for (let i = 0; i < pageCount; i++) {
    const dot = document.createElement("button");
    dot.className = "slidezy-dot";

    if (i === 0) dot.classList.add("active");

    dot.onclick = () => {
      this.currentIndex =
        i * this.opt.items + (this.opt.loop ? this.opt.items : 0);
      this._updatePosition();
    };

    this.navWrapper.append(dot);
  }

  this.container.appendChild(this.navWrapper);
};
