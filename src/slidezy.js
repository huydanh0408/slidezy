function Slidezy(selector, options) {
  this.container = document.querySelector(selector);

  if (!this.container)
    return console.error(`Slidezy: Container "${selector} not found"`);

  this.opt = Object.assign({}, options);

  this.slides = Array.from(this.container.children);
  this.currentIndex = 0;

  this._init();
}

Slidezy.prototype.moveSlide = function (step) {
  this.currentIndex = Math.min(
    Math.max(this.currentIndex + step, 0),
    this.slides.length - 3,
  );

  this.offset = -this.currentIndex * (100 / 3);
  this.track.style.transform = `translateX(${this.offset}%)`;
};

Slidezy.prototype._init = function () {
  this.container.classList.add("slidezy-wrapper");

  this._createTrack();
  this._createControl();
};

Slidezy.prototype._createTrack = function () {
  this.track = document.createElement("div");
  this.track.className = "slidezy-track";

  this.slides.forEach((slide) => {
    slide.classList.add("slidezy-slide");
    this.track.appendChild(slide);
  });

  this.container.appendChild(this.track);
};

Slidezy.prototype._createControl = function () {
  this.preBtn = document.createElement("button");
  this.nextBtn = document.createElement("button");

  this.preBtn.className = "slidezy-prev";
  this.nextBtn.className = "slidezy-next";

  this.preBtn.textContent = "<";
  this.nextBtn.textContent = ">";

  this.container.append(this.preBtn, this.nextBtn);

  this.preBtn.onclick = () => this.moveSlide(-1);
  this.nextBtn.onclick = () => this.moveSlide(1);
};
