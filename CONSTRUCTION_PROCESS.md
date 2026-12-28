# Construction process

src/stages.json and src/tamil.json must each contain the same 16 stages in order. Each includes a plain-language explanation and site checkpoint. Stage 4 describes below-floor plinth walls. Stage 11 shows terrace stairs without claiming approval for another floor.

src/assembly.ts builds the live model from 3D coordinates. The same progress value drives every layer and the camera. The gallery and hero retain static illustrations. house.py projects box geometry and linework into public/house1.svg through house16.svg. The generator maps construction phases to drawing passes. portfolio.py emits section details, translated labels, QR images and contact data. guides.mjs creates a cover, introduction, 16 detail pages and consultation checklist per language.

These illustrations are conceptual. Obtain site-specific professional approval before building.
