document.addEventListener('DOMContentLoaded', () => {
    const musicPlayer = document.querySelector('.music-player');
    const playBtn = document.getElementById('play');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const audio = document.getElementById('audio');
    const progressContainer = document.getElementById('progress-container');
    const progress = document.getElementById('progress');
    const title = document.getElementById('title');
    const artist = document.getElementById('artist');
    const cover = document.getElementById('cover');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeSlider = document.getElementById('volume-slider');

const songs = [
    {
        title: 'Dont Give Up Main Mix',
        artist: 'Axis Music',
        music: 'music/AXIS1247_11_Dont Give Up_Full.mp3', 
        cover: 'images/dontgiveup.jpg'
    },
    {
        title: 'Dont Give Up No piano',
        artist: 'Axis Music',
        music: 'music/AXIS1247_12_Dont Give Up_Alt.mp3',
        cover: 'images/dontgiveup.jpg'
    },
    {
        title: 'Anime Music Main Mix',
        artist: 'Axis Music',
        music: 'music/AXIS1247_13_Dont Give Up_Alt 2.mp3', 
        cover: 'images/cover3.jpg'
    }
    
];

    let songIndex = 0;

    // Initially load song details into DOM
    loadSong(songs[songIndex]);

    // Update song details
    function loadSong(song) {
        title.innerText = song.title;
        artist.innerText = song.artist;
        audio.src = song.music;
        cover.src = song.cover;
    }

    // Play song
    function playSong() {
        musicPlayer.classList.add('play');
        playBtn.querySelector('i.fas').classList.remove('fa-play');
        playBtn.querySelector('i.fas').classList.add('fa-pause');
        audio.play();
    }

    // Pause song
    function pauseSong() {
        musicPlayer.classList.remove('play');
        playBtn.querySelector('i.fas').classList.add('fa-play');
        playBtn.querySelector('i.fas').classList.remove('fa-pause');
        audio.pause();
    }
    
    // Previous song
    function prevSong() {
        songIndex--;
        if (songIndex < 0) {
            songIndex = songs.length - 1;
        }
        loadSong(songs[songIndex]);
        playSong();
    }

    // Next song
    function nextSong() {
        songIndex++;
        if (songIndex > songs.length - 1) {
            songIndex = 0;
        }
        loadSong(songs[songIndex]);
        playSong();
    }

    // Update progress bar
    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;

        // Update time display
        displayTime(currentTime, currentTimeEl);
        if (duration) {
            displayTime(duration, durationEl);
        }
    }
    
    // Set progress bar
    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    }

    // Format and display time
    function displayTime(time, element) {
        const minutes = Math.floor(time / 60);
        let seconds = Math.floor(time % 60);
        seconds = seconds < 10 ? '0' + seconds : seconds;
        element.textContent = `${minutes}:${seconds}`;
    }
    
    // Set volume
    function setVolume() {
        audio.volume = volumeSlider.value;
    }

    // Event Listeners
    playBtn.addEventListener('click', () => {
        const isPlaying = musicPlayer.classList.contains('play');
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    audio.addEventListener('timeupdate', updateProgress);
    progressContainer.addEventListener('click', setProgress);
    volumeSlider.addEventListener('input', setVolume);
    
    // Autoplay next song (Bonus Feature)
    audio.addEventListener('ended', nextSong);
});