// =========================================================
// 1. CONFIGURACIÓN DE LA FECHA DE TU ANIVERSARIO (13 DE ENERO 2027)
// =========================================================
const firstAnniversaryDate = new Date(2027, 0, 13, 0, 0, 0); 

function updateCountdown() {
    const now = new Date();
    const difference = firstAnniversaryDate - now;

    const countdownElement = document.getElementById('countdown');

    if (difference <= 0) {
        if (countdownElement) {
            countdownElement.style.display = "block";
            countdownElement.innerHTML = "<h3 style='grid-column: span 4; color: #00838f; font-size: 1.5rem; margin: 15px 0;'>🎉 ¡Feliz Primer Aniversario! 🎉</h3>";
        }
        return;
    }

    let months = (firstAnniversaryDate.getFullYear() - now.getFullYear()) * 12 + (firstAnniversaryDate.getMonth() - now.getMonth());
    let projectedDate = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds());
    
    if (projectedDate > firstAnniversaryDate) {
        months--;
        projectedDate = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds());
    }

    const remainingMs = firstAnniversaryDate - projectedDate;
    const msInMinute = 1000 * 60;
    const msInHour = msInMinute * 60;
    const msInDay = msInHour * 24;

    const days = Math.floor(remainingMs / msInDay);
    const hours = Math.floor((remainingMs % msInDay) / msInHour);
    const minutes = Math.floor((remainingMs % msInHour) / msInMinute);

    if (countdownElement && countdownElement.querySelector('.time-block') === null) {
        countdownElement.innerHTML = `
            <div class="time-block"><span id="months">00</span><p>Meses</p></div>
            <div class="time-block"><span id="days">00</span><p>Días</p></div>
            <div class="time-block"><span id="hours">00</span><p>Horas</p></div>
            <div class="time-block"><span id="minutes">00</span><p>Minutos</p></div>
        `;
    }

    const monthsSpan = document.getElementById('months');
    const daysSpan = document.getElementById('days');
    const hoursSpan = document.getElementById('hours');
    const minutesSpan = document.getElementById('minutes');

    if (monthsSpan) monthsSpan.innerText = months.toString().padStart(2, '0');
    if (daysSpan) daysSpan.innerText = days.toString().padStart(2, '0');
    if (hoursSpan) hoursSpan.innerText = hours.toString().padStart(2, '0');
    if (minutesSpan) minutesSpan.innerText = minutes.toString().padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 30000);

// =========================================================
// 2. CONFIGURACIÓN DE TUS FOTOS DE MOMENTOS FAVORITOS
// =========================================================
const memoriesData = {
    1: {
        title: "Mi llamada favorita",
        image: "Fotos/llamada.png", 
        description: "Ese día que nos escapamos de la rutina. No hay nada mejor que pasar tiempo contigo, mi mundo entero está contigo."
    },
    2: {
        title: "Esa Cena Especial",
        image: "Fotos/cena.jpg", 
        description: "Donde no paramos de reírnos de cualquier tontería. Me encanta que incluso en el lugar más sencillo, la comida sabe mejor si es a tu lado."
    },
    3: {
        title: "El Atardecer Juntos",
        image: "Fotos/atardecer.jpg", 
        description: "Ver cómo caía el sol y darnos cuenta de lo afortunados que somos. Un momento que se quedó guardado en mi mente y que repetiría mil veces más."
    },
    4: {
        title: "Nuestro hijito",
        image: "Fotos/Alric.jpg",
        description: "Alric está pasando tiempo con su papá, cada día le recuerdo y le digo lo mucho que lo amo, deseo que estés aquí con nosotros."
    }
};

const modal = document.getElementById('memoryModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

function openMemory(id) {
    const data = memoriesData[id];
    if (data && modal) {
        if (modalImg) modalImg.src = data.image;
        if (modalTitle) modalTitle.innerText = data.title;
        if (modalDescription) modalDescription.innerText = data.description;
        modal.classList.add('show');
        triggerBubbleBurst(20);
    }
}

function closeMemory() {
    if (modal) modal.classList.remove('show');
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeMemory();
    }
});

// =========================================================
// 3. GENERADOR DE BURBUJAS CONTINUAS Y SCROLL
// =========================================================
const bubblesContainer = document.getElementById('bubblesContainer');
const bubbleIcons = ['✨', '🫧', '💧'];

function createBubble(isSpecialBurst = false) {
    if (!bubblesContainer) return;
    const bubble = document.createElement('div');
    const isShine = Math.random() > 0.7;

    if (isShine) {
        bubble.classList.add('bubble-shine');
        bubble.innerText = bubbleIcons[Math.floor(Math.random() * bubbleIcons.length)];
    } else {
        bubble.classList.add('bubble-particle');
        const size = Math.random() * 25 + 8;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
    }
    
    if (isSpecialBurst) {
        bubble.style.left = (Math.random() * 60 + 20) + 'vw';
        bubble.style.animationDuration = (Math.random() * 3 + 3) + 's';
    } else {
        bubble.style.left = Math.random() * 100 + 'vw';
        bubble.style.animationDuration = (Math.random() * 6 + 6) + 's';
    }
    
    bubble.style.opacity = Math.random() * 0.4 + 0.2;
    bubblesContainer.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 12000);
}

function triggerBubbleBurst(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            createBubble(true);
        }, i * 60);
    }
}

setInterval(createBubble, 350);

for (let i = 0; i < 8; i++) {
    setTimeout(createBubble, i * 150);
}

let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (Math.abs(scrollTop - lastScrollTop) > 4) {
        createBubble();
        if (Math.random() > 0.6) createBubble();
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// =========================================================
// 4. CONFIGURACIÓN DEL REPRODUCTOR DE MÚSICA (CORREGIDO ORDEN)
// =========================================================
const tracksList = [
    {
        name: "Die For You",
        artist: "The Weeknd",
        img: "Fotos/die for yoy.jpg", 
        src: "musica/Die For You.mp3",
    },
    {
        name: "Cafuné",
        artist: "Micro TDH",
        img: "Fotos/Cafunee.jpg", 
        src: "musica/cafuné.mp3" 
    },
    {
        name: "Grecia",
        artist: "Elsa y Elmar - Josean Log", 
        img: "Fotos/grecia1.jpg", 
        src: "musica/Grecia.mp3" 
    }
];

let trackIndex = 0;
let isPlaying = false;

const mainAudio = document.getElementById('main-audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const playerCover = document.getElementById('player-cover');
const playerCoverContainer = document.querySelector('.player-img-area');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playlistContainer = document.getElementById('playlist-list');

function updateActivePlaylistItem() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach(item => {
        const itemIndex = parseInt(item.getAttribute('data-index'));
        if (itemIndex === trackIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Declaraciones seguras de las funciones
function loadTrack(index) {
    const track = tracksList[index];
    if (track) {
        if (playerTitle) playerTitle.innerText = track.name;
        if (playerArtist) playerArtist.innerText = track.artist;
        if (playerCover) playerCover.src = track.img;
        if (mainAudio) mainAudio.src = track.src;
        updateActivePlaylistItem();
    }
}

function playTrack() {
    isPlaying = true;
    if (playPauseBtn) playPauseBtn.innerText = '⏸️';
    if (playerCoverContainer) playerCoverContainer.classList.add('playing');
    if (mainAudio) {
        mainAudio.play().catch(error => {
            console.log("Se requiere interacción previa de usuario para reproducir audio.");
        });
    }
}

function pauseTrack() {
    isPlaying = false;
    if (playPauseBtn) playPauseBtn.innerText = '▶️';
    if (playerCoverContainer) playerCoverContainer.classList.remove('playing');
    if (mainAudio) mainAudio.pause();
}

function nextTrack() {
    trackIndex = (trackIndex + 1) % tracksList.length;
    loadTrack(trackIndex);
    playTrack();
}

function prevTrack() {
    trackIndex = (trackIndex - 1 + tracksList.length) % tracksList.length;
    loadTrack(trackIndex);
    playTrack();
}

// Vinculación de eventos (después de declarar las funciones correspondientes)
if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) pauseTrack(); else playTrack();
    });
}
if (nextBtn) nextBtn.addEventListener('click', nextTrack);
if (prevBtn) prevBtn.addEventListener('click', prevTrack);

if (mainAudio) {
    mainAudio.addEventListener('timeupdate', (e) => {
        const currentTime = e.target.currentTime;
        const duration = e.target.duration;
        if (duration && progressBar) {
            const progressWidth = (currentTime / duration) * 100;
            progressBar.style.width = `${progressWidth}%`;
        }
    });
    mainAudio.addEventListener('ended', nextTrack);
}

if (progressArea) {
    progressArea.addEventListener('click', (e) => {
        const progressWidthval = progressArea.clientWidth;
        const clickedOffsetX = e.offsetX;
        if (mainAudio && mainAudio.duration) {
            mainAudio.currentTime = (clickedOffsetX / progressWidthval) * mainAudio.duration;
        }
    });
}

function renderPlaylist() {
    if (!playlistContainer) return;
    playlistContainer.innerHTML = "";
    tracksList.forEach((track, index) => {
        const item = document.createElement('div');
        item.classList.add('playlist-item');
        item.setAttribute('data-index', index);
        item.innerHTML = `
            <span>${index + 1}. ${track.name}</span>
            <span style="opacity: 0.7; font-size: 0.8rem;">${track.artist}</span>
        `;
        item.addEventListener('click', () => {
            trackIndex = index;
            loadTrack(trackIndex);
            playTrack();
        });
        playlistContainer.appendChild(item);
    });
}

// =========================================================
// 5. EFECTO DE ESTRELLITAS AL HACER CLIC
// =========================================================
const starEmojis = ['⭐', '✨', '🌟', '🫧'];

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('.playlist-item') || e.target.closest('.progress-area') || e.target.className === 'close-panel-btn') {
        return;
    }

    const starCount = 6; 
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('span');
        star.classList.add('click-star');
        star.innerText = starEmojis[Math.floor(Math.random() * starEmojis.length)];
        
        star.style.left = `${e.pageX}px`;
        star.style.top = `${e.pageY}px`;
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 50 + 30;
        
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        const rot = Math.random() * 360;

        star.style.setProperty('--x', `${x}px`);
        star.style.setProperty('--y', `${y}px`);
        star.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(star);

        setTimeout(() => { star.remove(); }, 800);
    }
}, true);

// =========================================================
// 6. CONTROL DE PANELES LATERALES
// =========================================================
const panelLeft = document.getElementById('panel-left');
const panelRight = document.getElementById('panel-right');
const showPanelsBtn = document.getElementById('btn-show-panels');

function togglePanel(panelId) {
    const panel = document.getElementById(panelId);
    if (panel) {
        panel.classList.remove('show-panel');
    }
    
    const leftActive = panelLeft ? panelLeft.classList.contains('show-panel') : false;
    const rightActive = panelRight ? panelRight.classList.contains('show-panel') : false;

    if (!leftActive && !rightActive) {
        if (showPanelsBtn) showPanelsBtn.style.display = 'block';
    }
}

// Inicialización de la ventana
window.addEventListener('DOMContentLoaded', () => {
    loadTrack(trackIndex);
    renderPlaylist();

    setTimeout(() => {
        if (panelLeft) panelLeft.classList.add('show-panel');
        if (panelRight) panelRight.classList.add('show-panel');
    }, 1000);
});

if (showPanelsBtn) {
    showPanelsBtn.addEventListener('click', () => {
        if (panelLeft) panelLeft.classList.add('show-panel');
        if (panelRight) panelRight.classList.add('show-panel');
        showPanelsBtn.style.display = 'none';
    });
}

// =========================================================
// 7. CONTROL DE APODOS DINÁMICOS Y ANIMACIÓN AL PRESIONAR
// =========================================================
const nicknames = [
    "Mi sol ☀️💛",
    "Mi mar 🌊💙",
    "Mi estrella ✨⭐",
    "Mi mundo 🌍🪐",
    "Mi galaxia 🌌🚀",
    "Mi todo 💖♾️",
    "Mi comienzo 🌱🎬",
    "Mi desenlace ⚓🍿",
    "Mi fin 🏁💍",
    "Gay",
    "Mi cuchurrumi 🥰🐾"
];

const nicknameButton = document.getElementById('btn-nickname');
const nicknameText = document.getElementById('nickname-text');

if (nicknameButton && nicknameText) {
    let lastIndex = -1;
    nicknameButton.addEventListener('click', (e) => {
        // Seleccionar un apodo diferente al anterior para evitar repeticiones consecutivas
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * nicknames.length);
        } while (randomIndex === lastIndex);
        
        lastIndex = randomIndex;
        const selectedNickname = nicknames[randomIndex];

        // Añadir una bonita clase de animación de sacudida (pop) al texto
        nicknameText.classList.remove('pop-anim');
        void nicknameText.offsetWidth; // Truco de reinicio del DOM para animar de nuevo
        nicknameText.innerText = selectedNickname;
        nicknameText.classList.add('pop-anim');

        // Generar explosión de burbujas en el centro de la pantalla
        triggerBubbleBurst(12);

        // Lanza estrellitas dinámicas desde donde se presionó el botón
        const starCount = 8;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('span');
            star.classList.add('click-star');
            star.innerText = starEmojis[Math.floor(Math.random() * starEmojis.length)];
            
            star.style.left = `${e.pageX}px`;
            star.style.top = `${e.pageY}px`;
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 80 + 40;
            
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity;
            const rot = Math.random() * 360;

            star.style.setProperty('--x', `${x}px`);
            star.style.setProperty('--y', `${y}px`);
            star.style.setProperty('--rot', `${rot}deg`);

            document.body.appendChild(star);
            setTimeout(() => { star.remove(); }, 800);
        }
    });
}