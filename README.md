The Indian Observatory: A Unified Disaster Intelligence Platform (Proof of Concept)

1. Introduction

"The Indian Observatory" is a web-based proof of concept for a unified disaster-intelligence view across India. Its original idea is to bring weather, Earth-observation, public-source and ground-level information into one place for people to explore. This is an independent project, not an operational warning or emergency service.

2. Vision

The core idea remains to explore how information from agencies such as IMD, NDMA, NDRF and ISRO could be brought together in a clear, accessible interface. The site illustrates that idea through sample scenarios and small interface experiments; it does not consolidate official feeds or provide operational guidance.

3. Key Features

This Proof of Concept highlights several critical functionalities:

3.1. Unified Alert-Feed Prototype

The alert feed contains fictional disaster scenarios, filterable by sample severity. Current Open-Meteo model conditions appear separately and are not converted into alerts or advisories.

3.2. Dynamic Regional Signal Grid

The regional signal grid uses illustrative scenario levels over a geographic India boundary from Natural Earth 1:50m cultural-vectors data. It is not a geographic coverage map, a live situation map or an official alert layer. Boundary rendering follows the source dataset and may vary in regions with differing international interpretations.

3.3. Open-Meteo Weather Context

When the external API is reachable, the page fetches current model conditions for 15 Indian cities from Open-Meteo. These values are shown as weather context only; they do not influence the scenario feed or map.




3.4. Companion App

The companion-app section includes a downloadable Android build at `downloads/Indian-Observatory.apk`. The distributed filename is `Indian-Observatory.apk`; the build is identified in the APK filename and page as version 1.0.6.

3.5. SOS Emergency Button (Demo)

The SOS button is a visual interaction only. It does not share location, contact responders or provide emergency assistance. In an emergency in India, call 112.

4. Technical Overview

This PoC remains a single, self-contained `index.html` for portability and GitHub Pages compatibility. It uses:

•
HTML5: For structuring the content.

•
CSS3: For styling and responsive design, ensuring a consistent look and feel across devices.

•
JavaScript: For Open-Meteo weather context, sample-map rendering, filters, search and prototype interactions.

There is no build step or package installation. The page can be previewed locally; current weather and NASA GIBS imagery require an internet connection.

5. How to Run the Demo

Open `index.html` in a browser. GitHub Pages can continue to serve the repository root from the `main` branch. Weather values are retrieved when available; the map, alert scenarios, report examples, response tracker, shelters, offline mode and SOS are demonstrations.

6. Disclaimer

This project is an independent concept demonstration and is not affiliated with or endorsed by the Government of India, IMD, NDMA, NDRF or ISRO. Scenario alerts, flood figures, reports, deployments, shelter details and chart values are fictional. Open-Meteo model conditions are not official forecasts or warnings. Do not rely on this site for emergency decisions.

lol
