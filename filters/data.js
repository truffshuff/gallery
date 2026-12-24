// An invented library: about 60 trips and ordinary weeks, so people, places, cameras and years depend on each other the way they do in a real one.
const SCENES = {
  p1011: ['lake', 'boat', 'mountains'], p1025: ['dog', 'forest'], p1035: ['waterfall', 'rainbow'], p1039: ['waterfall', 'forest'], p1043: ['mountains', 'forest', 'lake'], p106: ['flowers', 'spring'], p1062: ['dog'], p1069: ['aquarium'],
  p1080: ['food', 'market'], p128: ['lake', 'mountains', 'sunset'], p129: ['sunset', 'park'], p164: ['old town', 'boat'], p169: ['dog', 'park'], p177: ['hiking', 'mountains'], p212: ['old town', 'bicycle'], p225: ['food', 'home'],
  p237: ['dog', 'home'], p238: ['skyline', 'black and white'], p247: ['desert'], p274: ['night', 'skyline'], p29: ['mountains', 'snow', 'hiking'], p292: ['food', 'home'], p390: ['sunset', 'friends', 'lake'], p401: ['balloon', 'festival'],
  p429: ['food', 'home'], p433: ['wildlife'], p488: ['food', 'home'], p49: ['old town', 'sea'], p512: ['hot spring'], p517: ['garden', 'spring'], p57: ['street'], p659: ['dog', 'forest'],
  p660: ['festival', 'night'], p669: ['autumn', 'portrait'], p883: ['lake', 'portrait'], p903: ['night', 'stars'], p929: ['fog', 'mountains'], p961: ['mountains', 'snow'],
};
const DOGS = ['Milo', 'Pepper'];
const PEOPLE = ['Anna', 'Ben', 'Clara', 'David', 'Elif', 'Finn', 'Grace', 'Hugo', 'Ines', 'Jonas', 'Kai', 'Lena', 'Milo', 'Nora', 'Oskar', 'Pepper', 'Priya', 'Rosa', 'Theo', 'Yuki'];
// country, city, its own scenes
const PLACES = {
  berlin: ['Germany', 'Berlin', 'p225 p237 p292 p429 p488 p212 p106 p129 p169 p1062 p669 p660'], hamburg: ['Germany', 'Hamburg', 'p164 p212 p390 p1080'], munich: ['Germany', 'Munich', 'p128 p106 p390 p1080 p669'],
  reyk: ['Iceland', 'Reykjavík', 'p903 p669 p929 p1035'], grind: ['Iceland', 'Grindavík', 'p512 p929 p1035'], skogar: ['Iceland', 'Skógar', 'p1035 p1039 p177 p929'],
  colmar: ['France', 'Colmar', 'p164 p212 p1080 p106'], paris: ['France', 'Paris', 'p212 p57 p129 p488'],
  nyc: ['United States', 'New York', 'p238 p274 p57 p129'], yose: ['United States', 'Yosemite Valley', 'p1043 p1039 p433 p177 p903'], mont: ['United States', 'Monterey', 'p1069 p129 p390'],
  zerm: ['Switzerland', 'Zermatt', 'p961 p29 p177 p883 p177'], luz: ['Switzerland', 'Lucerne', 'p128 p164 p1011 p883'],
  oia: ['Greece', 'Oia', 'p49 p517 p390 p488'], athens: ['Greece', 'Athens', 'p57 p517 p106'],
  valencia: ['Spain', 'Valencia', 'p517 p1080 p212 p390'], banff: ['Canada', 'Banff', 'p1011 p1043 p433 p883 p659'], yulara: ['Australia', 'Yulara', 'p247 p903 p177'],
  namche: ['Nepal', 'Namche Bazaar', 'p29 p177 p961'], bergen: ['Norway', 'Bergen', 'p929 p164 p883 p1039'], capp: ['Türkiye', 'Göreme', 'p401 p177 p247'], kyoto: ['Japan', 'Kyoto', 'p225 p106 p129 p929'], tokyo: ['Japan', 'Tokyo', 'p274 p57 p488 p1069'],
};
const CAMS = {
  nikon: ['Nikon', 'D5600', ['18-55mm', '35mm f/1.8'], 'DSC_'], canon: ['Canon', 'EOS R6', ['24-105mm f/4', '50mm f/1.8', '100-500mm'], 'IMG_'], fuji: ['Fujifilm', 'X-T4', ['23mm f/2', '56mm f/1.2'], 'DSCF'], sony: ['Sony', 'A7 III', ['24-70mm f/2.8', '85mm f/1.8'], 'DSC0'],
  ip6: ['Apple', 'iPhone 6s', ['iPhone back camera'], 'IMG_'], ip12: ['Apple', 'iPhone 12', ['iPhone back camera', 'iPhone ultra wide'], 'IMG_'], ip15: ['Apple', 'iPhone 15 Pro', ['iPhone back camera', 'iPhone ultra wide', 'iPhone telephoto'], 'IMG_'], pixel: ['Google', 'Pixel 8', ['Pixel main camera'], 'PXL_'], dji: ['DJI', 'Mini 3', ['Mini 3 camera'], 'DJI_'],
};
// year-month, place, who was there, cameras, photos, album
const EVENTS = `2012-07 colmar Anna,Ben nikon 14 Alsace
2013-05 berlin Anna,Ben nikon 9 -
2013-09 munich Anna,Ben,Clara nikon 12 -
2014-06 athens Anna,Ben nikon 16 Greece 2014
2014-12 berlin Anna,Ben,Grace,Hugo nikon 8 Christmas
2015-04 paris Anna,Ben nikon,ip6 14 -
2015-08 bergen Ben,David nikon 18 Norway
2016-03 berlin Anna,Ben,Milo ip6 14 -
2016-07 valencia Anna,Ben,Clara,Ines ip6,nikon 20 Spain with Ines
2016-12 berlin Anna,Ben,Grace,Hugo,Milo ip6 10 Christmas
2017-05 hamburg Clara,Jonas ip6 12 -
2017-08 yose Ben,David canon,ip6 26 California
2017-08 mont Ben,David canon,ip6 12 California
2018-02 berlin Anna,Milo ip6 11 -
2018-06 luz Anna,Ben,Milo canon 18 Switzerland
2018-10 nyc Clara,Jonas ip6,fuji 22 New York
2019-03 berlin Anna,Ben,Lena,Milo canon,ip6 20 Lena
2019-07 colmar Anna,Ben,Lena,Milo canon 16 -
2019-09 zerm Ben,David canon 24 Matterhorn
2020-04 berlin Anna,Ben,Lena,Milo canon 26 -
2020-07 munich Anna,Ben,Lena,Milo canon,fuji 18 -
2020-10 berlin Anna,Lena,Milo fuji 14 Lena
2021-02 berlin Anna,Ben,Lena,Milo ip12 16 Lena
2021-06 hamburg Anna,Ben,Lena,Clara,Jonas ip12,fuji 22 -
2021-08 skogar Ben,David,Elif canon,dji 28 Iceland
2021-08 grind Ben,David,Elif canon 14 Iceland
2021-08 reyk Ben,David,Elif canon,dji 12 Iceland
2021-12 berlin Anna,Ben,Grace,Hugo,Lena,Milo ip12 12 Christmas
2022-05 capp Clara,Jonas,Priya sony 22 Cappadocia
2022-07 oia Anna,Ben,Lena,Finn canon,ip12 30 Greece 2022
2022-10 berlin Anna,Lena,Finn,Milo ip12 16 -
2022-12 berlin Anna,Ben,Grace,Hugo,Lena,Finn ip12 14 Christmas
2023-03 kyoto Clara,Yuki,Priya sony 32 Japan
2023-03 tokyo Clara,Yuki,Priya sony 26 Japan
2023-06 berlin Anna,Ben,Lena,Finn,Pepper ip12,canon 24 -
2023-08 bergen Ben,Elif,Oskar canon,dji 24 Norway
2023-11 berlin Lena,Finn,Pepper ip12 12 Lena
2024-01 zerm Ben,David,Oskar canon,dji 26 Matterhorn
2024-04 paris Anna,Nora sony,ip15 22 -
2024-05 berlin Anna,Ben,Lena,Finn,Pepper ip15 28 -
2024-07 banff Anna,Ben,Lena,Finn,Pepper canon,ip15,dji 46 Canada
2024-09 valencia Ines,Theo,Clara pixel,sony 24 Spain with Ines
2024-10 namche David,Oskar sony 28 Nepal
2024-12 berlin Anna,Ben,Grace,Hugo,Lena,Finn,Pepper ip15 20 Christmas
2025-02 berlin Lena,Finn,Pepper ip15 24 -
2025-04 colmar Anna,Grace,Hugo ip15,fuji 26 Alsace
2025-05 skogar Anna,Ben,Lena,Finn canon,ip15,dji 34 Iceland again
2025-05 grind Anna,Ben,Lena,Finn canon,ip15 22 Iceland again
2025-05 reyk Anna,Ben,Lena,Finn canon,ip15 18 Iceland again
2025-07 yulara Clara,Yuki,Theo sony,pixel 26 Australia
2025-08 luz Anna,Ben,Lena,Finn,Pepper ip15,canon 32 Switzerland
2025-09 nyc Nora,Rosa,Kai pixel,fuji 34 New York
2025-10 berlin Anna,Ben,Lena,Finn,Pepper ip15 30 -
2025-12 berlin Anna,Ben,Grace,Hugo,Lena,Finn,Pepper ip15 24 Christmas
2026-02 berlin Lena,Finn,Pepper ip15,canon 26 Lena
2026-04 kyoto Clara,Yuki,Kai sony,pixel 34 Japan
2026-06 oia Anna,Ben,Lena,Finn,Rosa canon,ip15 36 Greece 2026
2026-08 yose Ben,Elif,Oskar canon,dji 32 California
2026-10 hamburg Anna,Clara,Jonas,Rosa ip15,fuji 24 -
2026-12 berlin Anna,Ben,Grace,Hugo,Lena,Finn,Pepper ip15 18 Christmas`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SIGNS = { p274: 'BROADWAY', p57: 'ONE WAY', p212: 'PARKING', p1080: 'FRESH', p225: 'TEA', p164: 'HOTEL' };
const LIB = (() => {
  let s = 20261224; const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff), any = (a) => a[Math.floor(rnd() * a.length)];
  const out = []; let id = 0;
  for (const line of EVENTS.split('\n')) {
    const m = line.match(/^(\S+) (\S+) (\S+) (\S+) (\d+) (.+)$/), [, ym, pl, who, cams, n, album] = m, [country, city, sc] = PLACES[pl], scenes = sc.split(' '), group = who.split(',');
    for (let i = 0; i < +n; i++) {
      const img = any(scenes), tags = SCENES[img], cam = CAMS[any(cams.split(','))], dog = tags.includes('dog');
      let people = dog ? group.filter((x) => DOGS.includes(x)) : group.filter((x) => rnd() < (DOGS.includes(x) ? .12 : .4));
      if (dog && rnd() < .3) people = [...people, any(group.filter((x) => !DOGS.includes(x)))];
      if (cam[0] === 'DJI') people = [];
      const r = rnd(), day = 1 + Math.floor(rnd() * 27), num = 1000 + ((id * 37) % 8999);
      out.push({
        id: id++, img, y: ym.slice(0, 4), ym, day, country, city, people: [...new Set(people)], make: cam[0], model: cam[1], lens: any(cam[2]), tags: rnd() < .72 ? tags : [],
        rating: r > .93 ? 5 : r > .82 ? 4 : r > .7 ? 3 : r > .66 ? 2 : r > .645 ? 1 : 0, kind: rnd() < (cam[0] === 'DJI' ? .4 : .08) ? 'Videos' : 'Photos', fav: r > .9 || rnd() < .04,
        album: album === '-' || rnd() < .15 ? '' : album, src: rnd() < .3 && +ym.slice(0, 4) > 2020 ? 'Spaces' : 'Personal', shape: rnd() < .62 ? 'Landscape' : rnd() < .8 ? 'Portrait' : 'Square',
        file: cam[3] + num + (cam[0] === 'Apple' ? '.HEIC' : '.JPG'), desc: rnd() < .1 ? `${city}, ${tags[0]}` : '', ocr: SIGNS[img] || '',
      });
    }
  }
  return out.sort((a, b) => b.ym.localeCompare(a.ym) || b.day - a.day);
})();
