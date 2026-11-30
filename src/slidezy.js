function Slidezy(selector, options) {
  this.container = document.querySelector(selector);

  if (!this.container) return `Slidezy: Container "${selector} not found"`;

  this.opt = Object.assign({}, options);

  this.slides = Array.from(this.container.children);

  this._init();
}

Slidezy.prototype.moveSlide = function (step) {
  // logic
  console.log(step);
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
