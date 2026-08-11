const { loadPage, clickNo, CLICKS_TO_MAX_WIDTH } = require("./helpers");

describe("valentine page", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("yes button", () => {
    it("replaces the page with the love message and gif", () => {
      const { yesBtn } = loadPage();

      yesBtn.click();

      expect(document.body.textContent).toContain("I LOVE YOU BABY!!!");
      expect(document.querySelector("img").getAttribute("src")).toBe("snoopy-yes.gif");
      expect(document.getElementById("noBtn")).toBeNull();
    });
  });

  describe("no button text and image", () => {
    it("shows the first plea and keeps the starting image on the first click", () => {
      const { noBtn, img } = loadPage();

      clickNo(noBtn);

      expect(noBtn.textContent).toBe("are you sure?");
      expect(img.getAttribute("src")).toBe("snoopy-start.png");
    });

    it("advances through the pleas and images on later clicks", () => {
      const { noBtn, img } = loadPage();

      clickNo(noBtn, 2);
      expect(noBtn.textContent).toBe("you really sure?");
      expect(img.getAttribute("src")).toBe("snoopy-sure.png");

      clickNo(noBtn, 5);
      expect(noBtn.textContent).toBe("PLEASE POOKIE");
      expect(img.getAttribute("src")).toBe("snoopy-sad.png");
    });

    it("stops reacting once every plea has been used", () => {
      const { noBtn, img } = loadPage();
      jest.spyOn(Math, "random").mockReturnValue(0);

      clickNo(noBtn, 16);
      const text = noBtn.textContent;
      const src = img.getAttribute("src");

      clickNo(noBtn, 5);

      expect(noBtn.textContent).toBe(text);
      expect(img.getAttribute("src")).toBe(src);
      expect(img.getAttribute("src")).toBe("snoopy-cry.png");
    });
  });

  describe("yes button growth", () => {
    it("grows the button and shifts the top block on each click", () => {
      const { yesBtn, topBlock } = loadPage();

      clickNo(yesBtn.ownerDocument.getElementById("noBtn"));

      expect(yesBtn.style.width).toBe("186px");
      expect(yesBtn.style.height).toBe("70px");
      expect(yesBtn.style.fontSize).toBe("21.2px");
      expect(topBlock.style.transform).toBe("translateY(-4.68px)");
    });

    it("caps the font size at 34px", () => {
      const { yesBtn, noBtn } = loadPage();

      clickNo(noBtn, CLICKS_TO_MAX_WIDTH);

      expect(yesBtn.style.fontSize).toBe("34px");
      expect(parseFloat(yesBtn.style.width)).toBeGreaterThanOrEqual(520);
    });

    it("stops growing once the max width is reached", () => {
      const { yesBtn, noBtn } = loadPage();
      jest.spyOn(Math, "random").mockReturnValue(0);

      clickNo(noBtn, CLICKS_TO_MAX_WIDTH);
      const width = yesBtn.style.width;

      clickNo(noBtn, 2);

      expect(yesBtn.style.width).toBe(width);
    });
  });

  describe("no button escaping", () => {
    function growToMaxWidth(noBtn) {
      clickNo(noBtn, CLICKS_TO_MAX_WIDTH);
    }

    it("switches to a fixed position with the fallback label", () => {
      const { noBtn } = loadPage();
      jest.spyOn(Math, "random").mockReturnValue(0);

      growToMaxWidth(noBtn);
      clickNo(noBtn);

      expect(noBtn.textContent).toBe("no :((");
      expect(noBtn.style.position).toBe("fixed");
      expect(noBtn.style.left).toBe("30px");
      expect(noBtn.style.top).toBe("30px");
    });

    it("retries until it finds a spot that does not overlap the yes button", () => {
      const { noBtn } = loadPage();
      const random = jest
        .spyOn(Math, "random")
        // first candidate lands on top of the grown yes button
        .mockReturnValueOnce(0.32)
        .mockReturnValueOnce(0.29)
        // second candidate is clear of it
        .mockReturnValue(0);

      growToMaxWidth(noBtn);
      clickNo(noBtn);

      expect(random).toHaveBeenCalledTimes(4);
      expect(noBtn.style.left).toBe("30px");
      expect(noBtn.style.top).toBe("30px");
    });

    it("gives up after 200 attempts when every candidate overlaps", () => {
      const { noBtn } = loadPage({ yesWidth: 1200, yesHeight: 1200 });
      const random = jest.spyOn(Math, "random").mockReturnValue(0.5);

      clickNo(noBtn);

      expect(random).toHaveBeenCalledTimes(400);
      expect(noBtn.style.position).toBe("fixed");
    });
  });
});
