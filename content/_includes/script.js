window.PageContent = class {
  async init(_event, el) {
    const svg = await this.api.fetchSVG(
      "/images/this-side-up.svg",
    );
    el.appendChild(svg);
  }
};
