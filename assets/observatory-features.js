window.ObservatoryFeatures = (() => {
  const data = window.ObservatoryData;

  function makeLink(label, url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    return link;
  }

  function renderAdvisories() {
    const directory = document.getElementById('advisoryDirectory');
    const status = document.getElementById('advisoryStatus');
    data.providers.advisories.getCurrentAdvisories().then(result => {
      status.textContent = result.status === 'not-connected'
        ? 'No official feeds are connected. These links open the issuing agencies’ own pages.'
        : 'Agency feed status returned; no advisory content is displayed in this prototype.';
    }, () => {
      status.textContent = 'Advisory connection unavailable. Use the issuing agency’s website directly.';
    });

    data.advisoryDirectory.forEach(source => {
      const card = document.createElement('article');
      card.className = 'src-card';
      const name = document.createElement('span');
      name.className = 'feature-tag';
      name.textContent = source.shortName;
      const heading = document.createElement('h3');
      heading.textContent = source.name;
      const description = document.createElement('p');
      description.textContent = source.scope;
      const state = document.createElement('div');
      state.className = 'src-stat';
      state.textContent = 'Direct agency link · no feed connected';
      const link = makeLink('Open official website ↗', source.url);
      link.className = 'source-link';
      card.append(name, heading, description, state, link);
      directory.appendChild(card);
    });
  }

  function renderCatalogue() {
    const container = document.getElementById('dataCatalogue');
    data.datasets.forEach(dataset => {
      const card = document.createElement('article');
      card.className = 'catalog-card';
      const state = document.createElement('span');
      state.className = 'feature-tag';
      state.textContent = dataset.status;
      const heading = document.createElement('h3');
      heading.textContent = dataset.name;
      const metadata = document.createElement('dl');
      metadata.className = 'catalog-meta';
      [
        ['Provider', dataset.provider],
        ['Coverage', dataset.coverage],
        ['Update', dataset.cadence],
        ['Licence', dataset.licence],
        ['Limits', dataset.limitation]
      ].forEach(([label, value]) => {
        const term = document.createElement('dt');
        term.textContent = label;
        const detail = document.createElement('dd');
        detail.textContent = value;
        metadata.append(term, detail);
      });
      card.append(state, heading, metadata, makeLink('Provider information ↗', dataset.url));
      container.appendChild(card);
    });
  }

  function renderResearch() {
    const container = document.getElementById('researchNotes');
    data.researchNotes.forEach(note => {
      const card = document.createElement('article');
      card.className = 'research-card';
      const heading = document.createElement('h3');
      heading.textContent = note.title;
      const question = document.createElement('p');
      question.textContent = note.question;
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Method, limitations and references';
      const method = document.createElement('p');
      method.textContent = `Method: ${note.method}`;
      const limits = document.createElement('p');
      limits.textContent = `Limitations: ${note.limits}`;
      const references = document.createElement('ul');
      note.references.forEach(reference => {
        const item = document.createElement('li');
        item.append(makeLink(reference.label, reference.url));
        references.appendChild(item);
      });
      details.append(summary, method, limits, references);
      card.append(heading, question, details);
      container.appendChild(card);
    });
  }

  function renderProjects() {
    const container = document.getElementById('projectRegister');
    data.projects.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card';
      const state = document.createElement('div');
      state.className = 'project-state';
      state.textContent = project.state;
      const heading = document.createElement('h3');
      heading.textContent = project.name;
      const description = document.createElement('p');
      description.textContent = project.description;
      card.append(state, heading, description);
      container.appendChild(card);
    });
  }

  function setupObservationExplorer() {
    const layerSelect = document.getElementById('observationLayer');
    const dateInput = document.getElementById('observationDate');
    const dateLabel = document.getElementById('observationDateLabel');
    const regionSelect = document.getElementById('observationRegion');
    const loadButton = document.getElementById('loadObservation');
    const status = document.getElementById('observationStatus');
    const image = document.getElementById('observationImage');
    const attribution = document.getElementById('observationAttribution');
    dateInput.max = new Date().toISOString().slice(0, 10);

    data.observationLayers.forEach(layer => {
      const option = document.createElement('option');
      option.value = layer.id;
      option.textContent = layer.name;
      layerSelect.appendChild(option);
    });

    function updateDateAvailability() {
      const layer = data.observationLayers.find(item => item.id === layerSelect.value);
      dateInput.disabled = !layer?.temporal;
      dateLabel.firstChild.textContent = layer?.temporal ? 'Observation date' : 'Static layer date';
      if (!layer?.temporal) {
        status.textContent = 'This shaded-relief layer is static context; no observation date applies.';
      }
    }

    layerSelect.addEventListener('change', updateDateAvailability);
    updateDateAvailability();

    loadButton.addEventListener('click', () => {
      const layer = data.observationLayers.find(item => item.id === layerSelect.value);
      const region = data.observationRegions.find(item => item.id === regionSelect.value);
      if (!layer || !region) {
        status.textContent = 'Choose a supported region and imagery layer.';
        return;
      }
      if (layer.temporal && (!dateInput.value || dateInput.value > dateInput.max)) {
        status.textContent = 'Choose a valid date that is not in the future.';
        return;
      }

      let url;
      try {
        url = data.providers.observations.getPreviewUrl({
          regionId: region.id,
          layerId: layer.id,
          date: dateInput.value
        });
      } catch (error) {
        status.textContent = error.message;
        return;
      }

      image.hidden = true;
      status.hidden = false;
      image.alt = `${layer.name} for ${region.name}${layer.temporal ? ` on ${dateInput.value}` : ''}. NASA EOSDIS GIBS imagery.`;
      status.textContent = 'Requesting scene from NASA EOSDIS GIBS…';
      attribution.textContent = `${layer.attribution} · Region: ${region.name}${layer.temporal ? ` · Date requested: ${dateInput.value}` : ''}.`;
      image.onload = () => {
        image.hidden = false;
        status.hidden = true;
        status.textContent = 'Scene loaded from NASA EOSDIS GIBS. Check the image date and sensor before interpretation.';
      };
      image.onerror = () => {
        image.hidden = true;
        status.hidden = false;
        status.textContent = 'Scene unavailable from NASA GIBS. Try another date or region; no substitute image is shown.';
      };
      image.src = url;
    });
  }

  function init() {
    renderAdvisories();
    renderCatalogue();
    renderResearch();
    renderProjects();
    setupObservationExplorer();
  }

  return Object.freeze({ init });
})();
