/* ================= VARIABLES ================= */
const lantern = document.getElementById('main-lantern');
const img = document.querySelector('.lantern-img');
const glow = document.querySelector('.glow-effect');
const fill = document.querySelector('.fill');
const music = document.getElementById('bg-music');

// Pages
const p1 = document.getElementById('page-1');
const p2 = document.getElementById('page-2');
const card = document.querySelector('.glass-card');

// Elements to hide on flight
const instruct = document.querySelector('.instruction');
const yearText = document.querySelector('.year-text');

let holding = false;
let val = 0;

/* ================= EVENT LISTENERS ================= */
// Supports both Mouse and Touch
['mousedown', 'touchstart'].forEach(e => lantern.addEventListener(e, start));
['mouseup', 'mouseleave', 'touchend'].forEach(e => lantern.addEventListener(e, stop));

function start(e) {
    if(e.cancelable) e.preventDefault(); // Stop scrolling while holding
    holding = true;
    
    // Try to play music on first touch
    if(music.paused) music.play().catch(()=>{});
    
    loop();
}

function stop() {
    holding = false;
    drain();
}

/* ================= ANIMATION LOOPS ================= */
function loop() {
    if(!holding || val >= 100) return;
    
    val += 2; // Speed of light up
    update();
    
    if(val >= 100) fly();
    else requestAnimationFrame(loop);
}

function drain() {
    if(holding || val <= 0) return;
    
    val -= 3; // Drains faster than it fills
    update();
    requestAnimationFrame(drain);
}

// Visual Updates (Bar width, Glow opacity, Brightness)
function update() {
    fill.style.width = val + '%';
    let op = val / 100;
    glow.style.opacity = op;
    img.style.filter = `brightness(${0.7 + op})`;
}

/* ================= FLIGHT SEQUENCE ================= */
function fly() {
    holding = false;
    
    // 1. Trigger CSS Fly Animation
    lantern.classList.add('fly-up');
    
    // 2. Hide Page 1 Text immediately
    instruct.style.opacity = 0;
    yearText.style.opacity = 0;

    // 3. Switch Pages after 2 seconds
    setTimeout(() => {
        p1.classList.remove('visible');
        p1.classList.add('hidden');
        
        p2.classList.remove('hidden');
        p2.classList.add('visible');
        
        // 4. Spawn Background Lanterns
        spawnSky();
        
        // 5. Show the Glass Card (Fade in)
        setTimeout(() => card.classList.add('card-show'), 500);
    }, 2000);
}

/* ================= SKY LANTERN GENERATOR ================= */
function spawnSky() {
    const sky = document.getElementById('sky-container');
    
    // Create 30 background lanterns
    for(let i=0; i<30; i++) {
        const l = document.createElement('img');
        l.src = 'assets/lantern.png'; // MUST match your file name exactly
        l.className = 'sky-l';
        
        // Randomize Size, Position, Speed
        const size = Math.random() * 50 + 20; // 20px to 70px
        l.style.width = size + 'px';
        l.style.left = Math.random() * 100 + '%';
        
        const dur = Math.random() * 10 + 10; // 10s to 20s duration
        
        // Float Up Animation
        l.animate([
            { transform: 'translateY(110vh)', opacity: 0 },
            { transform: 'translateY(-10vh)', opacity: 0.8, offset: 0.2 },
            { transform: 'translateY(-120vh)', opacity: 0 }
        ], {
            duration: dur * 1000,
            iterations: Infinity
        });
        
        sky.appendChild(l);
    }
}