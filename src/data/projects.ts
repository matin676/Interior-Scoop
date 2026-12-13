export type ServiceKey = "living" | "bedroom" | "kitchen" | "dining" | "office";

export type ProjectEnquiryType =
  | "Full Home Interior"
  | "Living Room"
  | "Bedroom"
  | "Modular Kitchen"
  | "Office / Commercial";

export type SpaceType = "Apartment" | "Villa" | "Office";

export type ResidentialAreaLabel =
  | "Living Room"
  | "Kitchen"
  | "Dining"
  | "Bedroom"
  | "Balcony / Nook";

export type OfficeAreaLabel =
  | "Reception"
  | "Workstations"
  | "Meeting Room"
  | "Breakout Lounge"
  | "Cabin";

export type AreaLabel = ResidentialAreaLabel | OfficeAreaLabel;

export const RESIDENTIAL_AREAS: ResidentialAreaLabel[] = [
  "Living Room",
  "Kitchen",
  "Dining",
  "Bedroom",
  "Balcony / Nook",
];

export const OFFICE_AREAS: OfficeAreaLabel[] = [
  "Reception",
  "Workstations",
  "Meeting Room",
  "Breakout Lounge",
  "Cabin",
];

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  finish: string;
  color: string;
  secondaryColor: string;
  specCode: string;
}

export interface ServiceOffering {
  key: ServiceKey;
  index: string;
  title: string;
  description: string;
  imageUrl: string;
  fallbackImages: string[];
  elevationSpec: string;
  daylightRatio: string;
  acousticTarget: string;
  enquiryType: ProjectEnquiryType;
  swatches: MaterialSwatch[];
}

export interface ProjectAreaPhoto {
  area: AreaLabel;
  imageUrl: string;
  fallbackImages: string[];
  caption: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  spaceType: SpaceType;
  enquiryType: ProjectEnquiryType;
  story: string;
  coverImage: string;
  fallbackImages: string[];
  areas: ProjectAreaPhoto[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  attribution: string;
}

export const HERO_STATS: StatItem[] = [
  { value: 250, suffix: "+", label: "PROJECTS COMPLETED" },
  { value: 12, suffix: "", label: "YEARS OF EXPERIENCE" },
  { value: 40, suffix: "", label: "DESIGN EXPERTS" },
  { value: 98, suffix: "%", label: "HAPPY CLIENTS" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Consultation",
    description:
      "We meet, understand your needs, lifestyle, taste and budget, and visit the site.",
  },
  {
    index: "02",
    title: "Concept & 3D",
    description:
      "Mood boards, space planning and realistic 3D renders so you see it before it's built.",
  },
  {
    index: "03",
    title: "Execution",
    description:
      "Our skilled team handles carpentry, finishes, lighting and installation with care.",
  },
  {
    index: "04",
    title: "Handover",
    description:
      "Final styling, a detailed walkthrough and keys to a home you'll love.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "They understood exactly what we wanted. Our apartment finally feels warm, spacious and truly ours.",
    attribution: "HOMEOWNER · 3BHK APARTMENT",
  },
  {
    quote:
      "The 3D designs matched the final result perfectly. Delivered on time and within budget.",
    attribution: "HOMEOWNER · VILLA",
  },
  {
    quote:
      "Our new office is bright, functional and the team loves it. Highly recommended!",
    attribution: "FOUNDER · STARTUP OFFICE",
  },
];

export const PROJECT_TYPE_OPTIONS: ProjectEnquiryType[] = [
  "Full Home Interior",
  "Living Room",
  "Bedroom",
  "Modular Kitchen",
  "Office / Commercial",
];

export const WHAT_WE_DO_ITEMS: ServiceOffering[] = [
  {
    key: "living",
    index: "01",
    title: "Living Room",
    description:
      "Inviting layouts, layered lighting and furniture made for gathering.",
    imageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    ],
    elevationSpec: "WARM DAYLIGHT & SEATING",
    daylightRatio: "Natural Light",
    acousticTarget: "Soft Finishes",
    enquiryType: "Living Room",
    swatches: [
      {
        id: "sw-travertine",
        name: "Honed Travertine",
        origin: "Natural Matte Stone",
        finish: "Smooth rounded stone tops",
        color: "#DED6C8",
        secondaryColor: "#C9BFA9",
        specCode: "STONE",
      },
      {
        id: "sw-boucle",
        name: "Oatmeal Bouclé",
        origin: "Soft Woven Fabric",
        finish: "Stain-resistant family weave",
        color: "#EFEBE2",
        secondaryColor: "#D8D1C2",
        specCode: "FABRIC",
      },
      {
        id: "sw-smoked-oak",
        name: "Warm Oak Wood",
        origin: "Solid Timber",
        finish: "Matte hand-rubbed oil",
        color: "#6E523D",
        secondaryColor: "#4A3626",
        specCode: "TIMBER",
      },
      {
        id: "sw-brass",
        name: "Brushed Brass",
        origin: "Hardware & Lamps",
        finish: "Warm satin finish",
        color: "#B8925A",
        secondaryColor: "#8B6B3B",
        specCode: "METAL",
      },
    ],
  },
  {
    key: "bedroom",
    index: "02",
    title: "Bedroom",
    description: "Restful retreats with smart storage and soothing palettes.",
    imageUrl:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    ],
    elevationSpec: "CALM REST & STORAGE",
    daylightRatio: "Soft Morning Light",
    acousticTarget: "Quiet Comfort",
    enquiryType: "Bedroom",
    swatches: [
      {
        id: "sw-limewash",
        name: "Warm Plaster Paint",
        origin: "Breathable Matte Finish",
        finish: "Soft chalky wall tone",
        color: "#EFEBE3",
        secondaryColor: "#DFD8CA",
        specCode: "WALL",
      },
      {
        id: "sw-linen",
        name: "Washed Linen",
        origin: "Curtains & Bedding",
        finish: "Layered sheer + blackout",
        color: "#DFD7C8",
        secondaryColor: "#C5BBA8",
        specCode: "DRAPERY",
      },
      {
        id: "sw-ash",
        name: "Light Ash Wood",
        origin: "Wardrobes & Headboard",
        finish: "Smooth matte veneer",
        color: "#D4C3AA",
        secondaryColor: "#BCA88C",
        specCode: "JOINERY",
      },
      {
        id: "sw-alabaster",
        name: "Warm Bedside Glow",
        origin: "Alabaster Sconces",
        finish: "Gentle evening dimming",
        color: "#F3EDE2",
        secondaryColor: "#D6C6B2",
        specCode: "LIGHTING",
      },
    ],
  },
  {
    key: "kitchen",
    index: "03",
    title: "Kitchen",
    description: "Modular kitchens that balance workflow, storage and style.",
    imageUrl:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
      "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
    ],
    elevationSpec: "MODULAR WORKFLOW",
    daylightRatio: "Bright Task Light",
    acousticTarget: "Easy-Clean Surfaces",
    enquiryType: "Modular Kitchen",
    swatches: [
      {
        id: "sw-quartzite",
        name: "Matte Quartz Stone",
        origin: "Worktop & Backsplash",
        finish: "Scratch & stain resistant",
        color: "#E5DFD5",
        secondaryColor: "#C9C0B3",
        specCode: "COUNTER",
      },
      {
        id: "sw-walnut",
        name: "Fluted Walnut",
        origin: "Tall Pantry Cabinets",
        finish: "Durable moisture-sealed wood",
        color: "#5B3E2B",
        secondaryColor: "#3F2A1C",
        specCode: "CABINETRY",
      },
      {
        id: "sw-terracotta",
        name: "Terracotta Floor Tile",
        origin: "Kiln-Fired Ceramic",
        finish: "Anti-slip matte sealer",
        color: "#9A5B3C",
        secondaryColor: "#7A4228",
        specCode: "FLOORING",
      },
      {
        id: "sw-pewter",
        name: "Brushed Pewter",
        origin: "Pulls & Tapware",
        finish: "Fingerprint-free satin",
        color: "#8D8981",
        secondaryColor: "#66635C",
        specCode: "HARDWARE",
      },
    ],
  },
  {
    key: "dining",
    index: "04",
    title: "Dining",
    description: "Statement dining spaces for everyday meals and celebrations.",
    imageUrl:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
    ],
    elevationSpec: "GATHERING & HOSTING",
    daylightRatio: "Warm Pendant Focus",
    acousticTarget: "Comfortable Seating",
    enquiryType: "Full Home Interior",
    swatches: [
      {
        id: "sw-dining-oak",
        name: "Solid White Oak",
        origin: "Custom Dining Table",
        finish: "Water-resistant matte coat",
        color: "#A5825E",
        secondaryColor: "#7C5E40",
        specCode: "TABLE",
      },
      {
        id: "sw-terrazzo-d",
        name: "Warm Limestone",
        origin: "Dining Flooring",
        finish: "Seamless easy-sweep finish",
        color: "#DDD5C7",
        secondaryColor: "#C4B9A6",
        specCode: "FLOOR",
      },
      {
        id: "sw-linen-chair",
        name: "Saddle & Linen",
        origin: "Cushioned Dining Chairs",
        finish: "Supportive curved backs",
        color: "#9A6345",
        secondaryColor: "#754830",
        specCode: "SEATING",
      },
      {
        id: "sw-bronze-d",
        name: "Warm Pendant Light",
        origin: "Over-Table Fixture",
        finish: "Soft glare-free shade",
        color: "#524438",
        secondaryColor: "#362C23",
        specCode: "FIXTURE",
      },
    ],
  },
  {
    key: "office",
    index: "05",
    title: "Office",
    description: "Productive, inspiring workspaces for teams of every size.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80",
    ],
    elevationSpec: "FOCUS & COLLABORATION",
    daylightRatio: "Balanced Task Light",
    acousticTarget: "Quiet Meeting Zones",
    enquiryType: "Office / Commercial",
    swatches: [
      {
        id: "sw-terrazzo",
        name: "Commercial Terrazzo",
        origin: "High-Traffic Flooring",
        finish: "Hardwearing polished stone",
        color: "#D8D2C6",
        secondaryColor: "#B8B0A0",
        specCode: "FLOOR",
      },
      {
        id: "sw-wool-felt",
        name: "Acoustic Felt Panels",
        origin: "Noise-Softening Walls",
        finish: "Tailored wool texture",
        color: "#888176",
        secondaryColor: "#696359",
        specCode: "ACOUSTIC",
      },
      {
        id: "sw-saddle-leather",
        name: "Warm Wood Desks",
        origin: "Built-In Cable Trays",
        finish: "Durable satin laminate & oak",
        color: "#8E563A",
        secondaryColor: "#693D27",
        specCode: "DESKING",
      },
      {
        id: "sw-bronze",
        name: "Slim Glass Partitions",
        origin: "Dark Bronze Framing",
        finish: "Daylight-sharing meeting rooms",
        color: "#463C34",
        secondaryColor: "#2E2722",
        specCode: "PARTITIONS",
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "reading-nook",
    slug: "reading-nook",
    title: "Reading Nook",
    spaceType: "Apartment",
    enquiryType: "Living Room",
    story:
      "A young couple wanted to turn an unused apartment corner into a calm spot for morning coffee, weekend reading, and extra book storage. We built a deep cushioned window bench with hidden drawers underneath and paired it with warm oak shelving.",
    coverImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    ],
    areas: [
      {
        area: "Balcony / Nook",
        imageUrl:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Balcony / Nook - Cushioned window bench with hidden storage drawers and warm brass reading lamp.",
      },
      {
        area: "Living Room",
        imageUrl:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Living Room - Deep sofa seating, solid wood coffee table, and soft wall lighting for relaxed evenings.",
      },
      {
        area: "Kitchen",
        imageUrl:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
          "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
        ],
        caption:
          "Kitchen - Easy-clean matte counters, pull-out pantry tall units, and bright under-cabinet lighting.",
      },
      {
        area: "Dining",
        imageUrl:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Dining - Compact four-seater oak table with comfortable upholstered chairs right beside the balcony.",
      },
      {
        area: "Bedroom",
        imageUrl:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Bedroom - Soft neutral bedding, floor-to-ceiling wardrobes, and gentle bedside sconces.",
      },
    ],
  },
  {
    id: "sunlit-corner-living-room",
    slug: "sunlit-corner-living-room",
    title: "Sunlit Corner Living Room",
    spaceType: "Apartment",
    enquiryType: "Living Room",
    story:
      "The homeowners wanted an airy, clutter-free living room that welcomed afternoon sunlight without feeling bare or echoey. Low-slung seating keeps window views open, while woven rugs and soft linen curtains make the room cozy after dark.",
    coverImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    ],
    areas: [
      {
        area: "Living Room",
        imageUrl:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Living Room - Wide corner windows framed with sheer linen drapes and generous sofa seating.",
      },
      {
        area: "Dining",
        imageUrl:
          "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Dining - Seamless transition from lounge to dining table with warm pendant lighting overhead.",
      },
      {
        area: "Kitchen",
        imageUrl:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Kitchen - Practical breakfast counter with durable stone top and concealed appliance storage.",
      },
      {
        area: "Bedroom",
        imageUrl:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Bedroom - Calm earth tones, cushioned headboard, and soft blackout curtains for deep rest.",
      },
      {
        area: "Balcony / Nook",
        imageUrl:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Balcony / Nook - Quiet sunlit armchair corner overlooking indoor greenery.",
      },
    ],
  },
  {
    id: "mid-century-accent-apartment",
    slug: "mid-century-accent-apartment",
    title: "Mid-Century Accent Apartment",
    spaceType: "Apartment",
    enquiryType: "Full Home Interior",
    story:
      "Designed for a busy family of four in a 3BHK apartment, the brief focused on warm wood tones, durable fabrics that handle daily life, and generous closed storage so every room stays tidy without effort.",
    coverImage:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    ],
    areas: [
      {
        area: "Living Room",
        imageUrl:
          "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Living Room - Warm teak paneling, family-friendly sofa upholstery, and concealed media storage.",
      },
      {
        area: "Dining",
        imageUrl:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Dining - Six-seater solid wood table with a built-in crockery sideboard right alongside.",
      },
      {
        area: "Kitchen",
        imageUrl:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Kitchen - Clean modular drawers, soft-close overhead cabinets, and stain-resistant quartz counters.",
      },
      {
        area: "Bedroom",
        imageUrl:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Bedroom - Cozy upholstered bed frame, warm wood bedside tables, and spacious sliding wardrobes.",
      },
      {
        area: "Balcony / Nook",
        imageUrl:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Balcony / Nook - Compact study and reading corner bathed in natural morning light.",
      },
    ],
  },
  {
    id: "calm-greys-master-bedroom",
    slug: "calm-greys-master-bedroom",
    title: "Calm Greys Master Bedroom",
    spaceType: "Apartment",
    enquiryType: "Bedroom",
    story:
      "Built for peaceful sleep and effortless morning routines, this master suite pairs soft stone-grey walls with warm wooden wardrobes, blackout drapery, and separate dimmable reading lights on each side of the bed.",
    coverImage:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    ],
    areas: [
      {
        area: "Bedroom",
        imageUrl:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Bedroom - Cushioned headboard wall, warm pendant lamps, and soft layered bedding.",
      },
      {
        area: "Living Room",
        imageUrl:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Living Room - Calm muted palette carried through into the adjoining family lounge.",
      },
      {
        area: "Kitchen",
        imageUrl:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Kitchen - Organized pantry pull-outs and soft-matte worktops designed for daily cooking.",
      },
      {
        area: "Dining",
        imageUrl:
          "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Dining - Warm wooden table set for family dinners with easy circulation on all sides.",
      },
      {
        area: "Balcony / Nook",
        imageUrl:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Balcony / Nook - Quiet dressing and morning tea seat tucked beside the window.",
      },
    ],
  },
  {
    id: "classic-luxe-suite-villa",
    slug: "classic-luxe-suite-villa",
    title: "Classic Luxe Suite Villa",
    spaceType: "Villa",
    enquiryType: "Full Home Interior",
    story:
      "For this garden villa, the homeowners wanted timeless warmth-refined wall panelling, custom walnut dressers, and soft brass accents-without feeling overly formal. Every room opens toward natural daylight and garden views.",
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    fallbackImages: [
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    ],
    areas: [
      {
        area: "Living Room",
        imageUrl:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Living Room - High ceilings, warm panelling, and plush seating overlooking the villa lawn.",
      },
      {
        area: "Bedroom",
        imageUrl:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Bedroom - Generous master suite with walk-in wardrobe access and soft bedside glow.",
      },
      {
        area: "Dining",
        imageUrl:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Dining - Eight-seater hosting table framed by warm timber doors onto the patio.",
      },
      {
        area: "Kitchen",
        imageUrl:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Kitchen - Large central prep island paired with warm walnut cabinetry and deep drawers.",
      },
      {
        area: "Balcony / Nook",
        imageUrl:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
        fallbackImages: [
          "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000",
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
        ],
        caption:
          "Balcony / Nook - Shaded veranda lounge connecting indoor rooms with the garden.",
      },
    ],
  },
];
