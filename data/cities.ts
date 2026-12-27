import type { Text } from '../utils/routes';

export interface City {
  /** Also the last part of the web address. */
  id: string;
  name: Text;
  line: Text;
  intro: Text;
  spots: { name: Text; text: Text }[];
  /** Background colour of the city's block. */
  tone: string;
}

export const CITIES: City[] = [
  {
    id: 'ho-chi-minh', tone: 'bg-aqua',
    name: {
      vi: 'TP. Hồ Chí Minh',
      en: 'Ho Chi Minh City',
      ko: '호찌민시',
      zh: '胡志明市',
      es: 'Ciudad Ho Chi Minh',
      fr: 'Hô Chi Minh-Ville',
    },
    line: {
      vi: 'Pickleball, phòng tập và chạy cộng đồng',
      en: 'Pickleball, studios and social runs',
      ko: '피클볼, 스튜디오, 소셜 러닝',
      zh: '匹克球、工作室与社群晨跑',
      es: 'Pickleball, estudios y carreras sociales',
      fr: 'Pickleball, studios et runs collectifs',
    },
    intro: {
      vi: 'Thành phố vận động từ sớm và đến khuya, tránh giờ nắng gắt. Chạy cùng một câu lạc bộ lúc bình minh, hoặc ra sân có đèn sau giờ làm.',
      en: 'The city moves early and late, before and after the heat. Join a run club at sunrise, or find a lit court after work.',
      ko: '더위를 피해 이른 아침과 저녁에 움직이는 도시. 해 뜰 녘 러닝 클럽에 참여하거나 퇴근 후 조명 코트를 찾아보세요.',
      zh: '这座城市在日出前与傍晚避开炎热动起来。清晨加入跑团，或下班后去有灯光的球场挥拍。',
      es: 'La ciudad se mueve temprano y al atardecer para evitar el calor. Únete a un club de corredores al amanecer o busca una pista iluminada después del trabajo.',
      fr: 'La ville bouge tôt le matin et le soir pour éviter la chaleur. Rejoignez un club de course au lever du soleil ou un court éclairé après le travail.',
    },
    spots: [
      {
        name: { vi: 'Công viên Tao Đàn', en: 'Tao Đàn Park', ko: '타오단 공원', zh: '骚坛公园', es: 'Parque Tao Đàn', fr: 'Parc Tao Đàn' },
        text: {
          vi: 'Cây cao rợp bóng và các nhóm tập buổi sáng, ngay trung tâm.',
          en: 'Tall trees and morning exercise groups, right in the centre.',
          ko: '도심 한가운데 울창한 나무와 아침 운동 모임.',
          zh: '市中心参天大树与热闹的晨练人群。',
          es: 'Árboles altos y grupos de ejercicio matutino en pleno centro.',
          fr: 'Grands arbres et groupes de sport matinaux en plein centre.',
        },
      },
      {
        name: { vi: 'Thảo Điền', en: 'Thảo Điền', ko: '타오디엔', zh: '草田 (Thảo Điền)', es: 'Thảo Điền', fr: 'Thảo Điền' },
        text: {
          vi: 'Khu ven sông có nhiều phòng tập, quán cà phê và cộng đồng quốc tế.',
          en: 'A riverside area known for studios, cafés and an international crowd.',
          ko: '스튜디오와 카페, 글로벌 커뮤니티가 모인 강변 동네.',
          zh: '河畔片区，聚集了众多工作室、咖啡馆与国际社群。',
          es: 'Un barrio junto al río conocido por sus estudios, cafés y ambiente internacional.',
          fr: 'Un quartier au bord du fleuve réputé pour ses studios, cafés et sa communauté internationale.',
        },
      },
    ],
  },
  {
    id: 'ha-noi', tone: 'bg-seafoam',
    name: { vi: 'Hà Nội', en: 'Hà Nội', ko: '하노이', zh: '河内', es: 'Hanói', fr: 'Hanoï' },
    line: {
      vi: 'Chạy sớm quanh những hồ nước',
      en: 'Early laps around the lakes',
      ko: '호수를 따라 달리는 이른 아침',
      zh: '清晨环湖慢跑',
      es: 'Vueltas tempranas alrededor de los lagos',
      fr: 'Tours matinaux autour des lacs',
    },
    intro: {
      vi: 'Hà Nội thức dậy quanh những hồ nước. Đi sớm để cùng đi bộ, chạy và tập nhảy với mọi người.',
      en: 'Hà Nội wakes up around its lakes. Go early to share the path with walkers, runners and dance groups.',
      ko: '하노이는 호숫가에서 아침을 엽니다. 일찍 나가 산책하고 달리고 춤추는 현지인들과 함께해 보세요.',
      zh: '河内从湖畔醒来。趁早出门，与散步、跑步和跳舞的市民共享林荫步道。',
      es: 'Hanói despierta junto a sus lagos. Sal temprano para compartir el camino con caminantes, corredores y grupos de baile.',
      fr: 'Hanoï s’éveille autour de ses lacs. Sortez tôt pour partager l’allée avec marcheurs, coureurs et danseurs.',
    },
    spots: [
      {
        name: { vi: 'Hồ Hoàn Kiếm', en: 'Hoàn Kiếm Lake', ko: '호안끼엠 호수', zh: '还剑湖', es: 'Lago Hoàn Kiếm', fr: 'Lac Hoàn Kiếm' },
        text: {
          vi: 'Một vòng ngắn, bằng phẳng giữa trung tâm cũ. Cuối tuần, các phố quanh hồ cấm xe để đi bộ.',
          en: 'A short, flat lap in the old centre. The streets around it close to cars at weekends.',
          ko: '구시가지 중심의 짧고 평탄한 코스. 주말에는 차 없는 거리로 운영됩니다.',
          zh: '老城区中心平坦短圈，周末环湖道路变身步行街。',
          es: 'Una vuelta corta y plana en el centro antiguo. Los fines de semana se cierra al tráfico.',
          fr: 'Une boucle courte et plate au cœur du vieux quartier, piétonne le week-end.',
        },
      },
      {
        name: { vi: 'Hồ Tây', en: 'West Lake', ko: '서호 (호떠이)', zh: '西湖 (Hồ Tây)', es: 'Lago del Oeste', fr: 'Lac de l’Ouest' },
        text: {
          vi: 'Hồ lớn nhất thành phố, hợp để chạy dài hoặc đạp xe thong thả.',
          en: 'The city’s biggest lake, good for a long run or an easy ride.',
          ko: '장거리 러닝이나 여유로운 라이딩에 좋은 도시 최대 호수.',
          zh: '城市最大的湖泊，适合长距离跑步或轻松骑行。',
          es: 'El lago más grande de la ciudad, ideal para una tirada larga o pedalear tranquilo.',
          fr: 'Le plus grand lac de la ville, idéal pour une sortie longue ou une balade à vélo.',
        },
      },
    ],
  },
  {
    id: 'da-nang', tone: 'bg-foam',
    name: { vi: 'Đà Nẵng', en: 'Đà Nẵng', ko: '다낭', zh: '岘港', es: 'Đà Nẵng', fr: 'Đà Nẵng' },
    line: {
      vi: 'Buổi sáng trên biển và giải marathon tháng 3',
      en: 'Beach mornings and a March marathon',
      ko: '바다 아침 운동과 3월 마라톤',
      zh: '海滨晨光与三月马拉松',
      es: 'Mañanas de playa y maratón en marzo',
      fr: 'Matins sur la plage et marathon en mars',
    },
    intro: {
      vi: 'Một bên là biển, một bên là núi. Bơi, chạy hoặc giãn cơ trên cát trước bữa sáng.',
      en: 'Sea on one side, mountains on the other. Swim, run or stretch on the sand before breakfast.',
      ko: '한쪽은 바다, 다른 쪽은 산. 아침 식사 전 수영하고 달리고 모래 위에서 스트레칭하세요.',
      zh: '一边是大海，一边是青山。早餐前先在海里游一圈、跑一段，或在沙滩上舒展身心。',
      es: 'Mar a un lado, montañas al otro. Nada, corre o estira en la arena antes del desayuno.',
      fr: 'La mer d’un côté, la montagne de l’autre. Nagez, courez ou étirez-vous sur le sable avant le petit-déjeuner.',
    },
    spots: [
      {
        name: { vi: 'Biển Mỹ Khê', en: 'Mỹ Khê Beach', ko: '미케 비치', zh: '美溪海滩', es: 'Playa Mỹ Khê', fr: 'Plage de Mỹ Khê' },
        text: {
          vi: 'Bãi cát dài đông người tắm biển lúc bình minh. Nhớ bơi trong khu vực có cờ.',
          en: 'A long sandy beach that fills with swimmers at sunrise. Swim between the flags.',
          ko: '해 뜰 녘 수영객으로 활기찬 긴 백사장. 깃발 사이 구역에서 수영하세요.',
          zh: '日出时分泳客云集的绵长沙滩，请在旗帜标识区域内游泳。',
          es: 'Una larga playa de arena que se llena de nadadores al amanecer. Nada entre las banderas.',
          fr: 'Une longue plage de sable animée dès l’aube. Baignez-vous entre les drapeaux.',
        },
      },
      {
        name: { vi: 'Bán đảo Sơn Trà', en: 'Sơn Trà Peninsula', ko: '선짜 반도', zh: '山茶半岛', es: 'Península de Sơn Trà', fr: 'Péninsule de Sơn Trà' },
        text: {
          vi: 'Đường rừng, dốc đứng và tầm nhìn rộng ra vịnh.',
          en: 'Forest roads, steep climbs and wide views over the bay.',
          ko: '숲길과 가파른 오르막, 탁 트인 만 전망.',
          zh: '林间公路、陡坡爬升与开阔的海湾视野。',
          es: 'Carreteras forestales, subidas exigentes y vistas amplias de la bahía.',
          fr: 'Routes forestières, montées franches et vues dégagées sur la baie.',
        },
      },
    ],
  },
  {
    id: 'lam-dong', tone: 'bg-sun',
    name: { vi: 'Lâm Đồng', en: 'Lâm Đồng', ko: '럼동 (달랏)', zh: '林同 (大叻)', es: 'Lâm Đồng', fr: 'Lâm Đồng' },
    line: {
      vi: 'Đường mòn cao nguyên và không khí mát lành',
      en: 'Highland trails and cooler air',
      ko: '고원 트레일과 선선한 공기',
      zh: '高原越野径与清凉空气',
      es: 'Senderos de montaña y aire fresco',
      fr: 'Sentiers d’altitude et air frais',
    },
    intro: {
      vi: 'Rừng thông, hồ nước và buổi sáng se lạnh quanh Đà Lạt, nơi để sống chậm lại hoặc chạy thật xa.',
      en: 'Pine forests, lakes and cool mornings around Đà Lạt make this the place to slow down or go long.',
      ko: '소나무 숲과 호수, 서늘한 아침의 달랏. 천천히 쉬거나 장거리 트레일을 달리기에 제격입니다.',
      zh: '大叻周边的松林、湖泊与微凉清晨，适合放慢脚步，也适合跑一次长距离越野。',
      es: 'Pinares, lagos y mañanas frescas alrededor de Đà Lạt para bajar el ritmo o correr larga distancia.',
      fr: 'Forêts de pins, lacs et matins frais autour de Đà Lạt pour ralentir ou partir pour une longue sortie.',
    },
    spots: [
      {
        name: { vi: 'Hồ Xuân Hương', en: 'Xuân Hương Lake', ko: '쑤언흐엉 호수', zh: '春香湖', es: 'Lago Xuân Hương', fr: 'Lac Xuân Hương' },
        text: {
          vi: 'Một vòng dễ đi giữa lòng Đà Lạt, hợp để đi bộ hoặc chạy làm quen với độ cao.',
          en: 'An easy lap in the middle of Đà Lạt for a walk or a first run at altitude.',
          ko: '달랏 중심의 편안한 코스. 산책이나 고지대 적응 러닝에 좋습니다.',
          zh: '大叻市中心的轻松环湖线，适合散步或初次适应海拔慢跑。',
          es: 'Una vuelta fácil en pleno Đà Lạt para caminar o adaptarte a la altitud.',
          fr: 'Une boucle douce au cœur de Đà Lạt pour marcher ou s’acclimater à l’altitude.',
        },
      },
      {
        name: { vi: 'Langbiang', en: 'Langbiang', ko: '랑비앙산', zh: '朗比昂山', es: 'Langbiang', fr: 'Langbiang' },
        text: {
          vi: 'Cung leo núi nổi tiếng gần Đà Lạt. Nên đi sớm và mang thêm áo.',
          en: 'A well-known mountain hike near Đà Lạt. Start early and bring a layer.',
          ko: '달랏 인근 대표 산악 코스. 일찍 출발하고 겉옷을 챙기세요.',
          zh: '大叻附近知名的登山路线，建议早出发并带一件外套。',
          es: 'Una conocida ruta de montaña cerca de Đà Lạt. Sal temprano y lleva abrigo ligero.',
          fr: 'Une randonnée emblématique près de Đà Lạt. Partez tôt et prévoyez une couche chaude.',
        },
      },
    ],
  },
];
