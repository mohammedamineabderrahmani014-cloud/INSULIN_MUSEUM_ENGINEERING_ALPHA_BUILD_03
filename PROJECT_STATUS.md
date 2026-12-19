# Project status — Build 02

| System | Status |
|---|---|
| Offline-first WebGL renderer | Implemented; no external JS/CDN dependency |
| Central Atrium | Procedural 3D geometry |
| Six distinct hall installations | Implemented as procedural teaching sculptures layered into the shared Atrium |
| Orbit / zoom | Implemented |
| Hall navigation | Implemented |
| Discover / Experience / Understand | Implemented |
| SIMULATE tab | Implemented with qualitative sliders and comparisons |
| Molecular Lab experimental Cα trace | Implemented from RCSB PDB 3I40 coordinates |
| Three disulfide bridges | Explicit cysteine Sγ coordinates and PDB-reported links displayed |
| Full all-atom insulin rendering | Not yet implemented |
| Residue picking (Cα, PDB 3I40) | Implemented in Build 03 |
| Side-chain / all-atom inspection | Not implemented |
| Knowledge checks | Implemented |
| Discovery Journal | Browser local storage |
| Presenter mode | Basic implementation |
| Ambient audio | Generated Web Audio drone; not a recorded soundtrack |
| On-demand narration | Browser speech synthesis; voice availability depends on the device |
| Full cinematic recorded narration/music | Not produced |
| Comprehensive QA / performance profiling | Not completed |

## Scientific integrity
The Molecular Lab displays the experimental Cα backbone trace and cysteine Sγ positions for PDB 3I40. It is a coarse-grained structural view, not a full all-atom model. The PDB entry has a documented sequence discrepancy at chain B residue 30 (modeled ALA; UniProt reference THR); see `SOURCES.md`.

## Run
Open `index.html` in a current browser. For reliable local file loading, run `py -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Build 03 additions
| System | Status |
|---|---|
| Six independent hall environments (own floor, colour, background, columns) | Implemented |
| Glucose–insulin minimal ODE model (beta-cell capacity / insulin sensitivity) | Implemented, illustrative parameters |
| Receptor occupancy curve | Implemented, simplified 1:1 binding |
| All-atom view | Implemented from bundled `public/data/3I40.pdb` (403 heavy atoms, altloc A, waters omitted); needs Live Server (fetch) |
| Atom picking | Implemented (residue, atom name, element, B-factor; Cys Sγ flagged) |
| Per-hall ambient chords | Implemented (generated, not recorded) |
| Recorded narration | Atrium (`narration-0`), The Origin (`narration-1`), The Creation (`narration-2`) recorded; halls 3–6 still use speech synthesis until `narration-3.mp3` … `narration-6.mp3` are added |
| Automated QA | `python tests/qa.py` (40 checks) |
| Real-GPU profiling, professional music/voice production | Not done |
