
export type FreeZoneItem = {
  id: string;
  location: string;
  name: string;
  image: string;
  link: string;
};

export const freeZoneData: FreeZoneItem[] = [
  {
    id: "dmcc",
    location: "Dubai Multi Commodities Centre",
    name: "DMCC / JLT audit services",
    image: "/images/free-zones/dmcc.jpg",
    link: "/services/free-zone/dmcc",
  },
  {
    id: "jafza",
    location: "Jebel Ali Free Zone",
    name: "JAFZA audit services",
    image: "/images/free-zones/jafza.jpg",
    link: "/services/free-zone/jafza",
  },
  {
    id: "dafza",
    location: "Dubai Airport Free Zone",
    name: "DAFZA audit services",
    image: "/images/free-zones/dafza.jpg",
    link: "/services/free-zone/dafza",
  },
  {
    id: "dubai-south",
    location: "Dubai World Central",
    name: "Dubai South audit services",
    image: "/images/free-zones/dubai-south.jpg",
    link: "/services/free-zone/dubai-south",
  },
  {
    id: "dso",
    location: "DSO / DIEZ",
    name: "Dubai Silicon Oasis audit services",
    image: "/images/free-zones/dso.jpg",
    link: "/services/free-zone/dubai-silicon-oasis",
  },
];
