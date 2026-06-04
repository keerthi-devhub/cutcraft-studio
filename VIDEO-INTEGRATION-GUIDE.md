# 🎬 Video Integration Guide - Quick Reference

## How to Add Videos to Your Portfolio

---

## 📁 Step 1: Prepare Your Videos

1. Create a folder named `videos/` in your project directory
2. Export videos as MP4 (H.264 codec)
3. Recommended: 1920x1080 resolution, 30fps
4. Keep file sizes under 50MB for web performance

---

## 🎥 Step 2: Add Main Showreel Video

**Location in HTML:** Around line 325 (inside `<div class="showreel-video-container">`)

**Current Code:**
```html
<div class="video-frame">
    <div class="video-placeholder-large">
        <i class="fas fa-play-circle"></i>
        <p>30-60 Second Showreel</p>
    </div>
    <div class="play-button-large">
        <i class="fas fa-play"></i>
    </div>
</div>
```

**To Add Video - Replace with:**
```html
<div class="video-frame">
    <video id="mainShowreel" width="100%" height="100%" poster="videos/showreel-thumbnail.jpg" controls muted>
        <source src="videos/showreel.mp4" type="video/mp4">
        Your browser does not support the video tag.
    </video>
</div>
```

---

## 🎯 Step 3: Add Skill Card Videos

**12 Skill Cards Locations:** Lines 145-245 (inside `<div class="skills-grid">`)

**Current Code (Example - Film Editing Card):**
```html
<div class="skill-card glassmorph">
    <div class="skill-preview">
        <div class="video-placeholder">
            <i class="fas fa-film"></i>
        </div>
        <div class="play-overlay">
            <i class="fas fa-play"></i>
        </div>
    </div>
    <div class="skill-icon">
        <i class="fas fa-film"></i>
    </div>
    <h3>🎬 Film Editing</h3>
    <p>Professional cinematic film editing...</p>
    <div class="project-count">15+ Short Films</div>
</div>
```

**To Add Video - Add inside `<div class="skill-preview">` before `<div class="play-overlay">`:**
```html
<video class="skill-video" width="100%" height="100%" muted loop playsinline preload="metadata">
    <source src="videos/film-editing-demo.mp4" type="video/mp4">
</video>
```

**Final Code:**
```html
<div class="skill-card glassmorph">
    <div class="skill-preview">
        <video class="skill-video" width="100%" height="100%" muted loop playsinline preload="metadata">
            <source src="videos/film-editing-demo.mp4" type="video/mp4">
        </video>
        <div class="play-overlay">
            <i class="fas fa-play"></i>
        </div>
    </div>
    <div class="skill-icon">
        <i class="fas fa-film"></i>
    </div>
    <h3>🎬 Film Editing</h3>
    <p>Professional cinematic film editing...</p>
    <div class="project-count">15+ Short Films</div>
</div>
```

---

## 📝 Complete Skill Card Video Mapping

| #  | Skill | Video File Name |
|----|-------|-----------------|
| 1  | 🎬 Film Editing | `film-editing-demo.mp4` |
| 2  | 🎥 Video Editing | `video-editing-demo.mp4` |
| 3  | 🎞️ Trailer Editing | `trailer-editing-demo.mp4` |
| 4  | 🎨 2D & 3D Editing | `3d-animation-demo.mp4` |
| 5  | 🖥️ Adobe Premiere Pro | `premiere-pro-demo.mp4` |
| 6  | 🎨 DaVinci Resolve | `davinci-resolve-demo.mp4` |
| 7  | ✨ Adobe After Effects | `after-effects-demo.mp4` |
| 8  | 🌈 Color Grading | `color-grading-demo.mp4` |
| 9  | 🧠 AI Content Creation | `ai-content-demo.mp4` |
| 10 | 🎯 AI Motion Graphics | `ai-motion-graphics-demo.mp4` |
| 11 | 🚀 Generative AI Tools | `generative-ai-demo.mp4` |
| 12 | 🎤 AI Voice & Audio | `ai-audio-demo.mp4` |

---

## 🎬 JavaScript Enhancement for Video Autoplay

**Add to `script.js` (after line 385, inside the initializeSkillVideoPreview section):**

```javascript
// Auto-play and pause videos on hover
function enableSkillVideoAutoplay() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        const video = card.querySelector('.skill-video');
        if (video) {
            // Play on mouse enter
            card.addEventListener('mouseenter', () => {
                video.play().catch(error => {
                    console.log('Autoplay prevented:', error);
                });
            });
            
            // Pause on mouse leave
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
    });
}

// Initialize after DOM load
setTimeout(enableSkillVideoAutoplay, 500);
```

---

## 🖼️ CSS for .skill-video

**Add to `style.css` (after the `.play-overlay:hover` section around line 680):**

```css
.skill-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s ease;
}

.skill-card:hover .skill-video {
    transform: scale(1.05);
}
```

---

## 📊 Video File Structure Example

```
video port/
├── index.html
├── style.css
├── script.js
├── README.md
└── videos/
    ├── showreel.mp4                    (Main 30-60 sec showreel)
    ├── showreel-thumbnail.jpg          (Poster image for showreel)
    ├── film-editing-demo.mp4           (10-15 seconds)
    ├── video-editing-demo.mp4          (10-15 seconds)
    ├── trailer-editing-demo.mp4        (10-15 seconds)
    ├── 3d-animation-demo.mp4           (10-15 seconds)
    ├── premiere-pro-demo.mp4           (10-15 seconds)
    ├── davinci-resolve-demo.mp4        (10-15 seconds)
    ├── after-effects-demo.mp4          (10-15 seconds)
    ├── color-grading-demo.mp4          (10-15 seconds - before/after)
    ├── ai-content-demo.mp4             (10-15 seconds)
    ├── ai-motion-graphics-demo.mp4     (10-15 seconds)
    ├── generative-ai-demo.mp4          (10-15 seconds)
    └── ai-audio-demo.mp4               (10-15 seconds)
```

---

## 🎯 Step-by-Step Implementation

### Step 1: Create Videos Folder
```
New Folder → Rename to "videos"
```

### Step 2: Add Main Showreel
```html
<!-- In index.html, find the showreel-video-container div and add: -->
<video width="100%" height="100%" controls muted>
    <source src="videos/showreel.mp4" type="video/mp4">
</video>
```

### Step 3: Add Skill Videos
```html
<!-- In each skill-card, inside skill-preview, add: -->
<video class="skill-video" muted loop playsinline>
    <source src="videos/[skill-name]-demo.mp4" type="video/mp4">
</video>
```

### Step 4: Enable Autoplay
```javascript
// Add this to script.js
setTimeout(enableSkillVideoAutoplay, 500);
```

### Step 5: Test
1. Open index.html in browser
2. Hover over skill cards - videos should play
3. Click main showreel video - should play
4. Test on mobile - videos should load correctly

---

## ⚙️ Video Properties Reference

### Autoplay Attributes
- `muted` - Required for autoplay (browsers block audio autoplay)
- `loop` - Repeats video continuously
- `controls` - Shows play/pause/volume controls
- `playsinline` - Plays inline on mobile (not fullscreen)
- `preload="metadata"` - Loads video info before play
- `poster="image.jpg"` - Shows preview image before play

### Example with All Properties
```html
<video width="100%" height="100%" 
       muted loop controls 
       playsinline preload="metadata"
       poster="videos/thumbnail.jpg">
    <source src="videos/demo.mp4" type="video/mp4">
    Your browser does not support video playback.
</video>
```

---

## 🔧 Troubleshooting Videos

| Problem | Solution |
|---------|----------|
| Videos not playing | Check file path is correct, ensure MP4 format |
| Autoplay not working | Add `muted` attribute (required for autoplay) |
| Video looks stretched | Use `object-fit: cover;` in CSS |
| Mobile videos not playing | Add `playsinline` attribute |
| Large file size | Compress with ffmpeg or online tool |
| Videos not loading | Check CORS headers (for hosting) |

---

## 🎬 FFMPEG Compression Commands

**Compress video (reduce file size):**
```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k output.mp4
```

**Convert to MP4:**
```bash
ffmpeg -i input.mov -c:v libx264 -c:a aac output.mp4
```

**Create video thumbnail:**
```bash
ffmpeg -i input.mp4 -ss 00:00:05 -vframes 1 thumbnail.jpg
```

---

## 📱 Testing Checklist

- [ ] Main showreel video plays on desktop
- [ ] Skill card videos autoplay on hover (desktop)
- [ ] Videos pause on mouse leave
- [ ] Mobile videos load and play inline
- [ ] Video thumbnails display correctly
- [ ] No console errors (F12)
- [ ] File sizes are optimized (<50MB total)
- [ ] Videos work in Chrome, Firefox, Safari
- [ ] Touch events work on mobile
- [ ] Videos don't autoplay sound

---

## 🚀 Performance Tips

1. **Use Modern Codec**: H.264 for compatibility
2. **Optimize Resolution**: 1920x1080 for web
3. **Compress Audio**: 128kbps is enough for preview
4. **Use Poster Images**: Reduces loading time
5. **Lazy Load Videos**: Load on demand, not all at once
6. **CDN Hosting**: Consider CloudFlare or similar for faster delivery

---

## 📚 Additional Resources

- **Video Compression**: tinypng.com/bestpng (for PNG/JPG), OBS Studio (for MP4)
- **Online Converter**: cloudconvert.com, convertio.co
- **FFmpeg Guide**: ffmpeg.org/documentation.html
- **Browser Support**: caniuse.com/html5-video

---

**Now go create! Your portfolio is ready for stunning video content! 🎬✨**
