# INSULIN — The Molecule That Connects Life
## Engineering Alpha · Build 02

An offline-first interactive scientific museum prototype built with native WebGL, HTML, CSS and JavaScript. It requires no external JavaScript libraries or CDN downloads.

### Run
1. Extract the ZIP.
2. Open `index.html` in Chrome or Edge.
3. If browser file restrictions interfere, open PowerShell in this folder and run:
   ```powershell
   py -m http.server 8000
   ```
4. Visit `http://localhost:8000`.

### Controls
- Drag the 3D scene to orbit.
- Scroll to zoom.
- Enter the museum, then choose any of the six halls.
- Use Discover, Experience, Understand and Simulate.
- Use Journal to keep notes.
- Presenter Mode reduces interface prominence.
- Ambience enables a generated Web Audio drone.
- Narrate uses browser speech synthesis; voice quality depends on installed system voices.

### Scientific status
This build includes six procedural 3D teaching installations and interactive qualitative simulations. The insulin chain sculpture is explicitly schematic, not atomistic. PDB 3I40 coordinates are bundled in `public/data/3I40.pdb` and rendered as a heavy-atom view (waters omitted; needs Live Server). Read `SOURCES.md` and `PROJECT_STATUS.md` before presenting the project as a scientific visualization.

### Recorded narration
Place `narration-0.mp3` (Atrium) and `narration-1.mp3` … `narration-6.mp3` (halls 1–6) in `public/audio/`. The NARRATE button plays the file if it exists, otherwise falls back to browser speech synthesis. Currently recorded: 0, 1, 2.
