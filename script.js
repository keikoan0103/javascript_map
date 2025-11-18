// JavaScript
console.log('Hello world!');

const map = L.map('map').setView([33.66031755954206, 130.44431083094696], 15);

//L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//}).addTo(map);

L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png', {attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>',}).addTo(map);


//アイコン
//const whiteIcon = L.icon({
  //iconUrl: 'images/ico.png',
  //hadowUrl: 'images/ico_shadow.png',

//iconSize:     [40, 40], // size of the icon
//shadowSize:   [40, 40], // size of the shadow
//iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
//shadowAnchor: [20, 40],  // the same for the shadow
//popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
//);

//L.marker([33.66031755954206, 130.44431083094696], { icon: whiteIcon }).addTo(map).bindPopup('こんにちは！').openPopup();


//複数アイコンをまとめて定義
const circleIcon = L.Icon.extend({
  options: {
    shadowUrl: 'images/ico_shadow.png',
    iconSize: [40, 40],
    shadowSize: [40, 40],
    iconAnchor: [20, 40],
    shadowAnchor: [20, 40],
    popupAnchor: [0, -42]
  }
});

const whiteIcon = new circleIcon({ iconUrl: 'images/ico.png' }),
  pinkIcon = new circleIcon({ iconUrl: 'images/ico_pink.png' }),
  yellowIcon = new circleIcon({ iconUrl: 'images/ico_yellow.png' });

L.marker([33.66031755954206, 130.44431083094696], { icon: whiteIcon }).addTo(map).bindPopup('こんにちは！');
L.marker([33.65007702910026, 130.44021619733013], { icon: pinkIcon }).addTo(map).bindPopup('こんにちは！');
L.marker([33.67526585625715, 130.4413919174521], { icon: yellowIcon }).addTo(map).bindPopup('こんにちは！');

