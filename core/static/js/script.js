document.addEventListener("DOMContentLoaded", () => {
	document.body.classList.add("fade-in");

	const navToggle = document.querySelector("[data-nav-toggle]");
	const nav = document.querySelector("[data-nav]");

	if (navToggle && nav) {
		navToggle.addEventListener("click", () => {
			const isOpen = nav.classList.toggle("is-open");
			navToggle.setAttribute("aria-expanded", String(isOpen));
		});
	}

	const revealItems = document.querySelectorAll(".reveal");
	const revealObserver = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("is-visible");
				revealObserver.unobserve(entry.target);
			}
		});
	}, { threshold: 0.18 });

	revealItems.forEach((item) => revealObserver.observe(item));

	const terminal = document.querySelector(".terminal-text");
	if (terminal) {
		typeText(terminal, [
			"SYSTEM ONLINE...",
			"NEURAL LINK ESTABLISHED...",
			"ACCESS GRANTED..."
		].join("\n"));
	}

	document.querySelectorAll(".counter").forEach((counter) => {
		animateCounter(counter);
	});

	const holoTabs = document.querySelectorAll("[data-holo-tab]");
	const holoPanels = document.querySelectorAll("[data-holo-panel]");

	if (holoTabs.length && holoPanels.length) {
		holoTabs.forEach((tab) => {
			tab.addEventListener("click", () => {
				const target = tab.getAttribute("data-holo-tab");

				holoTabs.forEach((item) => {
					const isActive = item === tab;
					item.classList.toggle("btn-secondary", !isActive);
					item.setAttribute("aria-pressed", String(isActive));
				});

				holoPanels.forEach((panel) => {
					panel.classList.toggle("is-active", panel.getAttribute("data-holo-panel") === target);
				});
			});
		});
	}

	initVehicleRotation();
	initStageParallax();

	const footer = document.querySelector(".site-footer");
	if (footer) {
		const year = new Date().getFullYear();
		footer.insertAdjacentHTML("beforeend", `<span class="footer-year"> ${year}</span>`);
	}
});

function typeText(el, text, speed = 30) {
	let i = 0;

	function typing() {
		if (i < text.length) {
			el.textContent += text[i];
			i += 1;
			setTimeout(typing, speed);
		}
	}

	typing();
}

function initVehicleRotation() {
	const shell = document.querySelector("[data-vehicle]");
	const body = shell ? shell.querySelector(".vehicle-body") : null;
	if (!shell || !body) {
		return;
	}

	let rotationY = -28;
	let rotationX = 14;
	let dragging = false;
	let startX = 0;
	let startY = 0;
	let baseY = rotationY;
	let baseX = rotationX;
	body.dataset.baseY = String(rotationY);
	body.dataset.baseX = String(rotationX);

	const render = () => {
		body.dataset.baseY = String(rotationY);
		body.dataset.baseX = String(rotationX);
		body.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
	};

	const endDrag = () => {
		dragging = false;
		shell.classList.remove("is-dragging");
		body.dataset.dragging = "";
		document.removeEventListener("pointermove", onMove);
		document.removeEventListener("pointerup", endDrag);
	};

	const onMove = (event) => {
		if (!dragging) {
			return;
		}

		const dx = event.clientX - startX;
		const dy = event.clientY - startY;
		rotationY = baseY + dx * 0.25;
		rotationX = baseX - dy * 0.18;
		rotationX = Math.max(-12, Math.min(28, rotationX));
		render();
	};

	shell.addEventListener("pointerdown", (event) => {
		dragging = true;
		shell.classList.add("is-dragging");
		body.dataset.dragging = "1";
		startX = event.clientX;
		startY = event.clientY;
		baseY = rotationY;
		baseX = rotationX;
		shell.setPointerCapture(event.pointerId);
		document.addEventListener("pointermove", onMove);
		document.addEventListener("pointerup", endDrag);
	});

	shell.addEventListener("pointerleave", () => {
		if (dragging) {
			endDrag();
		}
	});

	shell.addEventListener("dblclick", () => {
		rotationY = -28;
		rotationX = 14;
		render();
	});

	render();
}

function animateCounter(counter) {
	const raw = counter.textContent.trim();
	const target = Number.parseInt(raw, 10);

	if (Number.isNaN(target)) {
		return;
	}

	let current = 0;
	const step = Math.max(1, Math.ceil(target / 80));

	const tick = () => {
		current = Math.min(target, current + step);
		counter.textContent = String(current);

		if (current < target) {
			window.setTimeout(tick, 18);
		}
	};

	tick();
}

function initStageParallax() {
	const stage = document.querySelector("[data-holo-stage]");
	if (!stage) {
		return;
	}

	const vehicle = stage.querySelector("[data-vehicle]");
	const vehicleBody = vehicle ? vehicle.querySelector(".vehicle-body") : null;
	const mapPanel = stage.querySelector('[data-holo-panel="map"] .city-map');
	const shell = vehicle;

	let rafId = null;
	let targetX = 0;
	let targetY = 0;
	let currentX = 0;
	let currentY = 0;

	const tick = () => {
		currentX += (targetX - currentX) * 0.08;
		currentY += (targetY - currentY) * 0.08;

		const rotY = currentX * 8;
		const rotX = 14 - currentY * 5;

		if (shell) {
			shell.style.setProperty("--spot-x", `${50 + currentX * 22}%`);
			shell.style.setProperty("--spot-y", `${50 - currentY * 18}%`);
		}

		if (vehicleBody) {
			const baseY = parseFloat(vehicleBody.dataset.baseY || "-28");
			const baseX = parseFloat(vehicleBody.dataset.baseX || "14");
			if (!vehicleBody.dataset.dragging) {
				vehicleBody.style.transform = `rotateX(${rotX}deg) rotateY(${baseY + rotY}deg) translateZ(0)`;
			} else {
				vehicleBody.style.setProperty("--hover-tilt", `${rotY}`);
			}
		}

		if (mapPanel) {
			mapPanel.style.setProperty("--map-x", `${50 + currentX * 10}%`);
			mapPanel.style.setProperty("--map-y", `${50 + currentY * 10}%`);
			mapPanel.style.transform = `translate3d(${currentX * 8}px, ${currentY * 8}px, 0) scale(1.01)`;
		}

		rafId = window.requestAnimationFrame(tick);
	};

	stage.addEventListener("pointermove", (event) => {
		const rect = stage.getBoundingClientRect();
		const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
		const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
		targetX = Math.max(-1, Math.min(1, x));
		targetY = Math.max(-1, Math.min(1, y));
	}, { passive: true });

	stage.addEventListener("pointerleave", () => {
		targetX = 0;
		targetY = 0;
	});

	if (!rafId) {
		tick();
	}
}


