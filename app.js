// ----------------------------------------------------
// 1. MAP IMAGE OVERLAY (GEOGRAPHIC BOUNDS)
// ----------------------------------------------------
const topLeft     = L.latLng(-40.990368, 147.391944);
const bottomRight = L.latLng(-41.002389, 147.390515);
const imageBounds = L.latLngBounds(topLeft, bottomRight);

const map = L.map('map', {
  center: imageBounds.getCenter(),
  zoom: 17,
  minZoom: 15,
  maxZoom: 20
});

L.imageOverlay('img/bridport-park-map.png', imageBounds).addTo(map);
map.fitBounds(imageBounds);

// ----------------------------------------------------
// 2. KEY LOCATIONS
// ----------------------------------------------------
const office = {
  id: 'office',
  name: 'Reception / Main Office',
  coord: [-40.999780, 147.392550]
};

// ----------------------------------------------------
// 3. ROUTES (ROAD-HUGGING)
// ----------------------------------------------------
const routeEntrance2 = [
  [-40.999780,147.392550],
  [-40.999350,147.392300],
  [-40.998900,147.391950],
  [-40.998450,147.391600],
  [-40.998050,147.391200],
  [-40.997750,147.390900],
  [-40.997547,147.390458]
];

const routeEntrance3 = [
  [-40.999780,147.392550],
  [-40.999350,147.392300],
  [-40.998900,147.391950],
  [-40.998450,147.391600],
  [-40.998050,147.391200],
  [-40.997600,147.390900],
  [-40.997050,147.390450],
  [-40.996600,147.390000],
  [-40.996317,147.389594]
];

const routeEntrance4 = [
  [-40.999780,147.392550],
  [-40.999350,147.392300],
  [-40.998900,147.391950],
  [-40.998450,147.391600],
  [-40.998050,147.391200],
  [-40.997600,147.390900],
  [-40.997050,147.390450],
  [-40.996400,147.389950],
  [-40.995900,147.389700],
  [-40.995350,147.389550],
  [-40.994842,147.389444]
];

const routeEntrance5 = [
  [-40.999780,147.392550],
  [-40.999350,147.392300],
  [-40.998900,147.391950],
  [-40.998450,147.391600],
  [-40.998050,147.391200],
  [-40.997600,147.390900],
  [-40.997050,147.390450],
  [-40.996400,147.389950],
  [-40.995900,147.389700],
  [-40.995350,147.389550],
  [-40.994700,147.389450],
  [-40.993900,147.389350],
  [-40.992900,147.389250],
  [-40.991797,147.389106]
];

const routeEntrance6 = [
  [-40.999780,147.392550],
  [-40.999350,147.392300],
  [-40.998900,147.391950],
  [-40.998450,147.391600],
  [-40.998050,147.391200],
  [-40.997600,147.390900],
  [-40.997200,147.390700],
  [-40.996700,147.390300],
  [-40.996100,147.389900],
  [-40.995300,147.389650],
  [-40.994400,147.389550],
  [-40.993300,147.389500],
  [-40.992300,147.389450],
  [-40.991500,147.389450],
  [-40.990953,147.389372]
];

// ----------------------------------------------------
// 4. SITE DEFINITIONS
// ----------------------------------------------------
const sites = [
  {
    id: 'entrance2',
    name: 'Entrance 2',
    coord: [-40.997547,147.390458],
    path: routeEntrance2,
    textDirections: [
      'Start at Reception.',
      'Follow the internal road north‑west.',
      'Continue past the central amenities.',
      'Stay on the road as it curves left.',
      'Entrance 2 is on your left.'
    ]
  },
  {
    id: 'entrance3',
    name: 'Entrance 3',
    coord: [-40.996317,147.389594],
    path: routeEntrance3,
    textDirections: [
      'Start at Reception.',
      'Head north‑west through the park.',
      'Follow the road toward the beachfront.',
      'Entrance 3 is ahead near the beachfront sites.'
    ]
  },
  {
    id: 'entrance4',
    name: 'Entrance 4',
    coord: [-40.994842,147.389444],
    path: routeEntrance4,
    textDirections: [
      'Start at Reception.',
      'Follow the internal road north‑west.',
      'Continue along the beachfront road.',
      'Entrance 4 is on the right.'
    ]
  },
  {
    id: 'entrance5',
    name: 'Entrance 5',
    coord: [-40.991797,147.389106],
    path: routeEntrance5,
    textDirections: [
      'Start at Reception.',
      'Follow the beachfront road north.',
      'Continue past the upper beachfront sites.',
      'Entrance 5 is ahead.'
    ]
  },
  {
    id: 'entrance6',
    name: 'Entrance 6',
    coord: [-40.990953,147.389372],
    path: routeEntrance6,
    textDirections: [
      'Start at Reception.',
      'Follow the internal road north‑west.',
      'Take the inland branch at the mid‑park junction.',
      'Entrance 6 is at the northern boundary.'
    ]
  }
];

// ----------------------------------------------------
// 5. MARKERS
// ----------------------------------------------------
L.circleMarker(office.coord, {
  radius: 8,
  color: '#004aad',
  fillColor: '#fff',
  fillOpacity: 1,
  weight: 3
}).addTo(map).bindTooltip(office.name, { permanent: true });

const siteMarkers = {};
sites.forEach(site => {
  const marker = L.circleMarker(site.coord, {
    radius: 7,
    color: '#ff7a00',
    fillColor: '#fff',
    fillOpacity: 1,
    weight: 3
  }).addTo(map).bindTooltip(site.name);

  marker.on('click', () => focusSite(site.id));
  siteMarkers[site.id] = marker;
});

// ----------------------------------------------------
// 6. ROUTE DRAWING
// ----------------------------------------------------
let activeRouteLayer = null;

function focusSite(id) {
  const site = sites.find(s => s.id === id);
  if (!site) return;

  if (activeRouteLayer) {
    map.removeLayer(activeRouteLayer);
  }

  activeRouteLayer = L.polyline(site.path, {
    color: '#0078ff',
    weight: 5,
    opacity: 0.9
  }).addTo(map);

  map.fitBounds(activeRouteLayer.getBounds(), { padding: [40, 40] });

  document.getElementById('current-site').textContent = site.name;
  document.getElementById('directions').textContent =
    site.textDirections.map((s, i) => `${i + 1}. ${s}`).join('\n');
}

// ----------------------------------------------------
// 7. SIDEBAR LIST
// ----------------------------------------------------
const list = document.getElementById('site-list');
sites.forEach(site => {
  const li = document.createElement('li');
  li.textContent = site.name;
  li.onclick = () => focusSite(site.id);
  list.appendChild(li);
});
