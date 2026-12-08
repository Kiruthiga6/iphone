import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

console.log("iVERSE 3D Website Loaded!");

// IPHONE MODEL DATA

const phoneData = {
    11: {
        name: "iPhone 11",
        tagline: "Beautiful. Powerful. Simple.",
        description: "Experience an advanced dual-camera system, powerful performance and beautiful design.",
        display: "6.1-inch",
        camera: "12MP Dual",
        chip: "A13 Bionic"
    },
    12: {
        name: "iPhone 12",
        tagline: "A new era of design.",
        description: "Discover a refined flat-edge design, Super Retina XDR display and advanced camera technology.",
        display: "6.1-inch",
        camera: "12MP Dual",
        chip: "A14 Bionic"
    },
    13: {
        name: "iPhone 13",
        tagline: "Your world in detail.",
        description: "Enjoy a bright display, advanced dual-camera system and powerful everyday performance.",
        display: "6.1-inch",
        camera: "12MP Dual",
        chip: "A15 Bionic"
    },
    14: {
        name: "iPhone 14",
        tagline: "Big ideas. Bigger possibilities.",
        description: "Capture beautiful photos and videos with advanced camera features and reliable performance.",
        display: "6.1-inch",
        camera: "12MP Dual",
        chip: "A15 Bionic"
    },
    15: {
        name: "iPhone 15",
        tagline: "New possibilities.",
        description: "Explore Dynamic Island, a 48MP Main camera and a modern USB-C experience.",
        display: "6.1-inch",
        camera: "48MP Dual",
        chip: "A16 Bionic"
    },
    16: {
        name: "iPhone 16",
        tagline: "Built for intelligence.",
        description: "Experience powerful performance, advanced camera controls and Apple Intelligence features where supported.",
        display: "6.1-inch",
        camera: "48MP Dual",
        chip: "A18"
    },
    17: {
        name: "iPhone 17",
        tagline: "A new generation of innovation.",
        description: "Discover the latest generation of iPhone design, display technology and advanced capabilities.",
        display: "6.3-inch",
        camera: "48MP Dual",
        chip: "A19"
    }
};

// COLOURS

const colours = {
    silver: 0xc7cdd5,
    blue: 0x547eae,
    gold: 0xc8a77c,
    purple: 0x9c91b6
};

let selectedColour = "silver";

// CREATE PHONE WALLPAPER

function createWallpaper() {

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 1100;

    const ctx = canvas.getContext("2d");

    // Background gradient

    const background = ctx.createLinearGradient(
        0, 0, 512, 1100
    );

    background.addColorStop(0, "#071a48");
    background.addColorStop(0.35, "#3155a5");
    background.addColorStop(0.65, "#713da7");
    background.addColorStop(1, "#111b4a");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 512, 1100);

    // Liquid wave 1

    ctx.save();

    ctx.globalAlpha = 0.8;

    const wave1 = ctx.createRadialGradient(
        100, 350, 10,
        180, 400, 350
    );

    wave1.addColorStop(0, "#8ddcff");
    wave1.addColorStop(0.4, "#477eea");
    wave1.addColorStop(1, "transparent");

    ctx.fillStyle = wave1;

    ctx.beginPath();
    ctx.ellipse(130, 400, 210, 350, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Liquid wave 2

    const wave2 = ctx.createRadialGradient(
        420, 650, 20,
        350, 650, 350
    );

    wave2.addColorStop(0, "#e5a7ff");
    wave2.addColorStop(0.4, "#a35de0");
    wave2.addColorStop(1, "transparent");

    ctx.fillStyle = wave2;

    ctx.beginPath();
    ctx.ellipse(390, 650, 230, 330, 0.6, 0, Math.PI * 2);
    ctx.fill();

    // Smooth liquid curve

    ctx.globalAlpha = 0.45;

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 18;

    ctx.beginPath();
    ctx.moveTo(-50, 600);
    ctx.bezierCurveTo(150, 350, 350, 850, 570, 480);
    ctx.stroke();

    ctx.restore();

    // Status bar

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px Arial";
    ctx.fillText("9:41", 38, 62);

    // Small status symbols

    ctx.font = "23px Arial";
    ctx.fillText("●", 390, 62);
    ctx.fillText("WiFi", 420, 62);

    // Date

    ctx.textAlign = "center";

    ctx.font = "bold 25px Arial";
    ctx.fillText("MONDAY, DECEMBER 7", 256, 260);

    // Large clock

    ctx.font = "bold 105px Arial";
    ctx.fillText("9:41", 256, 375);

    // Greeting

    ctx.font = "24px Arial";
    ctx.fillText("Beyond Innovation", 256, 425);

    // App icons

    const apps = [
        { x: 95, color: "#4cd964", symbol: "☎" },
        { x: 200, color: "#42a5f5", symbol: "✉" },
        { x: 310, color: "#ff9f0a", symbol: "♫" },
        { x: 415, color: "#e65b9b", symbol: "◎" }
    ];

    apps.forEach(app => {

        ctx.fillStyle = app.color;

        ctx.beginPath();
        ctx.roundRect(app.x - 32, 930, 64, 64, 17);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 35px Arial";
        ctx.textAlign = "center";
        ctx.fillText(app.symbol, app.x, 975);

    });

    // Bottom dock

    ctx.fillStyle = "rgba(255,255,255,0.25)";

    ctx.beginPath();
    ctx.roundRect(35, 910, 442, 105, 28);
    ctx.fill();

    // Re-draw icons above dock

    apps.forEach(app => {

        ctx.fillStyle = app.color;

        ctx.beginPath();
        ctx.roundRect(app.x - 32, 930, 64, 64, 17);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 35px Arial";
        ctx.fillText(app.symbol, app.x, 975);

    });

    // Create Three.js texture

    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
}


// CREATE 3D PHONE

function createPhone(containerId) {

    const container = document.getElementById(containerId);

    if (!container) return null;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        35,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    container.appendChild(renderer.domElement);

    // LIGHTING

    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 3);
    mainLight.position.set(5, 6, 8);
    scene.add(mainLight);

    const blueLight = new THREE.PointLight(0x448aff, 35, 15);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const sideLight = new THREE.PointLight(0xffffff, 20, 15);
    sideLight.position.set(3, -4, -3);
    scene.add(sideLight);

    // PHONE GROUP

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // BODY

    const bodyGeometry = new RoundedBoxGeometry(
        2.15, 4.25, 0.22, 8, 0.25
    );

    const bodyMaterial = new THREE.MeshPhysicalMaterial({
        color: colours[selectedColour],
        metalness: 0.85,
        roughness: 0.22,
        clearcoat: 1
    });

    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    phoneGroup.add(body);

    // FRONT SCREEN

    const screenGeometry = new RoundedBoxGeometry(
        1.98, 4.08, 0.025, 8, 0.20
    );

    const screenMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x111c2e,
        roughness: 0.2,
        metalness: 0.15,
        clearcoat: 1
    });

    const screen = new THREE.Mesh(
        screenGeometry,
        screenMaterial
    );

    screen.position.z = 0.125;
    phoneGroup.add(screen);

    // NEW WALLPAPER DISPLAY

    const displayGeometry = new THREE.PlaneGeometry(
        1.78,
        3.82
    );

    const wallpaperTexture = createWallpaper();

    const displayMaterial = new THREE.MeshBasicMaterial({
        map: wallpaperTexture,
        side: THREE.DoubleSide
    });

    const display = new THREE.Mesh(
        displayGeometry,
        displayMaterial
    );

    display.position.z = 0.146;
    phoneGroup.add(display);

    // DYNAMIC ISLAND

    const notchGeometry = new RoundedBoxGeometry(
        0.65, 0.15, 0.035, 5, 0.07
    );

    const notchMaterial = new THREE.MeshBasicMaterial({
        color: 0x020407
    });

    const notch = new THREE.Mesh(
        notchGeometry,
        notchMaterial
    );

    notch.position.set(0, 1.86, 0.17);
    phoneGroup.add(notch);

    // BACK CAMERA PANEL

    const cameraPanelGeometry = new RoundedBoxGeometry(
        0.9, 1.05, 0.055, 5, 0.15
    );

    const cameraPanelMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xaeb8c7,
        metalness: 0.8,
        roughness: 0.3
    });

    const cameraPanel = new THREE.Mesh(
        cameraPanelGeometry,
        cameraPanelMaterial
    );

    cameraPanel.position.set(-0.48, 1.35, -0.14);
    phoneGroup.add(cameraPanel);

    // CAMERA LENSES

    const lensMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x070d19,
        metalness: 0.8,
        roughness: 0.12,
        clearcoat: 1
    });

    const lensGlassMaterial = new THREE.MeshBasicMaterial({
        color: 0x387cb9
    });

    function addLens(x, y) {

        const lensGeometry = new THREE.CylinderGeometry(
            0.19, 0.19, 0.07, 48
        );

        const lens = new THREE.Mesh(
            lensGeometry,
            lensMaterial
        );

        lens.rotation.x = Math.PI / 2;
        lens.position.set(x, y, -0.19);
        phoneGroup.add(lens);

        const glassGeometry = new THREE.CircleGeometry(
            0.13, 48
        );

        const glass = new THREE.Mesh(
            glassGeometry,
            lensGlassMaterial
        );

        glass.position.set(x, y, -0.23);
        phoneGroup.add(glass);
    }

    addLens(-0.68, 1.65);
    addLens(-0.28, 1.25);

    // FLASH

    const flashGeometry = new THREE.CircleGeometry(0.07, 32);

    const flashMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    const flash = new THREE.Mesh(
        flashGeometry,
        flashMaterial
    );

    flash.position.set(-0.25, 1.67, -0.20);
    phoneGroup.add(flash);

    // LOGO

    // PREMIUM APPLE STYLE BACK LOGO

const logoShape = new THREE.Shape();

logoShape.moveTo(0.02, -0.18);

logoShape.bezierCurveTo(
    -0.10, -0.18,
    -0.20, -0.02,
    -0.20, 0.10
);

logoShape.bezierCurveTo(
    -0.20, 0.23,
    -0.10, 0.28,
    -0.02, 0.25
);

logoShape.bezierCurveTo(
    0.02, 0.23,
    0.08, 0.23,
    0.12, 0.25
);

logoShape.bezierCurveTo(
    0.22, 0.29,
    0.28, 0.20,
    0.30, 0.12
);

logoShape.bezierCurveTo(
    0.22, 0.08,
    0.20, -0.02,
    0.27, -0.10
);

logoShape.bezierCurveTo(
    0.18, -0.20,
    0.08, -0.18,
    0.02, -0.18
);

const logoGeometry = new THREE.ShapeGeometry(logoShape);

const logoMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf5f7fa,
    metalness: 0.75,
    roughness: 0.18,
    clearcoat: 1,
    side: THREE.DoubleSide
});

const appleLogo = new THREE.Mesh(
    logoGeometry,
    logoMaterial
);

appleLogo.position.set(0, 0, -0.145);
appleLogo.rotation.y = Math.PI;

phoneGroup.add(appleLogo);


// APPLE LOGO LEAF

const leafShape = new THREE.Shape();

leafShape.moveTo(0.02, 0.28);

leafShape.bezierCurveTo(
    0.04, 0.40,
    0.16, 0.43,
    0.22, 0.39
);

leafShape.bezierCurveTo(
    0.20, 0.31,
    0.10, 0.27,
    0.02, 0.28
);

const leafGeometry = new THREE.ShapeGeometry(leafShape);

const leaf = new THREE.Mesh(
    leafGeometry,
    logoMaterial
);

leaf.position.set(0, 0, -0.145);
leaf.rotation.y = Math.PI;

phoneGroup.add(leaf);
    // SIDE BUTTONS

    const buttonMaterial = new THREE.MeshStandardMaterial({
        color: 0x8997a9,
        metalness: 0.9,
        roughness: 0.2
    });

    function createButton(x, y, z, width, height) {

        const geometry = new THREE.BoxGeometry(
            width, height, 0.09
        );

        const mesh = new THREE.Mesh(
            geometry,
            buttonMaterial
        );

        mesh.position.set(x, y, z);
        phoneGroup.add(mesh);
    }

    createButton(1.09, 0.9, 0, 0.06, 0.55);
    createButton(-1.09, 1.1, 0, 0.06, 0.32);
    createButton(-1.09, 0.5, 0, 0.06, 0.32);
    createButton(-1.09, -0.1, 0, 0.06, 0.32);

    // PHONE POSITION

    phoneGroup.rotation.y = -0.3;
    phoneGroup.rotation.x = 0.08;
    phoneGroup.scale.set(1.1, 1.1, 1.1);

    // MOUSE / TOUCH ROTATION

    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    let targetRotationY = -0.3;
    let targetRotationX = 0.08;

    renderer.domElement.addEventListener("pointerdown", event => {

        isDragging = true;
        previousX = event.clientX;
        previousY = event.clientY;

        renderer.domElement.setPointerCapture(event.pointerId);
    });

    renderer.domElement.addEventListener("pointermove", event => {

        if (!isDragging) return;

        const deltaX = event.clientX - previousX;
        const deltaY = event.clientY - previousY;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.005;

        previousX = event.clientX;
        previousY = event.clientY;
    });

    renderer.domElement.addEventListener("pointerup", () => {
        isDragging = false;
    });

    renderer.domElement.addEventListener("pointercancel", () => {
        isDragging = false;
    });

    // RESIZE

    function resizeRenderer() {

        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    }

    const resizeObserver = new ResizeObserver(resizeRenderer);
    resizeObserver.observe(container);

    // ANIMATION

    const clock = new THREE.Clock();

    function animate() {

        requestAnimationFrame(animate);

        const time = clock.getElapsedTime();

        if (!isDragging) {
            targetRotationY += 0.002;
        }

        phoneGroup.rotation.y +=
            (targetRotationY - phoneGroup.rotation.y) * 0.06;

        phoneGroup.rotation.x +=
            (targetRotationX - phoneGroup.rotation.x) * 0.06;

        phoneGroup.position.y = Math.sin(time * 1.2) * 0.07;

        renderer.render(scene, camera);
    }

    animate();

    // CHANGE PHONE COLOUR

    function changeColour(colourName) {

        if (!colours[colourName]) return;

        bodyMaterial.color.setHex(colours[colourName]);
        cameraPanelMaterial.color.setHex(colours[colourName]);
    }

    // CHANGE MODEL DETAILS

    function changeModel(model) {

        const data = phoneData[model];

        if (!data) return;

        const name = document.getElementById("model-name");
        const tagline = document.getElementById("model-tagline");
        const description = document.getElementById("model-description");
        const displayInfo = document.getElementById("model-display");
        const cameraInfo = document.getElementById("model-camera");
        const chipInfo = document.getElementById("model-chip");

        if (name) name.textContent = data.name;
        if (tagline) tagline.textContent = data.tagline;
        if (description) description.textContent = data.description;
        if (displayInfo) displayInfo.textContent = data.display;
        if (cameraInfo) cameraInfo.textContent = data.camera;
        if (chipInfo) chipInfo.textContent = data.chip;

        document.querySelectorAll(".model-option").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.model === model
            );
        });
    }

    return {
        changeColour,
        changeModel
    };
}

// CREATE HERO PHONE

const heroPhone = createPhone("hero-3d");

// CREATE SHOWROOM PHONE

const showroomPhone = createPhone("showroom-3d");

// MODEL SELECTION

document.querySelectorAll(".model-option").forEach(button => {

    button.addEventListener("click", () => {

        const model = button.dataset.model;

        if (showroomPhone) {
            showroomPhone.changeModel(model);
        }
    });
});

// COLOUR SELECTION

document.querySelectorAll(".colour-dot").forEach(button => {

    button.addEventListener("click", () => {

        const colour = button.dataset.colour;

        document.querySelectorAll(".colour-dot").forEach(dot => {
            dot.classList.remove("active");
        });

        button.classList.add("active");

        if (showroomPhone) {
            showroomPhone.changeColour(colour);
        }

        if (heroPhone) {
            heroPhone.changeColour(colour);
        }
    });
});

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });
    });
}

// FAQ INTERACTION

document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;
        const icon = button.querySelector("span");

        const isOpen = answer.style.maxHeight;

        document.querySelectorAll(".faq-answer").forEach(item => {
            item.style.maxHeight = null;
        });

        document.querySelectorAll(".faq-question span").forEach(item => {
            item.textContent = "+";
        });

        if (!isOpen) {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

            if (icon) icon.textContent = "−";
        }
    });
});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section-heading, .design-card, .performance-card, .accessory-card, .spec-row, .faq-item"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

console.log("iVERSE Interactive Experience Ready!");
