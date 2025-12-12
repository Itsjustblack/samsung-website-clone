class CustomSlider {
	constructor(containerId, specialIndex = 2) {
		this.container = document.querySelector(`${containerId}`);
		this.slider = this.container.querySelector(".slider");
		this.tabs = this.container.querySelectorAll(".tab-item");

		this.specialIndex = specialIndex;

		this.screenWidth =
			window.innerWidth ||
			document.documentElement.clientWidth ||
			document.body.clientWidth;

		window.addEventListener("resize", () => {
			this.slider.style.setProperty("--translate-distance", "0px");
			let newScreenWidth =
				window.innerWidth ||
				document.documentElement.clientWidth ||
				document.body.clientWidth;

			this.screenWidth = newScreenWidth;
		});

		this.tabs.forEach((tab, index) =>
			tab.addEventListener("click", () => this.handleTabClick(index))
		);
	}

	handleTabClick(index) {
		let distance = -Math.min(1320, this.screenWidth) * index;
		this.slider.style.setProperty("--translate-distance", `${distance}px`);
		if (index == this.specialIndex) {
			this.container.style.setProperty("--section-colour", "#fff");
			this.container.style.setProperty("--section-button-colour", "#000");
		} else {
			this.container.style.setProperty("--section-colour", "#000");
			this.container.style.setProperty("--section-button-colour", "#fff");
		}
	}
}

const slider1 = new CustomSlider("#mobile-computing");
const slider2 = new CustomSlider("#tv-audio");
const slider3 = new CustomSlider("#home-appliances");
const slider4 = new CustomSlider("#sustainability", 0);

// Image Custom DropDown
const items = document.querySelectorAll("#explore .custom-dropdown-item");
const imageContainer = document.querySelector("#explore .image-frame img");

items.forEach((item, index) => {
	item.addEventListener("mouseenter", () => {
		items.forEach((otherItem) => {
			otherItem.classList.remove("active");
		});
		item.classList.add("active");
		imageContainer.src = `/assets/explore/image${index + 1}.webp`;
	});
});

// NavBar
const menuContainers = document.querySelectorAll(".submenu-container ");
const navItems = document.querySelectorAll(".navbar-nav .nav-item");
const navWrap = document.querySelector(".nav-wrap");

// Scroll Offset
window.addEventListener("scroll", function () {
	var scrollOffset = 50 - window.scrollY;
	menuContainers.forEach((container) => {
		container.style.setProperty("--scrollOffset", `${scrollOffset}px`);
	});
});

navItems.forEach((nav) => {
	const subMenu = nav.querySelector(".submenu-container");
	if (subMenu) {
		nav.addEventListener("mouseover", () => {
			subMenu.classList.add("show");
			// navWrap.classList.add("show");
		});
		nav.addEventListener("mouseout", () => {
			subMenu.classList.remove("show");
			// navWrap.classList.remove("show");
		});
	}
});
