/* Minimal globe.gl usage (works from simple static hosting) */
const globe = new Globe(document.getElementById('globeViz'))
  .globeImageUrl('//unpkg.com/three-globe/example/img/earth-night.jpg')
  .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
  .pointOfView({ lat: 20, lng: 0, altitude: 2 }, 0);

/* Auto-rotate the globe */
globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.35;

/* sample points */
const sampleData = [
  { lat: 37.7749, lng: -122.4194, size: 0.6, color: 'red' },    // San Francisco
  { lat: -33.8688, lng: 151.2093,  size: 0.7, color: 'yellow' } // Sydney
];

globe
  .pointsData(sampleData)
  .pointAltitude('size')
  .pointColor('color')
  .pointRadius(0.02);