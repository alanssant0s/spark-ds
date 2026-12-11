import type { LngLat } from "@/screens/plugins/parts/maps/geo";

/**
 * Contornos simplificados à mão (lng, lat). São uma aproximação estilizada
 * para o demo, não dados cartográficos.
 */
export type Region = { id: string; name: string; ring: readonly LngLat[] };

export type CityMarker = { id: string; name: string; position: LngLat };

export type VectorMapSpec = {
  id: string;
  title: string;
  description: string;
  regions: Region[];
  markers: CityMarker[];
  /** Pontos que definem o enquadramento (retângulo). */
  bounds: LngLat[];
  /** Corrige a largura pela latitude (mapas regionais); `false` = mapa-múndi. */
  correctAspect: boolean;
  /** Pares de ids de marcadores ligados por linhas (rotas). */
  routes?: [string, string][];
};

export const VECTOR_MAP_HEIGHT_PX = 360;

const r = (id: string, name: string, ring: readonly LngLat[]): Region => ({ id, name, ring });
const c = (id: string, name: string, lng: number, lat: number): CityMarker => ({ id, name, position: [lng, lat] });

const WORLD_REGIONS: Region[] = [
  r("north-america", "North America", [[-168,66],[-156,71],[-140,69.5],[-115,68],[-95,72],[-82,69],[-80,63],[-90,64],[-94,58],[-82,53],[-78,58],[-65,60],[-56,52],[-66,44],[-76,36],[-81,31],[-80,26],[-84,30],[-90,30],[-97,27],[-97,22],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-79,9],[-85,10],[-92,14],[-105,20],[-110,23.5],[-115,30],[-117,32.5],[-122,37],[-124.5,41],[-124.5,48],[-130,54],[-140,60],[-150,60],[-158,56],[-166,54],[-158,59],[-165,62]]),
  r("greenland", "Greenland", [[-73,78],[-60,82],[-30,83.5],[-18,80],[-20,70],[-30,68],[-43,60],[-52,64],[-55,70],[-68,76]]),
  r("south-america", "South America", [[-80,8],[-72,12],[-62,10.5],[-52,5],[-50,0],[-44,-2.5],[-35,-5],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-63,-41],[-65,-47],[-69,-52],[-72,-54],[-74,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,-1],[-77,4]]),
  r("eurasia", "Europe & Asia", [[-9,37],[-9,43.5],[-1.5,46],[-4.5,48.5],[2,51],[8,54],[8,57],[10.5,57.5],[10,54.5],[14,54],[21,55],[21,60],[25,60],[30,60],[22,65.5],[18,63],[16,57],[11,59],[5,59],[5,62],[14,67],[25,71],[40,68],[44,68.5],[60,69.5],[70,73],[80,73.5],[100,77.5],[113,73.7],[140,72.5],[160,69.7],[180,68.5],[180,65],[170,60],[162,57],[156,51],[160,61],[142,59],[136,54],[141,53],[135,44],[129,42],[126,38],[129,35],[126,34.5],[122,40],[120,37],[122,30],[119,25],[110,21],[106,20],[108,15],[109,11],[105,9],[101,13],[100,8],[103,1.5],[98,8],[98,16],[94,17],[92,22],[88,22],[80,15],[77.5,8],[73,17],[72.5,21],[67,24.5],[61,25],[57,26],[56,27],[52,28],[48,30],[50,26],[56,24],[59,22],[55,17],[44,12.5],[43,16],[39,21.5],[35,28],[34.5,31],[36,36.5],[30,36.5],[27,37],[26,40.5],[29,41.2],[35,42],[41.5,41.5],[38,45],[34,46],[31,46.5],[28.5,43.5],[24,40],[23,36.5],[20,40],[19,42.5],[13.5,45.5],[12.5,44],[18.5,40],[16,38],[12,41.5],[8.5,44.4],[3,43.2],[-1.8,36.5]]),
  r("africa", "Africa", [[-17,21],[-16,28],[-9.5,32],[-6,35.8],[10,37],[11,33],[20,31],[32,31.3],[34,28],[38,22],[43,12],[51,12],[48,5],[40,-3],[39,-9],[40.5,-15],[35,-24],[32,-29],[27,-34],[20,-35],[17,-30],[12,-18],[13.5,-12],[9,-1],[9.5,4],[4,6],[-8,4.5],[-13,8],[-17,14.5]]),
  r("australia", "Australia", [[114,-22],[122,-18],[130,-12],[136,-12],[137,-16],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[135,-35],[130,-32],[116,-35],[114,-26]]),
  r("united-kingdom", "United Kingdom", [[-5,50],[1.5,51],[2,53],[-2,57.5],[-5,58.5],[-6,56],[-3,54.5],[-5,52]]),
  r("japan", "Japan", [[130,31],[135,34],[140,36],[142,40],[141,45],[139,38],[135,36],[131,34]]),
  r("madagascar", "Madagascar", [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]]),
];

const WORLD_BOUNDS: LngLat[] = [[-180, 84], [180, -58]];

const WORLD_CITIES: CityMarker[] = [
  c("new-york", "New York", -74, 40.7),
  c("sao-paulo", "São Paulo", -46.6, -23.5),
  c("london", "London", -0.1, 51.5),
  c("cairo", "Cairo", 31.2, 30),
  c("moscow", "Moscow", 37.6, 55.8),
  c("mumbai", "Mumbai", 72.9, 19.1),
  c("tokyo", "Tokyo", 139.7, 35.7),
  c("sydney", "Sydney", 151.2, -33.9),
];

export const VECTOR_MAPS: VectorMapSpec[] = [
  {
    id: "world-markers",
    title: "World Vector Map",
    description: "A global map showing countries with interactive markers.",
    regions: WORLD_REGIONS,
    markers: WORLD_CITIES,
    bounds: WORLD_BOUNDS,
    correctAspect: false,
  },
  {
    id: "world-routes",
    title: "World Vector Map",
    description: "Live dynamic vector representation of the world with real-time features.",
    regions: WORLD_REGIONS,
    markers: WORLD_CITIES,
    bounds: WORLD_BOUNDS,
    correctAspect: false,
    routes: [["new-york", "london"], ["london", "moscow"], ["moscow", "tokyo"], ["mumbai", "sydney"], ["london", "cairo"], ["new-york", "sao-paulo"]],
  },
  {
    id: "india",
    title: "India Vector Map",
    description: "Interactive vector map of the United States with state-level details.",
    regions: [r("india", "India", [[68.2,23.7],[71,24.3],[70,28],[72.5,32],[74.5,34.5],[77,35.5],[79.5,32.5],[81,30],[84,28.5],[88,27.5],[89.5,26.5],[92,27],[96,28.5],[95.5,26],[93.5,24],[92.3,22.5],[90.5,22.3],[88.8,21.8],[86.5,20],[84.5,18],[82,16],[80.3,13.5],[80,10.5],[78.2,8.5],[77,8.2],[76.2,10],[75,12.5],[74,15.5],[73,18.5],[72.7,21],[70.5,20.8],[69,22.3]])],
    markers: [c("delhi", "Delhi", 77.2, 28.6), c("mumbai", "Mumbai", 72.9, 19.1), c("bengaluru", "Bengaluru", 77.6, 13), c("kolkata", "Kolkata", 88.4, 22.6), c("chennai", "Chennai", 80.3, 13.1)],
    bounds: [[68, 36], [97, 8]],
    correctAspect: true,
  },
  {
    id: "canada",
    title: "Canada Vector Map",
    description: "Detailed vector map of India with region highlights.",
    regions: [r("canada", "Canada", [[-141,69.6],[-130,70],[-115,69],[-100,68],[-95,71.5],[-85,69.5],[-81,67],[-87,64],[-94,61],[-93,58.5],[-86,55.8],[-82,52.5],[-79,51.3],[-79,54.5],[-77,60],[-71,61],[-65,60.3],[-61,56],[-56,52],[-60,48],[-65,49.2],[-64,45.5],[-67,45],[-70,45.5],[-74.5,45],[-79,43.5],[-82.5,42.2],[-83,45.5],[-88,48.2],[-95,49],[-123,49],[-125,50],[-130,54.5],[-133,57],[-137,59],[-141,60]])],
    markers: [c("ottawa", "Ottawa", -75.7, 45.4), c("toronto", "Toronto", -79.4, 43.7), c("vancouver", "Vancouver", -123.1, 49.3), c("calgary", "Calgary", -114.1, 51), c("montreal", "Montréal", -73.6, 45.5)],
    bounds: [[-141, 72], [-56, 42]],
    correctAspect: true,
  },
  {
    id: "russia",
    title: "Russia Vector Map",
    description: "Vector visualization of Iraq highlighting provinces and regions.",
    regions: [r("russia", "Russia", [[28,69.5],[33,69.3],[41,67],[44,68.5],[54,68.5],[60,69.5],[68,68.5],[72,72.5],[80,73.5],[90,75.5],[105,77.5],[113,73.7],[128,73],[140,72.5],[150,71.5],[160,69.7],[170,70],[180,68.5],[180,65],[177,62],[163,60],[162,57],[156,51],[156,57],[160,61],[150,59.5],[142,59],[136,54.5],[141,53],[140,48],[133,43],[131,42.5],[130,43],[134,47],[131,48],[127,50],[120,53],[117,49.5],[108,50],[98,50.5],[88,49.5],[80,51],[70,55],[61,54.5],[55,51],[48,48],[47,43],[40,43.5],[37.5,45],[38,47],[40,50],[35,52],[32,53],[31,56],[28,56.5],[27.8,59.5],[30,61],[30,64],[29,67]])],
    markers: [c("moscow", "Moscow", 37.6, 55.8), c("saint-petersburg", "Saint Petersburg", 30.3, 59.9), c("yekaterinburg", "Yekaterinburg", 60.6, 56.8), c("novosibirsk", "Novosibirsk", 82.9, 55), c("vladivostok", "Vladivostok", 131.9, 43.1)],
    bounds: [[27, 78], [180, 41]],
    correctAspect: true,
  },
  {
    id: "usa",
    title: "US Vector Map",
    description: "Geographical map of Spain with region-based interaction.",
    regions: [r("usa", "United States", [[-124.7,48.4],[-123,49],[-95,49],[-89,48],[-84.5,46.5],[-82.5,45.3],[-82.5,42],[-79,43],[-76.5,43.6],[-74.7,45],[-71.5,45],[-70,46.5],[-67.5,47.2],[-67,44.8],[-70,43.5],[-70.5,41.8],[-74,40.5],[-75.5,38],[-76,35],[-78,33.8],[-81,31.5],[-80,27],[-80.2,25.2],[-81.5,25.8],[-82.8,28],[-84,30],[-88,30.3],[-90,29.2],[-94,29.5],[-97.2,26],[-99.5,27.5],[-101.5,29.8],[-104.5,29.7],[-106.5,31.8],[-111,31.3],[-114.8,32.5],[-117.1,32.5],[-118.5,34],[-120.6,34.5],[-122.5,37.5],[-124,40.5],[-124.5,43],[-124,46.2]])],
    markers: [c("new-york", "New York", -74, 40.7), c("los-angeles", "Los Angeles", -118.2, 34.1), c("chicago", "Chicago", -87.6, 41.9), c("houston", "Houston", -95.4, 29.8), c("seattle", "Seattle", -122.3, 47.6)],
    bounds: [[-125, 49.5], [-66, 24.5]],
    correctAspect: true,
  },
  {
    id: "iraq",
    title: "Iraq Vector Map",
    description: "",
    regions: [r("iraq", "Iraq", [[42.4,37.1],[44,37.2],[45.5,35.9],[46.1,35],[45.5,33.9],[46.1,33],[47.8,31.9],[48.6,30],[47.9,29.5],[46.5,29.1],[44.7,29.2],[41,31],[39.2,32.2],[38.8,33.4],[41,34.4],[41.2,36.4]])],
    markers: [c("baghdad", "Baghdad", 44.4, 33.3), c("basra", "Basra", 47.8, 30.5), c("mosul", "Mosul", 43.1, 36.3), c("erbil", "Erbil", 44, 36.2)],
    bounds: [[38.5, 37.5], [49, 28.8]],
    correctAspect: true,
  },
  {
    id: "spain",
    title: "Spain Vector Map",
    description: "",
    regions: [r("spain", "Spain", [[-9.3,43],[-8,43.8],[-1.8,43.4],[0.7,42.8],[3.2,42.4],[3,41.8],[0.9,41],[-0.3,39.5],[0.2,38.7],[-0.8,37.6],[-2.2,36.7],[-4.4,36.7],[-5.6,36],[-6.4,36.8],[-7.4,37.2],[-7.5,38.5],[-6.9,39.5],[-7,41.9],[-8.8,41.9],[-9,42.9]])],
    markers: [c("madrid", "Madrid", -3.7, 40.4), c("barcelona", "Barcelona", 2.2, 41.4), c("seville", "Seville", -6, 37.4), c("valencia", "Valencia", -0.4, 39.5)],
    bounds: [[-10, 44.2], [3.5, 35.8]],
    correctAspect: true,
  },
];
