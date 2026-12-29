window.ObservatoryData = (() => {
  const observationRegions = [
    { id: 'india', name: 'India overview', bbox: [6.5, 55, 38, 110] },
    { id: 'assam', name: 'Assam · Brahmaputra basin', bbox: [24, 89, 29, 96] },
    { id: 'odisha', name: 'Odisha coast', bbox: [17, 81, 23, 88] },
    { id: 'west-coast', name: 'Western coast', bbox: [7, 68, 23, 76] }
  ];

  const observationLayers = [
    {
      id: 'MODIS_Terra_CorrectedReflectance_TrueColor',
      name: 'Terra MODIS · true color',
      source: 'NASA EOSDIS GIBS',
      temporal: true,
      attribution: 'NASA EOSDIS GIBS · Terra MODIS Corrected Reflectance True Color'
    },
    {
      id: 'MODIS_Aqua_CorrectedReflectance_TrueColor',
      name: 'Aqua MODIS · true color',
      source: 'NASA EOSDIS GIBS',
      temporal: true,
      attribution: 'NASA EOSDIS GIBS · Aqua MODIS Corrected Reflectance True Color'
    },
    {
      id: 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
      name: 'Suomi-NPP VIIRS · true color',
      source: 'NASA EOSDIS GIBS',
      temporal: true,
      attribution: 'NASA EOSDIS GIBS · Suomi-NPP VIIRS Corrected Reflectance True Color'
    },
    {
      id: 'BlueMarble_ShadedRelief',
      name: 'Blue Marble · shaded relief context',
      source: 'NASA EOSDIS GIBS',
      temporal: false,
      attribution: 'NASA EOSDIS GIBS · Blue Marble shaded relief (static context layer)'
    }
  ];

  const advisoryDirectory = [
    {
      name: 'India Meteorological Department',
      shortName: 'IMD',
      scope: 'Weather forecasts, cyclone bulletins and public weather warnings.',
      url: 'https://mausam.imd.gov.in/'
    },
    {
      name: 'National Disaster Management Authority',
      shortName: 'NDMA',
      scope: 'Disaster preparedness guidance and national public information.',
      url: 'https://ndma.gov.in/'
    },
    {
      name: 'National Disaster Response Force',
      shortName: 'NDRF',
      scope: 'Response-force information and public safety resources.',
      url: 'https://ndrf.gov.in/'
    },
    {
      name: 'Indian National Centre for Ocean Information Services',
      shortName: 'INCOIS',
      scope: 'Ocean state information, coastal advisories and tsunami services.',
      url: 'https://incois.gov.in/'
    }
  ];

  const datasets = [
    {
      name: 'Open-Meteo current model conditions',
      status: 'Connected when reachable',
      provider: 'Open-Meteo',
      coverage: 'Selected Indian cities',
      cadence: 'Current model conditions; provider updates vary',
      licence: 'CC BY 4.0 attribution required',
      limitation: 'Model context only. Not an official forecast or warning.',
      url: 'https://open-meteo.com/'
    },
    {
      name: 'NASA GIBS imagery layers',
      status: 'On-demand; not loaded by default',
      provider: 'NASA EOSDIS GIBS',
      coverage: 'Selected regions; layer-dependent',
      cadence: 'Daily for selected imagery layers; static for shaded relief',
      licence: 'NASA imagery; check product-specific credits and terms',
      limitation: 'Clouds, acquisition timing and processing affect what is visible.',
      url: 'https://earthdata.nasa.gov/data/tools/gibs'
    },
    {
      name: 'India geographic boundary',
      status: 'Bundled reference geometry',
      provider: 'Natural Earth · 1:50m cultural vectors',
      coverage: 'Country-level outline',
      cadence: 'Static dataset',
      licence: 'Public domain',
      limitation: 'Generalized at source scale; boundaries may reflect differing interpretations.',
      url: 'https://www.naturalearthdata.com/downloads/50m-cultural-vectors/'
    },
    {
      name: 'Official agency advisory pages',
      status: 'Links only; feeds not connected',
      provider: 'IMD, NDMA, NDRF and INCOIS',
      coverage: 'Agency-defined',
      cadence: 'Refer to the issuing agency',
      licence: 'Each agency’s terms apply',
      limitation: 'No alert text is imported, checked or republished here.',
      url: 'https://mausam.imd.gov.in/'
    }
  ];

  const researchNotes = [
    {
      title: 'Monsoon rainfall',
      question: 'How does rainfall vary across a season and between regions?',
      method: 'Compare dated rainfall observations with a clearly stated baseline and spatial unit. Record the period, accumulation method, missing-data treatment and whether values are observed or forecast.',
      limits: 'A city reading does not represent a basin or district. Seasonal totals can hide short-duration extremes; do not infer impacts from rainfall alone.',
      references: [
        { label: 'India Meteorological Department', url: 'https://mausam.imd.gov.in/' },
        { label: 'NASA GPM precipitation missions', url: 'https://gpm.nasa.gov/data' }
      ]
    },
    {
      title: 'Cyclone observation',
      question: 'What can successive satellite scenes and official bulletins tell us about a storm?',
      method: 'Keep observation acquisition times alongside official track and intensity bulletins. Compare sensors carefully and label estimates, forecasts and confirmed reports as distinct evidence types.',
      limits: 'Cloud scenes and satellite-derived estimates are not a substitute for official warnings. A scene can be older than its display time or miss local conditions.',
      references: [
        { label: 'IMD Regional Specialized Meteorological Centre, New Delhi', url: 'https://rsmcnewdelhi.imd.gov.in/' },
        { label: 'NASA GIBS', url: 'https://earthdata.nasa.gov/data/tools/gibs' }
      ]
    },
    {
      title: 'Flood extent with SAR',
      question: 'Where might radar imagery help compare pre-event and post-event water extent?',
      method: 'Compare Sentinel-1 or other SAR scenes acquired before and after an event, document preprocessing and threshold choices, then validate classifications against independent reference data.',
      limits: 'Radar backscatter is affected by vegetation, buildings, terrain and acquisition geometry. A mapped water extent is an interpretation, not a confirmed impact count.',
      references: [
        { label: 'Copernicus Sentinel-1 mission', url: 'https://sentinels.copernicus.eu/web/sentinel/missions/sentinel-1' },
        { label: 'NRSC / ISRO', url: 'https://www.nrsc.gov.in/' }
      ]
    },
    {
      title: 'Heat and exposure',
      question: 'How can heat observations be compared with locally applicable guidance?',
      method: 'Use quality-controlled station observations, define the time window and local criteria from the responsible authority, and distinguish measured air temperature from satellite land-surface temperature.',
      limits: 'Land-surface temperature is not the temperature people experience. Exposure, humidity, shade and health vulnerability require separate evidence.',
      references: [
        { label: 'India Meteorological Department', url: 'https://mausam.imd.gov.in/' },
        { label: 'National Disaster Management Authority', url: 'https://ndma.gov.in/' }
      ]
    }
  ];

  const projects = [
    {
      name: 'Satellite scene browser',
      state: 'Prototype · imagery requested on demand',
      description: 'Browse selected NASA GIBS layers by region and date. It does not interpret scenes or issue alerts.'
    },
    {
      name: 'Regional signal grid',
      state: 'Illustrative · sample scenarios',
      description: 'A geographic frame for exploring how regional signals might be displayed; no live hazard observations are connected.'
    },
    {
      name: 'Official advisory connector',
      state: 'Concept · not connected',
      description: 'A future adapter could ingest permitted official feeds while preserving issuer, timestamp, validity and source links.'
    },
    {
      name: 'Observation methods notebook',
      state: 'Research outline · no findings published',
      description: 'Document sensor selection, preprocessing, uncertainty, validation references and reproducible analysis steps.'
    }
  ];

  const sampleScenarios = [
    { sev: 'severe', hazard: 'River flood', place: 'Majuli, Assam', desc: 'Sample scenario: a rising Brahmaputra approaches a danger mark, prompting a fictional evacuation-planning view.', source: 'Illustrative scenario', time: 'sample', region: 'Assam' },
    { sev: 'severe', hazard: 'Cyclonic storm', place: 'Ganjam coast, Odisha', desc: 'Sample scenario: a forecast landfall is used to demonstrate how coastal wind information might be presented.', source: 'Illustrative scenario', time: 'sample', region: 'Odisha coast' },
    { sev: 'severe', hazard: 'Shelter activation', place: 'Srikakulam, Andhra Pradesh', desc: 'Sample scenario: response teams and shelter information shown as a prototype workflow.', source: 'Illustrative scenario', time: 'sample', region: 'Andhra coast' },
    { sev: 'warning', hazard: 'Flash flood', place: 'Rudraprayag, Uttarakhand', desc: 'Sample scenario: heavy rainfall and rising river levels near a settlement zone.', source: 'Illustrative scenario', time: 'sample', region: 'Uttarakhand' },
    { sev: 'warning', hazard: 'Landslide risk', place: 'Gangtok district, Sikkim', desc: 'Sample scenario: satellite and ground observations flag a hypothetical slope-instability concern.', source: 'Illustrative scenario', time: 'sample', region: 'Sikkim' },
    { sev: 'watch', hazard: 'Heatwave advisory', place: 'Vidarbha region, Maharashtra', desc: 'Sample scenario: above-normal daytime temperatures used to demonstrate a regional watch.', source: 'Illustrative scenario', time: 'sample', region: 'Vidarbha, Maharashtra' },
    { sev: 'watch', hazard: 'Aftershock advisory', place: 'Chamba, Himachal Pradesh', desc: 'Sample scenario: an earthquake follow-up notice shown as an example of a different hazard type.', source: 'Illustrative scenario', time: 'sample', region: 'Himachal Pradesh' },
    { sev: 'watch', hazard: 'River level watch', place: 'Dibrugarh, Assam', desc: 'Sample scenario: river levels approaching a watch mark before the monsoon peak.', source: 'Illustrative scenario', time: 'sample', region: 'Assam' }
  ];

  const observationProvider = {
    getPreviewUrl({ regionId, layerId, date, width = 1200 }) {
      const region = observationRegions.find(item => item.id === regionId);
      const layer = observationLayers.find(item => item.id === layerId);
      if (!region || !layer) throw new Error('Choose a supported region and imagery layer.');
      if (layer.temporal) {
        const parsedDate = new Date(`${date}T00:00:00Z`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.valueOf()) ||
            parsedDate.toISOString().slice(0, 10) !== date || date > new Date().toISOString().slice(0, 10)) {
          throw new Error('Choose a valid past observation date.');
        }
      }

      const [latMin, lonMin, latMax, lonMax] = region.bbox;
      const height = Math.round(width * (latMax - latMin) / (lonMax - lonMin));
      const params = new URLSearchParams({
        SERVICE: 'WMS',
        REQUEST: 'GetMap',
        VERSION: '1.3.0',
        LAYERS: layer.id,
        STYLES: '',
        FORMAT: 'image/jpeg',
        CRS: 'EPSG:4326',
        BBOX: `${latMin},${lonMin},${latMax},${lonMax}`,
        WIDTH: String(width),
        HEIGHT: String(Math.max(1, height))
      });
      if (layer.temporal) params.set('TIME', date);
      return `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?${params}`;
    }
  };

  const advisoryProvider = {
    async getCurrentAdvisories() {
      return { status: 'not-connected', items: [] };
    }
  };

  const scenarioProvider = {
    getExamples() {
      return sampleScenarios.map(scenario => ({ ...scenario }));
    }
  };

  const weatherProvider = {
    async getCurrentConditions(cities) {
      const params = new URLSearchParams({
        latitude: cities.map(city => city.lat).join(','),
        longitude: cities.map(city => city.lon).join(','),
        current: 'temperature_2m,weather_code,wind_speed_10m,precipitation',
        timezone: 'auto'
      });
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
      if (!response.ok) throw new Error(`Weather source returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data) || data.length !== cities.length) {
        throw new Error('Weather source returned an unexpected locations response');
      }
      return cities.map((city, index) => {
        const current = data[index]?.current;
        return { city, current: current && typeof current.temperature_2m === 'number' ? current : null };
      });
    }
  };

  return Object.freeze({
    observationRegions,
    observationLayers,
    advisoryDirectory,
    datasets,
    researchNotes,
    projects,
    providers: Object.freeze({
      observations: observationProvider,
      advisories: advisoryProvider,
      scenarios: scenarioProvider,
      weather: weatherProvider
    })
  });
})();
