// Planet keys map to the Arabic names and the .glb files in /public/models
export type PlanetKey =
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

export interface Planet {
  key: PlanetKey;
  nameAr: string;
  model: string; // path under /public
  description: string;
  // visual accent used for glow / particles tint
  color: string;
  // base scale tweak so every planet sphere looks the same size on screen
  scale: number;
}

export const PLANETS: Record<PlanetKey, Planet> = {
  mercury: {
    key: "mercury",
    nameAr: "عطارد",
    model: "/models/mercury.glb",
    color: "#b8b0a6",
    scale: 1,
    description:
      "عادة ما يصف كوكب عطارد بأنه ذكي وسريع البديهة, دائم الأسئلة والاكشتاف, يحب تبادل الأفكار والنقاشات العميقة وحتى الصغير منها!",
  },
  venus: {
    key: "venus",
    nameAr: "الزهرة",
    model: "/models/venus.glb",
    color: "#e8b06b",
    scale: 1,
    description:
      "كوكب الزهرة رومانسي بطبعه، يقدّر الفن والجمال ويميل لها، يجذب الناس بسهولة بروحه الاجتماعية، ويبتعد عن أي توتر أو صراع!",
  },
  earth: {
    key: "earth",
    nameAr: "الأرض",
    model: "/models/earth.glb",
    color: "#5aa9e6",
    scale: 1,
    description:
      "كوكب الأرض كما أنه يحتوينا, فهو متوازن وعملي، يزرع الأمان أينما كان، ويحب أن يعتني بمن حوله وكأنهم عائلته!",
  },
  mars: {
    key: "mars",
    nameAr: "المريخ",
    model: "/models/mars.glb",
    color: "#e06b4a",
    scale: 1,
    description:
      "يمتاز كوكب المريخ بأنه مليء بالحماس والشجاعة، يخوض التجارب ويغامر بلا تردد، ويحب التحديات التي تُظهر قوته!",
  },
  jupiter: {
    key: "jupiter",
    nameAr: "المشتري",
    model: "/models/jupiter.glb",
    color: "#d9a066",
    scale: 1,
    description:
      "التفاؤل والكرم يمتاز بها كوكب المشتري، يحب أن يلهم من حوله، وقائد بالفطرة ويمتاز بصفات قيادية, كما يحب التوسع والتعلم المستمر!",
  },
  saturn: {
    key: "saturn",
    nameAr: "زحل",
    model: "/models/saturn.glb",
    color: "#e6c98a",
    scale: 1,
    description:
      "يمتاز كوكب زحل بأنه منظم وصبور، يؤمن بالقوانين والنظام ويتعامل بها دائمًا، كما يتعامل مع الحياة بواقعية تجعله كوكبًا يعتمد عليه!",
  },
  uranus: {
    key: "uranus",
    nameAr: "أورانوس",
    model: "/models/uranus.glb",
    color: "#7fd6d1",
    scale: 1,
    description:
      "التفكير خارج الصندوق هو شيء اعتيادي لكوكب أورانوس، يحب الابتكار والخروج عن المألوف دائمًا، يهوى الحرية والتجديد، ولا يخاف أن يكون مختلفًا عن الآخرين!",
  },
  neptune: {
    key: "neptune",
    nameAr: "نبتون",
    model: "/models/neptune.glb",
    color: "#5a6be6",
    scale: 1,
    description:
      "كوكب حالم ومرهف الإحساس، يعيش بين الخيال والواقع، ويجد جماله في الفن والموسيقى واللحظات الهادئة, يستمتع بكل لحظة يمر عليه!",
  },
};

export const ALL_PLANET_KEYS = Object.keys(PLANETS) as PlanetKey[];
