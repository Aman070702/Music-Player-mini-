// 1. Initial Song Data
const songs = [
    { id: 1, name: "Sunset Drive", artist: "Lo-Fi Girl", img: "https://picsum.photos/id/10/300/300", genre: "Pop", source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 2, name: "Midnight City", artist: "Synthwave", img: "https://picsum.photos/id/20/300/300", genre: "Rock", source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 3, name: "Mountain High", artist: "Nature", img: "https://picsum.photos/id/30/300/300", genre: "Jazz", source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 4, name: "Ocean Breeze", artist: "Relax", img: "https://picsum.photos/id/40/300/300", genre: "Pop", source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
];

// State Variables
let currentSongIndex = 0;
let filteredSongs = [...songs];
let playlists = { "All Songs": [...songs] };
let activePlaylistName = "All Songs";

// 2. Initialize App
window.onload = () => {
    showSongs();
    renderCurrentSong(songs[0].id);
    setupEventListeners();
};

function setupEventListeners() {
    // Theme Toggle
    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
    
    // Genre Filter Change
    document.getElementById('genre-filter').addEventListener('change', (e) => {
        showSongs(e.target.value);
    });

    // Control Buttons
    document.getElementById('next-btn').addEventListener('click', nextSong);
    document.getElementById('prev-btn').addEventListener('click', prevSong);
    
    // Playlist Creation
    document.getElementById('create-playlist-btn').addEventListener('click', createPlaylist);
    
    // Add to Playlist
    document.getElementById('add-to-playlist-btn').addEventListener('click', addtoPlaylist);
}

// 3. Theme Toggle Function
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', newTheme);
}

// 4. Show Songs (Filter Logic)
function showSongs(genre = "all") {
    const songListDiv = document.getElementById('all-songs-list');
    songListDiv.innerHTML = '';

    filteredSongs = (genre === "all") 
        ? songs 
        : songs.filter(song => song.genre.toLowerCase() === genre.toLowerCase());

    filteredSongs.forEach((song, index) => {
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        songItem.innerText = `${song.name} - ${song.artist}`;
        songItem.onclick = () => {
            currentSongIndex = index;
            renderCurrentSong(song.id);
        };
        songListDiv.appendChild(songItem);
    });
}

// 5. Render Current Song (Song Card)
function renderCurrentSong(songId) {
    const song = songs.find(s => s.id === songId);
    if (!song) return;

    document.getElementById('current-song-img').src = song.img;
    document.getElementById('current-song-name').innerText = song.name;
    document.getElementById('current-song-artist').innerText = song.artist;
    
    const player = document.getElementById('audio-player');
    player.src = song.source;
    player.play().catch(e => console.log("Auto-play blocked or source missing"));
}

// 6. Navigation (Next/Prev) with Edge Cases
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % filteredSongs.length;
    renderCurrentSong(filteredSongs[currentSongIndex].id);
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + filteredSongs.length) % filteredSongs.length;
    renderCurrentSong(filteredSongs[currentSongIndex].id);
}

// 7. Playlist Functions
function createPlaylist() {
    const input = document.getElementById('new-playlist-input');
    const name = input.value.trim();
    
    if (name && !playlists[name]) {
        playlists[name] = [];
        renderPlaylistButtons();
        input.value = '';
    } else {
        alert("Please enter a unique playlist name");
    }
}

function renderPlaylistButtons() {
    const display = document.getElementById('all-playlists-display');
    display.innerHTML = '';

    Object.keys(playlists).forEach(name => {
        const btn = document.createElement('button');
        btn.innerText = name;
        btn.style.margin = "5px";
        btn.onclick = () => renderPlaylistSongs(name);
        display.appendChild(btn);
    });
}

function addtoPlaylist() {
    const currentSong = filteredSongs[currentSongIndex];
    if (activePlaylistName === "All Songs") {
        alert("Select a custom playlist first!");
        return;
    }

    // Check if song already exists in playlist
    if (!playlists[activePlaylistName].some(s => s.id === currentSong.id)) {
        playlists[activePlaylistName].push(currentSong);
        renderPlaylistSongs(activePlaylistName);
    }
}

function renderPlaylistSongs(playlistName) {
    activePlaylistName = playlistName;
    const songDisplay = document.getElementById('playlist-songs-display');
    songDisplay.innerHTML = `<h4>Songs in: ${playlistName}</h4>`;

    playlists[playlistName].forEach(song => {
        const item = document.createElement('div');
        item.className = 'song-item';
        item.innerHTML = `
            ${song.name} 
            <span style="color:red; cursor:pointer; float:right;" onclick="removeFromPlaylist(${song.id})"> [x]</span>
        `;
        songDisplay.appendChild(item);
    });
}

// Additional Task: Remove song from playlist
function removeFromPlaylist(songId) {
    playlists[activePlaylistName] = playlists[activePlaylistName].filter(s => s.id !== songId);
    renderPlaylistSongs(activePlaylistName);
}



function toggleTheme() {
    const body = document.body;
    // Get the current theme from the data-theme attribute
    const currentTheme = body.getAttribute('data-theme');
    
    // Switch the value
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Apply the new value to the body
    body.setAttribute('data-theme', newTheme);
    
    // Optional: Log to console to verify it's firing
    console.log("Theme switched to: " + newTheme);
}