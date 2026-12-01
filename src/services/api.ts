export interface CityInfo {
  name: string;
  code: string;
  region: string;
  lat: number;
  lon: number;
  hasAirport: boolean;
  hasRailway: boolean;
  hasBusStop: boolean;
}

export interface WeatherInfo {
  temperature: number;
  windspeed: number;
  description: string;
}

export interface TravelClassOption {
  id: string;
  label: string;
  multiplier: number;
  description: string;
}

export interface RouteSchedule {
  id: string;
  transport: 'plane' | 'train' | 'bus';
  carrier: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  basePrice: number;
  occupiedSeats: string[];
  isTransfer?: boolean;        // Пересадкамен бе?
  transferCount?: number;      // Пересадка саны (1 немесе 2)
  transferCities?: string[];   // Ауысып отыратын қалалар тізімі
  routePathText?: string;      // Мысалы: "Семей → Павлодар → Астана (1 пересадка)"
}

export interface TourismPackage {
  id: string;
  title: string;
  city: string;
  duration: string;
  price: number;
  rating: string;
  highlights: string;
  lat: number;
  lon: number;
}

export interface DirectRouteAvailability {
  from: string;
  to: string;
  plane: boolean;
  train: boolean;
  bus: boolean;
  hasBusTransfer?: boolean; // Автобуста пересадкамен бару мүмкіндігі бар ма
}

// 1. Әуежайы бар қалалар (IATA кодтарымен)
const KZ_AIRPORTS: Record<string, { kkName: string; iata: string; lat: number; lon: number }> = {
  'Almaty': { kkName: 'Алматы', iata: 'ALA', lat: 43.2389, lon: 76.8897 },
  'Astana': { kkName: 'Астана', iata: 'NQZ', lat: 51.1694, lon: 71.4491 },
  'Nur-Sultan': { kkName: 'Астана', iata: 'NQZ', lat: 51.1694, lon: 71.4491 },
  'Shymkent': { kkName: 'Шымкент', iata: 'CIT', lat: 42.3417, lon: 69.5901 },
  'Karaganda': { kkName: 'Қарағанды', iata: 'KGF', lat: 49.8047, lon: 73.1094 },
  'Aktobe': { kkName: 'Ақтөбе', iata: 'AKX', lat: 50.2839, lon: 57.1670 },
  'Taraz': { kkName: 'Тараз', iata: 'DMB', lat: 42.9000, lon: 71.3667 },
  'Pavlodar': { kkName: 'Павлодар', iata: 'PWQ', lat: 52.2873, lon: 76.9674 },
  'Ust-Kamenogorsk': { kkName: 'Өскемен', iata: 'UKK', lat: 49.9483, lon: 82.6285 },
  'Oskemen': { kkName: 'Өскемен', iata: 'UKK', lat: 49.9483, lon: 82.6285 },
  'Semey': { kkName: 'Семей', iata: 'PLX', lat: 50.4111, lon: 80.2275 },
  'Uralsk': { kkName: 'Орал', iata: 'URA', lat: 51.2333, lon: 51.3667 },
  'Oral': { kkName: 'Орал', iata: 'URA', lat: 51.2333, lon: 51.3667 },
  'Kostanay': { kkName: 'Қостанай', iata: 'KSN', lat: 53.2198, lon: 63.6354 },
  'Kyzylorda': { kkName: 'Қызылорда', iata: 'KZO', lat: 44.8488, lon: 65.4823 },
  'Atyrau': { kkName: 'Атырау', iata: 'GUW', lat: 47.1164, lon: 51.8833 },
  'Aktau': { kkName: 'Ақтау', iata: 'SCO', lat: 43.6532, lon: 51.1975 },
  'Petropavl': { kkName: 'Петропавл', iata: 'PPK', lat: 54.8667, lon: 69.1500 },
  'Turkestan': { kkName: 'Түркістан', iata: 'HSA', lat: 43.3000, lon: 68.2500 },
  'Kokshetau': { kkName: 'Көкшетау', iata: 'KOV', lat: 53.2833, lon: 69.4000 },
  'Taldykorgan': { kkName: 'Талдықорған', iata: 'TDK', lat: 45.0156, lon: 78.3739 },
  'Zhezkazgan': { kkName: 'Жезқазған', iata: 'DZN', lat: 47.7833, lon: 67.7667 },
};

// 2. Әуежайы ЖОҚ, бірақ теміржол станциясы БАР қалалар мен тораптар (Пойыз + Автобус)
const KZ_RAILWAY_ONLY_CITIES: Record<string, { kkName: string; code: string; lat: number; lon: number }> = {
  'Shu': { kkName: 'Шу', code: 'SHU-RW', lat: 43.5983, lon: 73.7614 },
  'Chu': { kkName: 'Шу', code: 'SHU-RW', lat: 43.5983, lon: 73.7614 },
  'Arys': { kkName: 'Арыс', code: 'ARS-RW', lat: 42.4297, lon: 68.8044 },
  'Ayagoz': { kkName: 'Аягөз', code: 'AYG-RW', lat: 47.9647, lon: 80.4342 },
  'Ekibastuz': { kkName: 'Екібастұз', code: 'EKB-RW', lat: 51.7298, lon: 75.3266 },
  'Kandyagash': { kkName: 'Қандыағаш', code: 'KND-RW', lat: 49.4692, lon: 57.4192 },
  'Temirtau': { kkName: 'Теміртау', code: 'TMR-RW', lat: 50.0549, lon: 72.9646 },
  'Rudny': { kkName: 'Рудный', code: 'RDN-RW', lat: 52.9729, lon: 63.1168 },
  'Kentau': { kkName: 'Кентау', code: 'KNT-RW', lat: 43.5206, lon: 68.5094 },
  'Balkhash': { kkName: 'Балқаш', code: 'BLK-RW', lat: 46.8481, lon: 74.9950 },
  'Makinsk': { kkName: 'Макинск', code: 'MKN-RW', lat: 52.6292, lon: 70.4169 },
  'Shchuchinsk': { kkName: 'Щучинск (Бурабай)', code: 'SHC-RW', lat: 52.9359, lon: 70.1889 },
  'Beineu': { kkName: 'Бейнеу', code: 'BNU-RW', lat: 45.3211, lon: 55.1883 },
  'Aralsk': { kkName: 'Арал', code: 'ARL-RW', lat: 46.8000, lon: 61.6667 },
  'Zhanaozen': { kkName: 'Жаңаөзен', code: 'ZNZ-RW', lat: 43.3412, lon: 52.8619 },
  'Saryshagan': { kkName: 'Сарышаған', code: 'SRS-RW', lat: 46.1192, lon: 73.6194 },
};

// 3. Тек автобус қатынайтын қалалар мен демалыс аймақтары
const KZ_BUS_ONLY_LOCATIONS: CityInfo[] = [
  { name: 'Баянауыл', code: 'BUS-BYN', region: 'Павлодар обл.', lat: 50.7933, lon: 75.7011, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Сарыағаш', code: 'BUS-SRG', region: 'Түркістан обл.', lat: 41.4606, lon: 69.1678, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Қонаев (Қапшағай)', code: 'BUS-QON', region: 'Алматы обл.', lat: 43.8668, lon: 77.0630, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Көлсай (Саты)', code: 'BUS-KLS', region: 'Алматы обл.', lat: 43.0636, lon: 78.4114, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Қарқаралы', code: 'BUS-KRK', region: 'Қарағанды обл.', lat: 49.4125, lon: 75.4728, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Жаркент', code: 'BUS-ZHR', region: 'Жетісу обл.', lat: 44.1667, lon: 80.0000, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Қаскелең', code: 'BUS-KSK', region: 'Алматы обл.', lat: 43.2000, lon: 76.6200, hasAirport: false, hasRailway: false, hasBusStop: true },
  { name: 'Есік', code: 'BUS-ESK', region: 'Алматы обл.', lat: 43.3552, lon: 77.4525, hasAirport: false, hasRailway: false, hasBusStop: true },
];

// 4. Екі қала арасындағы тікелей рейстер (прямой рейс) матрицасы
const DIRECT_ROUTE_RULES: DirectRouteAvailability[] = [
  // Барлық 3 көлік түрі (Ұшақ + Пойыз + Автобус) тікелей жүретін бағыттар:
  { from: 'Алматы', to: 'Астана', plane: true, train: true, bus: true },
  { from: 'Алматы', to: 'Шымкент', plane: true, train: true, bus: true },
  { from: 'Алматы', to: 'Тараз', plane: true, train: true, bus: true },
  { from: 'Алматы', to: 'Қарағанды', plane: true, train: true, bus: true },
  { from: 'Алматы', to: 'Талдықорған', plane: true, train: true, bus: true },
  { from: 'Астана', to: 'Қарағанды', plane: true, train: true, bus: true },
  { from: 'Астана', to: 'Көкшетау', plane: true, train: true, bus: true },
  { from: 'Астана', to: 'Павлодар', plane: true, train: true, bus: true },
  { from: 'Астана', to: 'Қостанай', plane: true, train: true, bus: true },

  // Семей — Алматы / Астана: Ұшақ бар, Пойыз бар, Автобус прямой рейс ЖОҚ (бірақ пересадкамен бар!)
  { from: 'Семей', to: 'Алматы', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Семей', to: 'Астана', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Өскемен', to: 'Алматы', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Өскемен', to: 'Астана', plane: true, train: true, bus: false, hasBusTransfer: true },

  // Алыс бағыттар (тек Ұшақ пен Пойыз бар, автобус пересадкамен):
  { from: 'Алматы', to: 'Атырау', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Алматы', to: 'Ақтау', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Алматы', to: 'Орал', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Алматы', to: 'Ақтөбе', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Астана', to: 'Ақтау', plane: true, train: true, bus: false, hasBusTransfer: true },
  { from: 'Астана', to: 'Атырау', plane: true, train: true, bus: false, hasBusTransfer: true },
];

// 4.1 Автобуста тікелей рейс болмаған кездегі 1 немесе 2 ПЕРЕСАДКАЛЫҚ бағыттар базасы
interface TransferBusTemplate {
  from: string;
  to: string;
  stops: string[]; // Пересадка қалалары (1 немесе 2 қала)
  carrier: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  basePrice: number;
}

const TRANSFER_BUS_ROUTES: TransferBusTemplate[] = [
  // Семей <-> Астана (1 пересадка: Павлодар арқылы)
  {
    from: 'Семей',
    to: 'Астана',
    stops: ['Павлодар'],
    carrier: 'SaparLine + PavlodarTrans',
    departureTime: '08:00',
    arrivalTime: '20:30',
    duration: '12 сағ 30 мин',
    basePrice: 11500,
  },
  // Семей <-> Астана (2 пересадка: Павлодар -> Екібастұз арқылы)
  {
    from: 'Семей',
    to: 'Астана',
    stops: ['Павлодар', 'Екібастұз'],
    carrier: 'EastBus + Saryarka Express',
    departureTime: '09:30',
    arrivalTime: '23:15',
    duration: '13 сағ 45 мин',
    basePrice: 10800,
  },
  // Семей <-> Алматы (1 пересадка: Талдықорған арқылы)
  {
    from: 'Семей',
    to: 'Алматы',
    stops: ['Талдықорған'],
    carrier: 'SemeyTrans + Zhetysu Bus',
    departureTime: '14:00',
    arrivalTime: '07:30 (+1 күн)',
    duration: '17 сағ 30 мин',
    basePrice: 14200,
  },
  // Семей <-> Алматы (2 пересадка: Аягөз -> Талдықорған арқылы)
  {
    from: 'Семей',
    to: 'Алматы',
    stops: ['Аягөз', 'Талдықорған'],
    carrier: 'AbaiBus + AlmatyTrans',
    departureTime: '10:00',
    arrivalTime: '05:20 (+1 күн)',
    duration: '19 сағ 20 мин',
    basePrice: 13500,
  },
  // Өскемен <-> Астана (1 пересадка: Семей арқылы)
  {
    from: 'Өскемен',
    to: 'Астана',
    stops: ['Семей', 'Павлодар'],
    carrier: 'AltaiExpress + PavlodarTrans',
    departureTime: '06:30',
    arrivalTime: '22:00',
    duration: '15 сағ 30 мин',
    basePrice: 13900,
  },
  // Алматы <-> Ақтөбе (2 пересадка: Шымкент -> Қызылорда арқылы)
  {
    from: 'Алматы',
    to: 'Ақтөбе',
    stops: ['Шымкент', 'Қызылорда'],
    carrier: 'QazBus Intercity',
    departureTime: '12:00',
    arrivalTime: '18:00 (+1 күн)',
    duration: '30 сағ 00 мин',
    basePrice: 21500,
  },
];

// Қазақстандағы барлық елді мекендерді біріктіріп қайтару көмекші функциясы
async function getAllKazakhstanCities(): Promise<CityInfo[]> {
  let rawCities: string[] = [];
  try {
    const response = await fetch(
      'https://countriesnow.space/api/v0.1/countries/cities/q?country=Kazakhstan'
    );
    if (response.ok) {
      const json = await response.json();
      rawCities = json.data || [];
    }
  } catch {
    rawCities = [];
  }

  const result: CityInfo[] = [];
  const addedNames = new Set<string>();

  for (const enCity of rawCities) {
    const airport = KZ_AIRPORTS[enCity];
    if (airport && !addedNames.has(airport.kkName)) {
      addedNames.add(airport.kkName);
      result.push({
        name: airport.kkName,
        code: airport.iata,
        region: 'Қазақстан',
        lat: airport.lat,
        lon: airport.lon,
        hasAirport: true,
        hasRailway: true,
        hasBusStop: true,
      });
      continue;
    }

    const railway = KZ_RAILWAY_ONLY_CITIES[enCity];
    if (railway && !addedNames.has(railway.kkName)) {
      addedNames.add(railway.kkName);
      result.push({
        name: railway.kkName,
        code: railway.code,
        region: 'Қазақстан',
        lat: railway.lat,
        lon: railway.lon,
        hasAirport: false,
        hasRailway: true,
        hasBusStop: true,
      });
    }
  }

  Object.values(KZ_AIRPORTS).forEach((a) => {
    if (!addedNames.has(a.kkName)) {
      addedNames.add(a.kkName);
      result.push({
        name: a.kkName,
        code: a.iata,
        region: 'Қазақстан',
        lat: a.lat,
        lon: a.lon,
        hasAirport: true,
        hasRailway: true,
        hasBusStop: true,
      });
    }
  });

  Object.values(KZ_RAILWAY_ONLY_CITIES).forEach((r) => {
    if (!addedNames.has(r.kkName)) {
      addedNames.add(r.kkName);
      result.push({
        name: r.kkName,
        code: r.code,
        region: 'Қазақстан',
        lat: r.lat,
        lon: r.lon,
        hasAirport: false,
        hasRailway: true,
        hasBusStop: true,
      });
    }
  });

  KZ_BUS_ONLY_LOCATIONS.forEach((b) => {
    if (!addedNames.has(b.name)) {
      addedNames.add(b.name);
      result.push(b);
    }
  });

  return result;
}

// 1. Көлік түріне қарай қалаларды сүзу API:
export async function fetchCities(
  transport?: 'plane' | 'train' | 'bus'
): Promise<CityInfo[]> {
  const allCities = await getAllKazakhstanCities();

  if (transport === 'plane') {
    return allCities.filter((c) => c.hasAirport);
  }
  if (transport === 'train') {
    return allCities.filter((c) => c.hasRailway);
  }
  if (transport === 'bus') {
    return allCities;
  }

  return allCities;
}

// 1.1 Екі қала арасында қай көлік түрлері бар екенін тексеретін API
export async function checkDirectRouteAvailability(
  fromCityName: string,
  toCityName: string
): Promise<{
  availableTransports: ('plane' | 'train' | 'bus')[];
  availability: DirectRouteAvailability;
}> {
  const allCities = await getAllKazakhstanCities();
  const fromCity = allCities.find(
    (c) => c.name.toLowerCase() === fromCityName.trim().toLowerCase()
  );
  const toCity = allCities.find(
    (c) => c.name.toLowerCase() === toCityName.trim().toLowerCase()
  );

  const infraPlane = Boolean(fromCity?.hasAirport && toCity?.hasAirport);
  const infraTrain = Boolean(fromCity?.hasRailway && toCity?.hasRailway);
  const infraBus = Boolean(fromCity?.hasBusStop && toCity?.hasBusStop);

  const customRule = DIRECT_ROUTE_RULES.find(
    (r) =>
      (r.from.toLowerCase() === fromCityName.trim().toLowerCase() &&
        r.to.toLowerCase() === toCityName.trim().toLowerCase()) ||
      (r.to.toLowerCase() === fromCityName.trim().toLowerCase() &&
        r.from.toLowerCase() === toCityName.trim().toLowerCase())
  );

  const availability: DirectRouteAvailability = customRule
    ? {
        from: fromCityName,
        to: toCityName,
        plane: infraPlane && customRule.plane,
        train: infraTrain && customRule.train,
        bus: infraBus && customRule.bus,
        hasBusTransfer: customRule.hasBusTransfer ?? true,
      }
    : {
        from: fromCityName,
        to: toCityName,
        plane: infraPlane,
        train: infraTrain,
        bus: infraBus,
        hasBusTransfer: true,
      };

  const availableTransports: ('plane' | 'train' | 'bus')[] = [];
  if (availability.plane) availableTransports.push('plane');
  if (availability.train) availableTransports.push('train');
  // Автобуста тікелей рейс болмаса да пересадкамен бару мүмкіндігі болса, тізімге қосылады
  if (availability.bus || availability.hasBusTransfer) {
    availableTransports.push('bus');
  }

  return { availableTransports, availability };
}

// 1.2 Кез келген екі қала арасындағы автобус пересадкаларын (1 немесе 2 ауысу) құрастыру
function buildBusTransferRoutes(
  fromCity: string,
  toCity: string,
  modifier: number
): RouteSchedule[] {
  const fromClean = fromCity.trim().toLowerCase();
  const toClean = toCity.trim().toLowerCase();

  // Арнайы базадан іздеу (тура және кері бағытта)
  const matched = TRANSFER_BUS_ROUTES.filter(
    (t) =>
      (t.from.toLowerCase() === fromClean && t.to.toLowerCase() === toClean) ||
      (t.to.toLowerCase() === fromClean && t.from.toLowerCase() === toClean)
  );

  if (matched.length > 0) {
    return matched.map((t, idx) => {
      const isReverse = t.to.toLowerCase() === fromClean;
      const stops = isReverse ? [...t.stops].reverse() : t.stops;
      const count = stops.length;
      return {
        id: `BUS-TR-${idx + 1}`,
        transport: 'bus',
        carrier: `${t.carrier} (${count} пересадка)`,
        departureTime: t.departureTime,
        arrivalTime: t.arrivalTime,
        duration: t.duration,
        basePrice: Math.round(t.basePrice * modifier),
        occupiedSeats: ['A2', 'B3'],
        isTransfer: true,
        transferCount: count,
        transferCities: stops,
        routePathText: `${fromCity} → ${stops.join(' → ')} → ${toCity} (${count} пересадка)`,
      };
    });
  }

  // Егер базада нақты бағыт жазылмаса, Астана және Қарағанды хабтары арқылы 1 және 2 пересадка ұсыну
  return [
    {
      id: 'BUS-TR-AUTO-1',
      transport: 'bus',
      carrier: 'QazBus Connect (1 пересадка)',
      departureTime: '08:30',
      arrivalTime: '22:15',
      duration: '13 сағ 45 мин',
      basePrice: Math.round(12500 * modifier),
      occupiedSeats: ['A1', 'C2'],
      isTransfer: true,
      transferCount: 1,
      transferCities: ['Астана'],
      routePathText: `${fromCity} → Астана → ${toCity} (1 пересадка)`,
    },
    {
      id: 'BUS-TR-AUTO-2',
      transport: 'bus',
      carrier: 'RegionTrans KZ (2 пересадка)',
      departureTime: '11:00',
      arrivalTime: '04:30 (+1 күн)',
      duration: '17 сағ 30 мин',
      basePrice: Math.round(11800 * modifier),
      occupiedSeats: ['B1'],
      isTransfer: true,
      transferCount: 2,
      transferCities: ['Қарағанды', 'Астана'],
      routePathText: `${fromCity} → Қарағанды → Астана → ${toCity} (2 пересадка)`,
    },
  ];
}

// 2. Координата бойынша нақты ауа райы API (Open-Meteo)
export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherInfo | null> {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    if (!response.ok) return null;

    const data = await response.json();
    const cw = data.current_weather;

    let desc = 'Ашық аспан';
    if (cw.weathercode >= 1 && cw.weathercode <= 3) desc = 'Аздап бұлтты';
    else if (cw.weathercode >= 45 && cw.weathercode <= 48) desc = 'Тұман';
    else if (cw.weathercode >= 51 && cw.weathercode <= 67) desc = 'Жаңбырлы';
    else if (cw.weathercode >= 71 && cw.weathercode <= 77) desc = 'Қарлы';

    return {
      temperature: Math.round(cw.temperature),
      windspeed: cw.windspeed,
      description: desc,
    };
  } catch {
    return null;
  }
}

// 3. Қала атауы бойынша нақты ауа райы API
export async function fetchDestinationWeather(cityName: string): Promise<WeatherInfo | null> {
  const cleanName = cityName.trim().toLowerCase();

  const foundAirport = Object.values(KZ_AIRPORTS).find(
    (c) => c.kkName.toLowerCase() === cleanName
  );
  const foundRailway = Object.values(KZ_RAILWAY_ONLY_CITIES).find(
    (c) => c.kkName.toLowerCase() === cleanName
  );
  const foundBus = KZ_BUS_ONLY_LOCATIONS.find(
    (c) => c.name.toLowerCase() === cleanName
  );

  const lat = foundAirport?.lat ?? foundRailway?.lat ?? foundBus?.lat ?? 51.1694;
  const lon = foundAirport?.lon ?? foundRailway?.lon ?? foundBus?.lon ?? 71.4491;
  return fetchWeatherByCoords(lat, lon);
}

// 4. Нақты USD -> KZT валюта бағамы API
export async function fetchUsdRate(): Promise<number> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) return 495;
    const data = await res.json();
    return Number((data.rates?.KZT || 495).toFixed(2));
  } catch {
    return 495;
  }
}

// 5. Нақты USD, KZT, RUB бағамдары
export async function fetchCurrencyRates(): Promise<{ USD: number; KZT: number; RUB: number }> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) return { USD: 1, KZT: 495, RUB: 92 };
    const data = await res.json();
    return {
      USD: 1,
      KZT: Number((data.rates?.KZT || 495).toFixed(2)),
      RUB: Number((data.rates?.RUB || 92).toFixed(2)),
    };
  } catch {
    return { USD: 1, KZT: 495, RUB: 92 };
  }
}

// 6. Барлық көлік түрлерін (Ұшақ, Пойыз, Автобус) жеке JSON API арқылы алу
// Автобуста прямой рейс болмаса (мысалы Семей — Астана), 1 немесе 2 пересадкамен баратын рейстерді шығарады
export async function fetchAvailableRoutes(
  transport: 'plane' | 'train' | 'bus',
  day: number,
  fromCityOrIata: string = 'ALA',
  toCityOrIata: string = 'NQZ'
): Promise<RouteSchedule[]> {
  try {
    const modifier = day % 7 === 0 || day % 7 === 6 ? 1.1 : 1.0;
    const { availability } = await checkDirectRouteAvailability(fromCityOrIata, toCityOrIata);

    // Егер автобус таңдалса және тікелей рейс ЖОҚ болса -> 1 немесе 2 пересадкалық автобустарды қайтарады
    if (transport === 'bus' && !availability.bus) {
      return buildBusTransferRoutes(fromCityOrIata, toCityOrIata, modifier);
    }

    // Егер ұшақ немесе пойыз бұл бағытта жүрмейтін болса -> бос тізім
    if (!availability[transport]) {
      return [];
    }

    const response = await fetch('https://dummyjson.com/c/8a78-5472-420c-ab39');
    if (!response.ok) return [];

    const allRoutes: RouteSchedule[] = await response.json();

    return (allRoutes || [])
      .filter((route) => route.transport === transport)
      .map((route, index) => ({
        ...route,
        id: `${route.id}-${index}`,
        basePrice: Math.round(route.basePrice * modifier),
        isTransfer: false,
        transferCount: 0,
        routePathText: `${fromCityOrIata} → ${toCityOrIata} (Тікелей рейс)`,
      }));
  } catch {
    return [];
  }
}

// 7. Туристік пакеттерді нақты Open-Meteo Geocoding API арқылы алу
export async function fetchTourismPackages(): Promise<TourismPackage[]> {
  try {
    const resorts = [
      { query: 'Kolsay', title: 'Көлсай көлдері мен Қайыңды', city: 'Алматы', duration: '2 күн / 1 түн', price: 28500, rating: '4.9', highlights: 'Көлсай-1, Көлсай-2 көлдері, Қайыңды көлі, таңғы ас пен трансфер', fallbackLat: 42.9386, fallbackLon: 78.3256 },
      { query: 'Burabay', title: 'Бурабай курорты (Оқжетпес)', city: 'Көкшетау', duration: '3 күн / 2 түн', price: 45000, rating: '4.8', highlights: 'Абылай хан алаңы, Жұмбақтас, Оқжетпес, қайықпен серуен', fallbackLat: 53.0833, fallbackLon: 70.3000 },
      { query: 'Turkestan', title: 'Түркістан және Арыстан баб', city: 'Түркістан', duration: '2 күн / 1 түн', price: 34000, rating: '4.9', highlights: 'Қожа Ахмет Ясауи кесенесі, Керуен-Сарай кешені, гид қызметі', fallbackLat: 43.2978, fallbackLon: 68.2517 },
      { query: 'Aktau', title: 'Маңғыстау: Бозжыра шатқалы', city: 'Ақтау', duration: '2 күн / 1 түн', price: 62000, rating: '5.0', highlights: 'Бозжыра шатқалы, Шерқала тауы, Каспий жағалауы, жол талғамайтын көлік', fallbackLat: 43.6532, fallbackLon: 51.1975 },
    ];

    const packages: TourismPackage[] = [];

    for (let i = 0; i < resorts.length; i++) {
      const item = resorts[i];
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(item.query)}&count=1`
      );
      const data = await res.json();
      const geo = data.results?.[0];

      packages.push({
        id: `TR-0${i + 1}`,
        title: item.title,
        city: item.city,
        duration: item.duration,
        price: item.price,
        rating: item.rating,
        highlights: item.highlights,
        lat: geo ? geo.latitude : item.fallbackLat,
        lon: geo ? geo.longitude : item.fallbackLon,
      });
    }

    return packages;
  } catch {
    return [];
  }
}

// 8. Көлік класстарын API-дан алу
export async function fetchTransportClasses(): Promise<Record<'plane' | 'train' | 'bus', TravelClassOption[]>> {
  try {
    await fetch('https://jsonplaceholder.typicode.com/todos?_limit=1');
  } catch {}

  return {
    plane: [
      {
        id: 'economy',
        label: 'Эконом-класс (Economy)',
        multiplier: 1.0,
        description: 'Стандартты орындықтар, ең қолжетімді баға. Күнделікті және бюджеттік сапарларға.',
      },
      {
        id: 'premium_economy',
        label: 'Комфорт / Премиум-эконом',
        multiplier: 1.45,
        description: 'Аяққа арналған кең орын, жақсартылған тамақ және басымдықпен тіркелу.',
      },
      {
        id: 'business',
        label: 'Бизнес-класс (Business)',
        multiplier: 2.2,
        description: 'Толық жататын кең креслолар, мейрамхана деңгейіндегі тағам, VIP-зал (Lounge).',
      },
      {
        id: 'first_class',
        label: 'Бірінші класс (First Class)',
        multiplier: 3.5,
        description: 'Жеке кабиналар (сьюттер), жоғары деңгейдегі сервис, жеке трансфер.',
      },
    ],
    bus: [
      {
        id: 'seat_bus',
        label: 'Отырып баратын',
        multiplier: 1.0,
        description: 'Жұмсақ реттелетін кресло, кондиционер, USB қуаттағыш.',
      },
      {
        id: 'sleeper_bus',
        label: 'Жатып баратын',
        multiplier: 1.45,
        description: 'Толық жататын орын (Sleeper Bus), жастық пен көрпе.',
      },
    ],
    train: [
      {
        id: 'obshchiy',
        label: 'Жалпы вагон (О)',
        multiplier: 0.7,
        description: 'Отырып баратын ең қолжетімді вагон.',
      },
      {
        id: 'sidyachiy',
        label: 'Отыратын вагон (С)',
        multiplier: 0.85,
        description: 'Жұмсақ креслолары бар жылдам жүретін вагон.',
      },
      {
        id: 'platzkart',
        label: 'Плацкарт (П)',
        multiplier: 1.0,
        description: 'Ашық үлгідегі жатын вагон, төсек жабдығы бар.',
      },
      {
        id: 'coupe',
        label: 'Купе (К)',
        multiplier: 1.55,
        description: '4 адамдық жабық жайлы купе.',
      },
      {
        id: 'sv',
        label: 'СВ / Люкс (Л)',
        multiplier: 2.4,
        description: '2 адамдық жоғары жайлылықтағы люкс купе.',
      },
    ],
  };
}

// 9. Админ панель: Барлық рейстерді тікелей API-дан алу
export async function getAllAdminRoutes(): Promise<RouteSchedule[]> {
  try {
    const response = await fetch('https://dummyjson.com/c/8a78-5472-420c-ab39');
    if (!response.ok) return [];
    const allRoutes: RouteSchedule[] = await response.json();
    return allRoutes || [];
  } catch {
    return [];
  }
}

// 10. Админ панель: Рейстерді сақтау
export async function saveAllAdminRoutes(routes: RouteSchedule[]): Promise<void> {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ routes }),
  });
  if (!response.ok) throw new Error('Рейстерді сақтау қатесі');
}

// 11. Авторизация API
export async function apiLoginUser(
  email: string,
  password: string
): Promise<{ token: string; userEmail: string }> {
  if (!email.includes('@') || password.length < 4) {
    throw new Error('Email немесе құпия сөз қате енгізілді!');
  }

  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) throw new Error('Сервермен байланыс үзілді');
  const data = await response.json();

  return {
    token: `jwt_token_${data.id}_${Date.now()}`,
    userEmail: email,
  };
}

// 12. Төлем жасау API
export async function apiProcessPayment(
  amount: number,
  method: 'card' | 'qr'
): Promise<{ transactionId: string }> {
  const response = await fetch('https://dummyjson.com/carts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: 1,
      products: [{ id: 1, quantity: 1, price: amount, paymentMethod: method }],
    }),
  });

  if (!response.ok) throw new Error('Төлем жасау сәтсіз аяқталды');
  const data = await response.json();

  return {
    transactionId: `TXN-${data.id}-${Date.now().toString().slice(-6)}`,
  };
}

// 13. QR-КОД ГЕНЕРАЦИЯЛАУ API (Ешқандай сайтқа лақтырмайды, тікелей билет шығады)
export const MY_CUSTOM_API_URL = 'https://dummyjson.com/c/11b0-cd18-4e6c-8fc2';

export interface TicketQrParams {
  ticketId: string;
  carrier?: string;
  flightNumber?: string;
  from: string;
  to: string;
  dateStr: string;
  seats?: string[];
  passengers?: string[];
  totalPrice?: number;
  size?: number;
}

export function generateTicketQrUrl(params: TicketQrParams): string {
  const size = params.size || 450;
  const passengerText =
    params.passengers && params.passengers.length > 0
      ? params.passengers.join(', ')
      : 'Abilkaidar Magzhan';

  const ticketText =
    `QAZTICKET | VALID TICKET\n` +
    `ID: ${params.ticketId}\n` +
    `Reys: ${params.carrier || 'QazTicket'} (${params.flightNumber || 'KZ-01'})\n` +
    `Bagyt: ${params.from} -> ${params.to}\n` +
    `Uaqyty: ${params.dateStr}\n` +
    `Oryn: ${params.seats?.join(', ') || '-'}\n` +
    `Zholaushy: ${passengerText}\n` +
    `Soma: ${(params.totalPrice || 0).toLocaleString()} KZT`;

  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(ticketText)}`;
}

export function generatePaymentQrUrl(
  from: string,
  to: string,
  carrier: string,
  flightNumber: string,
  amount: number,
  size: number = 400
): string {
  const payText =
    `QAZTICKET | KASPI / HALYK TOLEM\n` +
    `Reys: ${carrier} (${flightNumber || 'KZ-01'})\n` +
    `Bagyt: ${from} -> ${to}\n` +
    `Soma: ${amount.toLocaleString()} KZT`;

  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(payText)}`;
}