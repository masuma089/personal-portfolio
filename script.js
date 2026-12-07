// ================= mobile menu =================
function toggleMenu() {
    var menu = document.getElementById("menu");
    menu.classList.toggle("show");
}

function closeMenu() {
    var menu = document.getElementById("menu");
    menu.classList.remove("show");
}


// ================= typing effect =================
var words = ["UI/UX Designer", "UX Researcher", "Product Designer"];
var wordIndex = 0;
var letterIndex = 0;
var deleting = false;
var typingText = document.getElementById("typing");

function typeEffect() {
    var word = words[wordIndex];

    if (deleting == false) {
        // ekta ekta kore letter add hobe
        letterIndex++;
        typingText.innerHTML = word.substring(0, letterIndex);

        if (letterIndex == word.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        // ekta ekta kore letter delete hobe
        letterIndex--;
        typingText.innerHTML = word.substring(0, letterIndex);

        if (letterIndex == 0) {
            deleting = false;
            wordIndex++;
            if (wordIndex == words.length) {
                wordIndex = 0;
            }
        }
    }

    if (deleting == true) {
        setTimeout(typeEffect, 60);
    } else {
        setTimeout(typeEffect, 120);
    }
}
typeEffect();


// ================= three.js 3d object =================
var box3d = document.getElementById("box3d");

// scene, camera, renderer
var scene = new THREE.Scene();
var camera = new THREE.PerspectiveCamera(75, box3d.clientWidth / box3d.clientHeight, 0.1, 1000);
var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(box3d.clientWidth, box3d.clientHeight);
box3d.appendChild(renderer.domElement);

// main shape (torus knot)
var geometry = new THREE.TorusKnotGeometry(1.2, 0.4, 120, 16);
var material = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.3, roughness: 0.4 });
var knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// wireframe shape outside
var geometry2 = new THREE.IcosahedronGeometry(2.4, 1);
var material2 = new THREE.MeshBasicMaterial({ color: 0xcccccc, wireframe: true });
var shell = new THREE.Mesh(geometry2, material2);
scene.add(shell);

// small stars (particles)
var starGeometry = new THREE.BufferGeometry();
var starCount = 300;
var positions = [];
for (var i = 0; i < starCount; i++) {
    positions.push((Math.random() - 0.5) * 12);
    positions.push((Math.random() - 0.5) * 12);
    positions.push((Math.random() - 0.5) * 12);
}
starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
var starMaterial = new THREE.PointsMaterial({ color: 0x999999, size: 0.03 });
var stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// lights
var light1 = new THREE.PointLight(0xffffff, 1);
light1.position.set(5, 5, 5);
scene.add(light1);

var light2 = new THREE.PointLight(0xe8572a, 1);
light2.position.set(-5, -5, 2);
scene.add(light2);

var ambient = new THREE.AmbientLight(0x888888);
scene.add(ambient);

camera.position.z = 4.2;

// mouse move korle shape ghurbe
var mouseX = 0;
var mouseY = 0;

box3d.addEventListener("mousemove", function (e) {
    mouseX = (e.offsetX / box3d.clientWidth) - 0.5;
    mouseY = (e.offsetY / box3d.clientHeight) - 0.5;
});

box3d.addEventListener("mouseleave", function () {
    mouseX = 0;
    mouseY = 0;
});

// mobile e touch korle
box3d.addEventListener("touchmove", function (e) {
    var rect = box3d.getBoundingClientRect();
    mouseX = ((e.touches[0].clientX - rect.left) / box3d.clientWidth) - 0.5;
    mouseY = ((e.touches[0].clientY - rect.top) / box3d.clientHeight) - 0.5;
});

// click korle color change hobe
var colors = [0x222222, 0xe8572a, 0x3d5a80, 0x6a994e, 0xbc8a5f];
var colorIndex = 0;

box3d.addEventListener("click", function () {
    colorIndex++;
    if (colorIndex == colors.length) {
        colorIndex = 0;
    }
    knot.material.color.setHex(colors[colorIndex]);
});

// animation
function animate() {
    requestAnimationFrame(animate);

    knot.rotation.x = knot.rotation.x + 0.01 + mouseY * 0.05;
    knot.rotation.y = knot.rotation.y + 0.01 + mouseX * 0.05;

    shell.rotation.x = shell.rotation.x - 0.003;
    shell.rotation.y = shell.rotation.y - 0.005;

    stars.rotation.y = stars.rotation.y + 0.001;

    renderer.render(scene, camera);
}
animate();

// screen size change hole canvas o change hobe
window.addEventListener("resize", function () {
    camera.aspect = box3d.clientWidth / box3d.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(box3d.clientWidth, box3d.clientHeight);
});


// ================= project filter =================
function filterProject(type, btn) {
    var cards = document.getElementsByClassName("card");

    for (var i = 0; i < cards.length; i++) {
        if (type == "all" || cards[i].classList.contains(type)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }

    // active button change
    var buttons = document.getElementsByClassName("filter-btn");
    for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active");
    }
    btn.classList.add("active");
}


// ================= scroll er kaj =================
var skillDone = false;
var counterDone = false;

window.addEventListener("scroll", function () {

    // back to top button
    var topBtn = document.getElementById("topBtn");
    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

    // skill bar animation
    var skillSection = document.getElementById("skills");
    if (skillDone == false && window.scrollY + window.innerHeight > skillSection.offsetTop + 150) {
        var fills = document.getElementsByClassName("fill");
        for (var i = 0; i < fills.length; i++) {
            fills[i].style.width = fills[i].getAttribute("data-width");
        }
        skillDone = true;
    }

    // counter animation
    var counterSection = document.querySelector(".counters");
    if (counterDone == false && window.scrollY + window.innerHeight > counterSection.offsetTop + 100) {
        var counts = document.getElementsByClassName("count");
        for (var k = 0; k < counts.length; k++) {
            startCount(counts[k]);
        }
        counterDone = true;
    }
});

function startCount(item) {
    var target = parseInt(item.getAttribute("data-number"));
    var number = 0;
    var timer = setInterval(function () {
        number++;
        item.innerHTML = number;
        if (number >= target) {
            clearInterval(timer);
        }
    }, 100);
}


// ================= contact form =================
function sendMessage() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || subject == "" || message == "") {
        alert("Please fill all the fields!");
    } else {
        alert("Thank you " + name + "! Your message has been sent.");
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("subject").value = "";
        document.getElementById("message").value = "";
    }
}
