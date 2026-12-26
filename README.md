# SkinForge

SkinForge is a free, browser-based laptop-skin artwork editor built with React, TypeScript and Vite.

## Run in GitHub Codespaces

```bash
npm install
npm run dev
```

Open forwarded port **5173**.

## Working features in this build

- Layer-based SVG artwork canvas with draggable text, shapes and uploaded images.
- Edit text, colour, position, dimensions and layer names.
- Add and delete layers; select them from the layer panel.
- Undo and redo canvas changes; Delete/Backspace removes the selected layer.
- Five editable creative starting templates and colour swatches.
- Device panel width/depth, mm/cm conversion and corner-radius settings.
- Export artwork as SVG or high-resolution PNG.
- Save and reopen editable SkinForge project files as JSON.
- Responsive layout for desktop and mobile.

## Important fit and manufacturing limitations

The current editor creates artwork on a configurable rectangular panel. It does **not** yet contain a verified device-profile library or a production-ready cut path for a particular laptop revision. A model name, width and depth do not establish the exact geometry of corners, hinges, ports, vents, speakers, webcam openings or other cutouts.

The artwork SVG and PNG exports are design assets, not certified cutting templates. Measure and verify the actual device geometry and test-fit a paper proof before manufacturing.

Photo upload adds an image layer to the artwork. It does not use computer vision to measure a laptop. AI image generation, automated device recognition, true 3D texture-mapped rendering and GIF/MP4 export are not connected in this version.

## Technology

React 18, TypeScript, Vite and lucide-react. No paid service or API key is required for the editor features above.
