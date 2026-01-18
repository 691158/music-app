/**
 * Music Player Application
 * 根据 UI/UX Design Specification 实现
 */

// ============================================
// 播放列表数据（示例数据，实际使用时可以替换为真实音频文件）
// ============================================
const playlist = [
  {
    title: '示例歌曲 1',
    artist: '艺术家 A',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '3:45'
  },
  {
    title: '示例歌曲 2',
    artist: '艺术家 B',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '4:12'
  },
  {
    title: '示例歌曲 3',
    artist: '艺术家 C',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '3:28'
  }
];

// ============================================
// 状态管理
// ============================================
const playerState = {
  currentIndex: 0,
  isPlaying: false,
  volume: 1.0,
  currentTime: 0,
  duration: 0,
  playlist: playlist
};

// ============================================
// DOM 元素引用
// ============================================
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const volumeBar = document.getElementById('volumeBar');
const volumeFill = document.getElementById('volumeFill');
const volumeValue = document.getElementById('volumeValue');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const playlistItems = document.getElementById('playlistItems');
const playIcon = playPauseBtn.querySelector('.play-icon');
const pauseIcon = playPauseBtn.querySelector('.pause-icon');

// ============================================
// 音乐播放器对象
// ============================================
const MusicPlayer = {
  // 初始化
  init: function() {
    this.initPlaylist();
    this.loadSong(0);
    this.bindEvents();
    this.setupKeyboardShortcuts();
  },

  // 初始化播放列表
  initPlaylist: function() {
    playlistItems.innerHTML = '';
    playerState.playlist.forEach((song, index) => {
      const item = document.createElement('div');
      item.className = 'playlist-item';
      item.setAttribute('role', 'listitem');
      item.setAttribute('tabindex', '0');
      if (index === playerState.currentIndex) {
        item.classList.add('active');
      }
      item.innerHTML = `
        <div class="playlist-item-info">
          <div class="playlist-item-title">${song.title}</div>
          <div class="playlist-item-artist">${song.artist}</div>
        </div>
        <div class="playlist-item-duration">${song.duration}</div>
      `;
      item.addEventListener('click', () => this.playSong(index));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.playSong(index);
        }
      });
      playlistItems.appendChild(item);
    });
  },

  // 加载歌曲
  loadSong: function(index) {
    if (index < 0 || index >= playerState.playlist.length) return;
    
    playerState.currentIndex = index;
    const song = playerState.playlist[playerState.currentIndex];
    
    audioPlayer.src = song.src;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    
    // 更新播放列表高亮
    document.querySelectorAll('.playlist-item').forEach((item, i) => {
      item.classList.toggle('active', i === playerState.currentIndex);
    });
    
    // 更新 ARIA 属性
    progressBar.setAttribute('aria-valuenow', '0');
    progressBar.setAttribute('aria-valuetext', '0 minutes 0 seconds');
    
    // 如果正在播放，自动播放新歌曲
    if (playerState.isPlaying) {
      audioPlayer.play().catch(error => {
        console.error('播放错误:', error);
        this.handleError('无法播放此歌曲');
      });
    }
  },

  // 播放/暂停
  play: function() {
    audioPlayer.play().then(() => {
      playerState.isPlaying = true;
      this.updatePlayPauseButton();
    }).catch(error => {
      console.error('播放错误:', error);
      this.handleError('无法播放此歌曲');
    });
  },

  pause: function() {
    audioPlayer.pause();
    playerState.isPlaying = false;
    this.updatePlayPauseButton();
  },

  togglePlayPause: function() {
    if (audioPlayer.paused) {
      this.play();
    } else {
      this.pause();
    }
  },

  // 更新播放/暂停按钮
  updatePlayPauseButton: function() {
    if (playerState.isPlaying) {
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
      playPauseBtn.setAttribute('aria-pressed', 'true');
      playPauseBtn.setAttribute('aria-label', '暂停');
    } else {
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
      playPauseBtn.setAttribute('aria-pressed', 'false');
      playPauseBtn.setAttribute('aria-label', '播放');
    }
  },

  // 上一首
  previous: function() {
    let newIndex = playerState.currentIndex - 1;
    if (newIndex < 0) {
      newIndex = playerState.playlist.length - 1;
    }
    this.loadSong(newIndex);
    if (playerState.isPlaying) {
      this.play();
    }
  },

  // 下一首
  next: function() {
    let newIndex = playerState.currentIndex + 1;
    if (newIndex >= playerState.playlist.length) {
      newIndex = 0;
    }
    this.loadSong(newIndex);
    if (playerState.isPlaying) {
      this.play();
    }
  },

  // 播放指定歌曲
  playSong: function(index) {
    this.loadSong(index);
    this.play();
  },

  // 更新播放列表中歌曲的时间显示
  updatePlaylistItemDuration: function(index, duration) {
    const items = document.querySelectorAll('.playlist-item');
    if (items[index]) {
      const durationEl = items[index].querySelector('.playlist-item-duration');
      if (durationEl) {
        durationEl.textContent = this.formatTime(duration);
      }
      // 同时更新 playlist 数据中的 duration
      if (playerState.playlist[index]) {
        playerState.playlist[index].duration = this.formatTime(duration);
      }
    }
  },

  // 更新进度条
  updateProgress: function() {
    if (audioPlayer.duration) {
      const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
      progressFill.style.width = progress + '%';
      
      playerState.currentTime = audioPlayer.currentTime;
      playerState.duration = audioPlayer.duration;
      
      // 更新时间显示
      currentTimeEl.textContent = this.formatTime(audioPlayer.currentTime);
      totalTimeEl.textContent = this.formatTime(audioPlayer.duration);
      
      // 更新 ARIA 属性
      progressBar.setAttribute('aria-valuenow', Math.round(progress));
      const minutes = Math.floor(audioPlayer.currentTime / 60);
      const seconds = Math.floor(audioPlayer.currentTime % 60);
      progressBar.setAttribute('aria-valuetext', `${minutes} minutes ${seconds} seconds`);
    }
  },

  // 设置播放进度
  setProgress: function(e) {
    const width = progressBar.offsetWidth;
    const clickX = e.offsetX || (e.touches && e.touches[0] ? e.touches[0].clientX - progressBar.getBoundingClientRect().left : 0);
    const duration = audioPlayer.duration;
    
    if (duration) {
      audioPlayer.currentTime = (clickX / width) * duration;
    }
  },

  // 更新音量
  updateVolume: function(e) {
    const width = volumeBar.offsetWidth;
    const clickX = e.offsetX || (e.touches && e.touches[0] ? e.touches[0].clientX - volumeBar.getBoundingClientRect().left : 0);
    const volume = Math.max(0, Math.min(1, clickX / width));
    
    audioPlayer.volume = volume;
    playerState.volume = volume;
    volumeFill.style.width = (volume * 100) + '%';
    volumeValue.textContent = Math.round(volume * 100) + '%';
    
    // 更新 ARIA 属性
    volumeBar.setAttribute('aria-valuenow', Math.round(volume * 100));
    volumeBar.setAttribute('aria-valuetext', `${Math.round(volume * 100)} percent`);
  },

  // 格式化时间
  formatTime: function(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },

  // 绑定事件
  bindEvents: function() {
    // 播放/暂停按钮
    playPauseBtn.addEventListener('click', () => this.togglePlayPause());
    
    // 上一首/下一首按钮
    prevBtn.addEventListener('click', () => this.previous());
    nextBtn.addEventListener('click', () => this.next());
    
    // 进度条
    progressBar.addEventListener('click', (e) => this.setProgress(e));
    progressBar.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const change = e.key === 'ArrowLeft' ? -5 : 5;
        const newTime = Math.max(0, Math.min(audioPlayer.duration, audioPlayer.currentTime + change));
        audioPlayer.currentTime = newTime;
      }
    });
    
    // 音量条
    volumeBar.addEventListener('click', (e) => this.updateVolume(e));
    volumeBar.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const change = e.key === 'ArrowLeft' ? -0.05 : 0.05;
        const newVolume = Math.max(0, Math.min(1, playerState.volume + change));
        this.updateVolume({ offsetX: newVolume * volumeBar.offsetWidth });
      }
    });
    
    // 音频事件
    audioPlayer.addEventListener('timeupdate', () => this.updateProgress());
    audioPlayer.addEventListener('loadedmetadata', () => {
      const duration = audioPlayer.duration;
      totalTimeEl.textContent = this.formatTime(duration);
      playerState.duration = duration;
      // 更新播放列表中对应项的时间显示
      this.updatePlaylistItemDuration(playerState.currentIndex, duration);
    });
    audioPlayer.addEventListener('ended', () => this.next());
    audioPlayer.addEventListener('error', (e) => {
      console.error('音频加载错误:', e);
      this.handleError('无法加载音频文件');
    });
    audioPlayer.addEventListener('canplay', () => {
      // 音频可以播放时，更新音量
      audioPlayer.volume = playerState.volume;
    });
  },

  // 设置键盘快捷键
  setupKeyboardShortcuts: function() {
    document.addEventListener('keydown', (e) => {
      // 避免在输入框中触发快捷键
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      
      switch(e.key) {
        case ' ':
          e.preventDefault();
          this.togglePlayPause();
          break;
        case 'ArrowLeft':
          if (e.target === progressBar || e.target === volumeBar) {
            return; // 让 slider 自己处理
          }
          e.preventDefault();
          this.previous();
          break;
        case 'ArrowRight':
          if (e.target === progressBar || e.target === volumeBar) {
            return; // 让 slider 自己处理
          }
          e.preventDefault();
          this.next();
          break;
        case 'ArrowUp':
          e.preventDefault();
          const volUp = Math.min(1, playerState.volume + 0.05);
          this.updateVolume({ offsetX: volUp * volumeBar.offsetWidth });
          break;
        case 'ArrowDown':
          e.preventDefault();
          const volDown = Math.max(0, playerState.volume - 0.05);
          this.updateVolume({ offsetX: volDown * volumeBar.offsetWidth });
          break;
      }
    });
  },

  // 错误处理
  handleError: function(message) {
    console.error(message);
    // 可以在这里添加用户可见的错误提示
    // 例如：显示一个错误消息框
    playerState.isPlaying = false;
    this.updatePlayPauseButton();
  }
};

// ============================================
// 初始化应用
// ============================================
// 等待 DOM 加载完成
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    MusicPlayer.init();
  });
} else {
  MusicPlayer.init();
}
