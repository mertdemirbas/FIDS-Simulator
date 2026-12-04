export const labels={
  "en": {
    "departures": "Departures",
    "arrivals": "Arrivals",
    "time": "Time",
    "flight": "Flight",
    "city": "City",
    "gate": "Gate",
    "info": "Information",
    "scheduled": "Scheduled",
    "boarding": "Boarding",
    "delayed": "Delayed",
    "closed": "Gate closed",
    "landed": "Landed",
    "baggage": "Baggage claim",
    "cancelled": "Cancelled"
  },
  "tr": {
    "departures": "Giden uçuşlar",
    "arrivals": "Gelen uçuşlar",
    "time": "Saat",
    "flight": "Uçuş",
    "city": "Şehir",
    "gate": "Kapı",
    "info": "Bilgi",
    "scheduled": "Planlandı",
    "boarding": "Biniş başladı",
    "delayed": "Gecikmeli",
    "closed": "Kapı kapandı",
    "landed": "İndi",
    "baggage": "Bagaj alımı",
    "cancelled": "İptal"
  }
};
export const sample=[
  {
    "id": "DE001",
    "direction": "departures",
    "time": 540,
    "city": {
      "en": "London",
      "tr": "Londra"
    },
    "gate": "A12",
    "status": "boarding"
  },
  {
    "id": "DE002",
    "direction": "departures",
    "time": 565,
    "city": {
      "en": "Rome",
      "tr": "Roma"
    },
    "gate": "B04",
    "status": "scheduled"
  },
  {
    "id": "DE003",
    "direction": "departures",
    "time": 590,
    "estimated": 625,
    "city": {
      "en": "Berlin",
      "tr": "Berlin"
    },
    "gate": "D08",
    "status": "delayed"
  },
  {
    "id": "DE004",
    "direction": "departures",
    "time": 615,
    "city": {
      "en": "Paris",
      "tr": "Paris"
    },
    "gate": "C02",
    "status": "scheduled"
  },
  {
    "id": "AR001",
    "direction": "arrivals",
    "time": 525,
    "city": {
      "en": "Amsterdam",
      "tr": "Amsterdam"
    },
    "gate": "F03",
    "status": "landed"
  },
  {
    "id": "AR002",
    "direction": "arrivals",
    "time": 570,
    "city": {
      "en": "Munich",
      "tr": "Münih"
    },
    "gate": "F05",
    "status": "baggage"
  },
  {
    "id": "AR003",
    "direction": "arrivals",
    "time": 620,
    "city": {
      "en": "Vienna",
      "tr": "Viyana"
    },
    "gate": "F07",
    "status": "scheduled"
  }
];
export function formatTime(minutes){if(!Number.isInteger(minutes))throw new TypeError('Integer minutes required');const m=((minutes%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}

export function visibleFlights(flights,direction){return flights.filter(f=>f.direction===direction).sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id))}

export function updateFlight(flights,id,patch){return flights.map(f=>f.id===id?{...f,...patch,id:f.id,direction:f.direction}:f)}

export function displayInfo(f,language,showEstimate){return showEstimate&&Number.isInteger(f.estimated)&&f.estimated!==f.time?formatTime(f.estimated):(labels[language]||labels.en)[f.status]||f.status}
