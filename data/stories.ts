import type { Text } from '../utils/routes';

export interface Story {
  id: string;
  /** The last part of the web address. Do not change it once the story is live. */
  slug: Text;
  topic: Text;
  /** Headline in two parts: the second is shown in italics. */
  title: { plain: Text; italic: Text };
  summary: Text;
  image: string;
  imageAlt: Text;
  /** Which part of the photo stays visible when it is cropped. */
  focus?: string;
  body: { heading?: Text; text: Text }[];
}

/** Stories linked from a sport tab (data/sports.ts) show there; the first two others show under "Fresh this week". */
export const STORIES: Story[] = [
  {
    id: 'water',
    slug: { en: 'mornings-on-the-water', vi: 'buoi-sang-tren-mat-nuoc' },
    topic: {
      vi: 'Buổi sáng chậm',
      en: 'Slow mornings',
      ko: '느긋한 아침',
      zh: '慢节奏清晨',
      es: 'Mañanas lentas',
      fr: 'Matins doux',
    },
    title: {
      plain: {
        vi: 'Buổi sáng',
        en: 'Mornings',
        ko: '물 위에서 보내는',
        zh: '在水面上的',
        es: 'Mañanas',
        fr: 'Matins',
      },
      italic: {
        vi: 'trên mặt nước',
        en: 'on the water',
        ko: '아침 시간',
        zh: '宁静清晨',
        es: 'sobre el agua',
        fr: 'sur l’eau',
      },
    },
    summary: {
      vi: 'Một buổi thiền trên ván SUP diễn ra thế nào, và cách giữ thăng bằng ngay lần đầu.',
      en: 'What a paddleboard meditation class feels like, and how to find your balance on your first try.',
      ko: '패들보드 명상 클래스는 어떤 느낌인지, 첫 시도에서 균형을 잡는 방법을 소개합니다.',
      zh: '浆板冥想课程的真实体验，以及第一次尝试如何稳住平衡。',
      es: 'Cómo se siente una clase de meditación en paddle surf y cómo encontrar el equilibrio la primera vez.',
      fr: 'À quoi ressemble un cours de méditation sur paddle et comment trouver son équilibre dès le premier essai.',
    },
    image: '/images/paddleboard-meditation.webp',
    imageAlt: {
      vi: 'Lớp thiền ngồi trên ván SUP giữa hồ bơi',
      en: 'A meditation class sitting on paddleboards in a pool',
      ko: '수영장의 패들보드 위에 앉아 명상하는 클래스',
      zh: '泳池中坐在浆板上的冥想课程',
      es: 'Una clase de meditación sentada sobre tablas de paddle en una piscina',
      fr: 'Un cours de méditation assis sur des paddles dans une piscine',
    },
    focus: '66% 40%',
    body: [
      {
        text: {
          vi: 'Tấm ván chuyển động trước cả bạn. Đó là điều bất ngờ đầu tiên khi thiền trên nước: ngồi yên cũng cần một chút sức, và chính điều đó làm đầu óc lắng lại.',
          en: 'The board moves before you do. That is the first surprise of meditating on water: sitting still takes a little work, and the work is what quiets your mind.',
          ko: '몸보다 보드가 먼저 움직입니다. 물 위 명상의 첫 번째 놀라움은 가만히 앉아 있는 것에도 약간의 힘이 필요하며, 바로 그 과정이 마음을 고요하게 한다는 점입니다.',
          zh: '板子比你先动。这是水上冥想的第一个惊喜：静坐也需要一点力气，而正是这份专注让心静下来。',
          es: 'La tabla se mueve antes que tú. Esa es la primera sorpresa de meditar en el agua: quedarse quieto requiere un pequeño esfuerzo, y ese esfuerzo calma la mente.',
          fr: 'La planche bouge avant vous. C’est la première surprise de la méditation sur l’eau : rester immobile demande un léger effort, et c’est cet effort qui apaise l’esprit.',
        },
      },
      {
        heading: {
          vi: 'Một buổi học diễn ra thế nào',
          en: 'What happens in a class',
          ko: '수업 진행 방식',
          zh: '课程如何进行',
          es: 'Qué ocurre en una clase',
          fr: 'Comment se déroule une séance',
        },
        text: {
          vi: 'Lớp cho người mới thường ở hồ bơi hoặc vùng nước lặng, ván được buộc hoặc neo để không trôi. Bạn bắt đầu ở tư thế ngồi, thở chậm, rồi thêm vài động tác giãn cơ khi quỳ chống tay. Đứng lên hay không là tùy bạn.',
          en: 'Beginner classes usually take place in a pool or another calm stretch of water, with the boards tied or anchored so they do not drift. You start seated, breathe slowly, then add simple stretches from hands and knees. Standing up is always optional.',
          ko: '입문 클래스는 주로 수영장이나 잔잔한 수면에서 진행되며 보드가 떠내려가지 않도록 고정합니다. 앉아서 천천히 호흡한 뒤 네발기기 자세로 간단한 스트레칭을 합니다. 일어서는 동작은 선택 사항입니다.',
          zh: '新手课程通常在泳池或平静水域进行，浆板会固定好以免漂走。从坐姿慢呼吸开始，再加入简单的四足跪姿伸展。是否站立完全由你决定。',
          es: 'Las clases para principiantes suelen hacerse en piscina o agua tranquila, con las tablas atadas o ancladas. Empiezas sentado respirando despacio y añades estiramientos suaves. Ponerse de pie siempre es opcional.',
          fr: 'Les cours débutants se déroulent en piscine ou sur une eau calme, planches attachées ou ancrées. On commence assis en respirant lentement, puis on ajoute quelques étirements simples. Se lever reste optionnel.',
        },
      },
      {
        heading: {
          vi: 'Giữ thăng bằng',
          en: 'Finding your balance',
          ko: '균형 잡기',
          zh: '找到平衡',
          es: 'Encontrar el equilibrio',
          fr: 'Trouver son équilibre',
        },
        text: {
          vi: 'Ngồi hoặc quỳ ngay giữa ván, gần tay cầm. Mở rộng hai gối, nhìn vào một điểm cố định và để hông chuyển động theo mặt nước. Ván lắc thì thở ra và hạ thấp người. Lỡ rơi xuống nước thì cứ cười rồi leo lên lại.',
          en: 'Sit or kneel over the middle of the board, near the handle. Keep your knees apart, look at one fixed point and let your hips move with the water. If the board wobbles, breathe out and lower your body. And if you fall in, laugh and climb back on.',
          ko: '손잡이 근처 보드 중앙에 앉거나 무릎을 꿇으세요. 무릎을 벌리고 한 점을 고정해 바라보며 골반을 물결에 맡기세요. 보드가 흔들리면 숨을 내쉬며 자세를 낮추고, 물에 빠지면 웃으며 다시 올라오면 됩니다.',
          zh: '坐在或跪在浆板中央靠近提手处。双膝分开，注视一个固定点，让髋部随水波自然晃动。板子摇晃时呼气并降低重心。万一落水，笑一笑再爬上来就好。',
          es: 'Siéntate o arrodíllate en el centro de la tabla, cerca del asa. Separa las rodillas, mira un punto fijo y deja que las caderas acompañen el agua. Si se mueve, exhala y baja el cuerpo; si te caes, ríe y vuelve a subir.',
          fr: 'Asseyez-vous ou mettez-vous à genoux au centre de la planche, près de la poignée. Écartez les genoux, fixez un point et laissez vos hanches suivre l’eau. Si ça tangue, expirez et abaissez le centre de gravité.',
        },
      },
      {
        heading: {
          vi: 'Mang theo gì',
          en: 'What to bring',
          ko: '준비물',
          zh: '需要携带什么',
          es: 'Qué llevar',
          fr: 'Quoi apporter',
        },
        text: {
          vi: 'Đồ có thể ướt, khăn, kem chống nắng, nước uống và túi chống nước cho điện thoại. Nếu bơi chưa vững, hãy nói với người hướng dẫn trước giờ học và mặc áo phao.',
          en: 'Clothes that can get wet, a towel, sunscreen, water and a dry bag for your phone. Tell the teacher before class if you are not a confident swimmer, and ask for a life jacket.',
          ko: '젖어도 되는 옷, 수건, 자외선 차단제, 물, 휴대폰 방수팩을 챙기세요. 수영이 익숙하지 않다면 수업 전에 강사에게 알리고 구명조끼를 요청하세요.',
          zh: '准备可弄湿的衣物、毛巾、防晒霜、饮用水和手机防水袋。如果不擅长游泳，请在课前告诉教练并穿戴救生衣。',
          es: 'Ropa que pueda mojarse, toalla, protector solar, agua y bolsa estanca para el móvil. Si no nadas con soltura, avisa al profesor y pide un chaleco salvavidas.',
          fr: 'Des vêtements qui peuvent être mouillés, une serviette, de la crème solaire, de l’eau et une pochette étanche. Prévenez le professeur si vous nagez peu et demandez un gilet.',
        },
      },
    ],
  },
  {
    id: 'pickleball',
    slug: { en: 'your-first-pickleball-game', vi: 'tran-pickleball-dau-tien' },
    topic: {
      vi: 'Thể thao kết nối',
      en: 'Social sport',
      ko: '소셜 스포츠',
      zh: '社交运动',
      es: 'Deporte social',
      fr: 'Sport convivial',
    },
    title: {
      plain: {
        vi: 'Trận pickleball đầu tiên,',
        en: 'Your first pickleball game,',
        ko: '첫 피클볼 경기,',
        zh: '你的第一场匹克球，',
        es: 'Tu primer pickleball,',
        fr: 'Votre premier pickleball,',
      },
      italic: {
        vi: 'từ dụng cụ đến phép lịch sự',
        en: 'from kit to etiquette',
        ko: '장비부터 에티켓까지',
        zh: '从装备到礼仪',
        es: 'del equipo a la etiqueta',
        fr: 'de l’équipement aux règles',
      },
    },
    summary: {
      vi: 'Vài luật cần nhớ, mặc gì và cách vào sân khi chưa quen ai.',
      en: 'The few rules you need, what to wear and how to join a game when you do not know anyone.',
      ko: '꼭 알아야 할 규칙, 복장, 아는 사람이 없어도 경기에 참여하는 방법.',
      zh: '你需要记住的几条规则、穿搭建议，以及一个人如何轻松加入球局。',
      es: 'Las reglas básicas, qué ropa llevar y cómo sumarte a un partido sin conocer a nadie.',
      fr: 'Les quelques règles essentielles, quoi porter et comment rejoindre une partie sans connaître personne.',
    },
    image: '/images/ppa/ppa-p3.jpeg',
    imageAlt: {
      vi: 'Hai người chơi pickleball mỉm cười chạm vợt chào nhau bên lưới tại giải PPA Tour Asia',
      en: 'Two smiling pickleball players tapping paddles over the net at a PPA Tour Asia event',
      ko: 'PPA 투어 아시아 대회 네트 앞에서 웃으며 패들을 맞대는 두 선수',
      zh: '两位匹克球选手在 PPA 亚洲巡回赛球网前笑着轻碰球拍致意',
      es: 'Dos jugadores sonrientes chocando palas en la red en un evento PPA Tour Asia',
      fr: 'Deux joueurs souriants se saluant raquette contre raquette au filet lors d’un tournoi PPA Tour Asia',
    },
    focus: '50% 30%',
    body: [
      {
        text: {
          vi: 'Pickleball dễ bắt đầu vì sân nhỏ, bóng bay chậm và đa số chơi đôi. Ngay ngày đầu bạn đã có thể chơi một trận đúng nghĩa.',
          en: 'Pickleball is easy to start because the court is small, the ball is slow and most people play doubles. You can enjoy a real game on your first day.',
          ko: '피클볼은 코트가 작고 공이 느리며 대부분 복식으로 진행돼 시작하기 쉽습니다. 첫날에도 충분히 진짜 경기를 즐길 수 있습니다.',
          zh: '匹克球很容易上手：场地小、球速慢，而且大多打双打。第一天就能享受真正的比赛乐趣。',
          es: 'El pickleball es fácil de empezar porque la pista es pequeña, la bola es lenta y se juega casi siempre en dobles. Disfrutarás de un partido real desde el primer día.',
          fr: 'Le pickleball est simple à démarrer : petit terrain, balle lente et jeu souvent en double. Vous profitez d’un vrai match dès le premier jour.',
        },
      },
      {
        heading: {
          vi: 'Bốn luật cần nhớ',
          en: 'Four rules to remember',
          ko: '기억할 네 가지 규칙',
          zh: '记住四条规则',
          es: 'Cuatro reglas básicas',
          fr: 'Quatre règles à retenir',
        },
        text: {
          vi: 'Giao bóng từ dưới lên, chéo sân. Để bóng nảy một lần ở mỗi bên rồi mới được đánh bóng trên không. Không đánh bóng trên không khi đứng trong vùng bếp, tức khu vực sát lưới. Ván đấu thường đến 11 điểm và phải hơn hai điểm.',
          en: 'Serve underhand, diagonally across the court. Let the ball bounce once on each side before anyone hits it in the air. Do not volley while standing in the kitchen, the area next to the net. Games usually go to 11 points, and you need to win by two.',
          ko: '서브는 언더핸드로 대각선 방향에 넣습니다. 양쪽에서 한 번씩 바운드된 뒤에 발리가 가능합니다. 네트 앞 키친 구역 안에서는 발리할 수 없습니다. 보통 11점 선취에 2점 차로 승리합니다.',
          zh: '下手发球并斜线发至对方区域。双方各落地弹跳一次后才可凌空击球。站在网前厨房区内不能凌空截击。每局通常先得 11 分且领先 2 分获胜。',
          es: 'Saca por debajo y en diagonal. Deja botar la bola una vez en cada lado antes de volear. No volees dentro de la “cocina” junto a la red. Normalmente gana quien llega a 11 puntos con ventaja de dos.',
          fr: 'Servez par en dessous en diagonale. Laissez rebondir une fois de chaque côté avant de jouer à la volée. Ne faites pas de volée dans la « cuisine » près du filet. On joue souvent en 11 points avec deux points d’écart.',
        },
      },
      {
        heading: {
          vi: 'Mặc gì, mang gì',
          en: 'What to wear and bring',
          ko: '복장과 준비물',
          zh: '穿搭与装备',
          es: 'Qué llevar puesto',
          fr: 'Tenue et matériel',
        },
        text: {
          vi: 'Mang giày sân cứng hoặc giày tennis, vì giày chạy dễ lật cổ chân khi di chuyển ngang. Đem nước, khăn và mũ. Nhiều sân cho mượn hoặc thuê vợt, nên hỏi trước khi mua.',
          en: 'Wear court or tennis shoes, because running shoes can roll when you move sideways. Bring water, a towel and a hat. Many courts lend or rent paddles, so ask before you buy one.',
          ko: '옆으로 움직일 때 발목이 꺾일 수 있어 러닝화 대신 코트화나 테니스화를 신으세요. 물, 수건, 모자를 챙기세요. 많은 코트가 패들을 대여해 주니 먼저 문의해 보세요.',
          zh: '请穿网球鞋或场地鞋，跑步鞋在横向移动时容易崴脚。带上水、毛巾和帽子。很多球场提供球拍租借，购买前可以先问问。',
          es: 'Usa zapatillas de pista o tenis, ya que las de correr pueden torcerse en desplazamientos laterales. Lleva agua, toalla y gorra. Muchas pistas prestan o alquilan palas.',
          fr: 'Portez des chaussures de tennis ou de salle plutôt que de running pour les appuis latéraux. Prenez de l’eau, une serviette et une casquette. Beaucoup de clubs prêtent ou louent des raquettes.',
        },
      },
      {
        heading: {
          vi: 'Vào sân cùng mọi người',
          en: 'Joining a game',
          ko: '경기에 참여하기',
          zh: '加入球局',
          es: 'Unirte a una partida',
          fr: 'Rejoindre une partie',
        },
        text: {
          vi: 'Cứ nói đây là lần đầu bạn chơi, mọi người thường rất nhiệt tình với người mới. Đọc điểm trước mỗi lần giao bóng, trả bóng lăn sang từ sân bên và chạm vợt chào nhau khi hết ván.',
          en: 'Say it is your first time. People are usually kind to beginners. Call the score before each serve, return balls that roll in from the next court, and tap paddles at the net when the game ends.',
          ko: '처음이라고 편하게 말하세요. 대부분 초보자에게 친절합니다. 서브 전 점수를 외치고, 옆 코트에서 넘어온 공을 돌려주며, 경기가 끝나면 네트에서 패들을 맞대 인사합니다.',
          zh: '大方说明自己是新手，大家通常都很友善。发球前报比分，把邻场滚来的球传回去，赛后在网前轻碰球拍致意。',
          es: 'Di que es tu primera vez; suelen ser muy amables con los principiantes. Canta el marcador antes de sacar, devuelve las bolas de la pista vecina y choca las palas en la red al terminar.',
          fr: 'Précisez que c’est votre première fois, l’accueil est presque toujours chaleureux. Annoncez le score avant de servir, rendez les balles du court voisin et touchez vos raquettes au filet à la fin.',
        },
      },
    ],
  },
  {
    id: 'hyrox',
    slug: { en: 'getting-ready-for-hyrox-hanoi', vi: 'chuan-bi-cho-hyrox-ha-noi' },
    topic: {
      vi: 'Tập luyện',
      en: 'Training',
      ko: '트레이닝',
      zh: '训练指南',
      es: 'Entrenamiento',
      fr: 'Entraînement',
    },
    title: {
      plain: {
        vi: 'Chuẩn bị cho',
        en: 'Getting ready for',
        ko: '완주를 위한',
        zh: '备战',
        es: 'Preparándose para',
        fr: 'Se préparer pour',
      },
      italic: {
        vi: 'HYROX Hà Nội',
        en: 'HYROX Hanoi',
        ko: 'HYROX 하노이',
        zh: 'HYROX 河内站',
        es: 'HYROX Hanói',
        fr: 'HYROX Hanoï',
      },
    },
    summary: {
      vi: 'Xách tạ, đẩy xe trượt và chạy đều: nên tập gì trước ngày thi.',
      en: 'Carries, sleds and steady running: what to practise before race day.',
      ko: '캐리, 슬레드, 꾸준한 러닝: 대회 전에 무엇을 연습해야 할까요.',
      zh: '负重行走、推雪橇与稳定配速跑：比赛前应该怎么练。',
      es: 'Cargas, trineo y carrera constante: qué practicar antes del día de la prueba.',
      fr: 'Portés, traîneau et course régulière : quoi travailler avant le jour J.',
    },
    image: '/images/training-walk.webp',
    imageAlt: {
      vi: 'Một phụ nữ xách hai quả tạ đi trên lối dưới hàng cọ',
      en: 'A woman carrying two dumbbells on a path under palm trees',
      ko: '야자수 아래 길에서 덤벨 두 개를 들고 걷는 여성',
      zh: '一位女性在棕榈树下提着两个哑铃行走',
      es: 'Una mujer cargando dos mancuernas por un sendero bajo palmeras',
      fr: 'Une femme portant deux haltères sur un chemin bordé de palmiers',
    },
    focus: '50% 30%',
    body: [
      {
        text: {
          vi: 'HYROX có thể thức giống nhau ở mọi nơi: chạy 1 km, hoàn thành một trạm bài tập, lặp lại đủ tám lần. Cuộc đua này dành cho người bền bỉ hơn là người xuất phát nhanh.',
          en: 'HYROX has the same format everywhere: run 1 km, finish a workout station, and repeat until you have done eight of each. The race rewards steady people more than fast starters.',
          ko: 'HYROX는 전 세계 어디서나 같은 방식입니다. 1km 달리기와 워크아웃 스테이션 1개를 총 8번 반복합니다. 초반에 빠른 사람보다 끝까지 페이스를 지키는 사람이 유리합니다.',
          zh: 'HYROX 全球赛制统一：跑 1 公里，完成一个体能站点，交替重复 8 轮。这场比赛奖励的是稳定配速，而不是一味猛冲。',
          es: 'HYROX tiene el mismo formato en todas partes: corre 1 km, completa una estación de fuerza y repite ocho veces. Premia la constancia más que salir rápido.',
          fr: 'HYROX suit le même format partout : 1 km de course puis une station, répété huit fois. La course récompense la régularité plutôt que les départs rapides.',
        },
      },
      {
        heading: {
          vi: 'Tám trạm bài tập',
          en: 'The eight stations',
          ko: '8개 스테이션',
          zh: '八个体能站点',
          es: 'Las ocho estaciones',
          fr: 'Les huit stations',
        },
        text: {
          vi: 'Theo thứ tự gồm: SkiErg, đẩy xe trượt, kéo xe trượt, burpee bật xa, chèo máy, xách tạ đi bộ, chùng chân với bao cát và ném bóng tường. Hãy thử mỗi trạm ít nhất một lần trước ngày thi để không bị bỡ ngỡ.',
          en: 'In order, they are the SkiErg, sled push, sled pull, burpee broad jumps, rowing, farmers carry, sandbag lunges and wall balls. Try each one at least once before race day, so nothing feels new.',
          ko: '순서대로 스키에르그, 슬레드 푸시, 슬레드 풀, 버피 브로드 점프, 로잉, 파머스 캐리, 샌드백 런지, 월볼입니다. 대회 전에 최소 한 번씩은 모두 경험해 두세요.',
          zh: '按顺序分别是：滑雪机、推雪橇、拉雪橇、波比跳远、划船机、农夫行走、沙袋箭步蹲和药球掷墙。赛前至少把每一项都试练一次。',
          es: 'En orden: SkiErg, empuje de trineo, arrastre de trineo, burpees con salto, remo, paseo del granjero, zancadas con saco y lanzamientos de balón. Pruébalas todas al menos una vez antes.',
          fr: 'Dans l’ordre : SkiErg, poussée et tirage de traîneau, burpees sautés, rameur, marche du fermier, fentes avec sac lesté et wall balls. Essayez-les toutes au moins une fois avant.',
        },
      },
      {
        heading: {
          vi: 'Một tuần tập đơn giản',
          en: 'A simple training week',
          ko: '간단한 주간 훈련표',
          zh: '简洁的周训练计划',
          es: 'Una semana sencilla',
          fr: 'Une semaine type simple',
        },
        text: {
          vi: 'Gồm một buổi chạy nhẹ, một buổi chạy có vài đoạn nhanh, một buổi tập sức mạnh và một buổi kết hợp cả hai. Để một ngày nghỉ giữa hai buổi nặng nhất. Tăng dần từ từ và dừng lại nếu thấy đau.',
          en: 'Plan one easy run, one run with short faster parts, one strength session, and one session that mixes both. Keep a rest day between the two hardest ones. Build up slowly, and stop if something hurts.',
          ko: '가벼운 러닝 1회, 짧은 인터벌 러닝 1회, 근력 운동 1회, 복합 훈련 1회로 구성해 보세요. 가장 힘든 두 세션 사이에는 휴식일을 두고 통증이 있으면 중단하세요.',
          zh: '安排一次轻松跑、一次含短间歇的跑步、一次力量训练以及一次混合训练。两次高强度之间留出休息日，如有疼痛请及时停止。',
          es: 'Planea un rodaje suave, una sesión con tramos rápidos, una de fuerza y una combinada. Deja un día de descanso entre las dos más duras y para si sientes dolor.',
          fr: 'Prévoyez une sortie douce, une séance avec accélérations, une de renforcement et une séance mixte. Gardez un jour de repos entre les deux plus intenses et arrêtez en cas de douleur.',
        },
      },
      {
        heading: {
          vi: 'Trong ngày thi',
          en: 'On the day',
          ko: '대회 당일',
          zh: '比赛当天',
          es: 'El día de la prueba',
          fr: 'Le jour J',
        },
        text: {
          vi: 'Chạy chặng đầu chậm hơn bạn muốn. Ở mỗi trạm, nghỉ ngắn và sớm thay vì dừng lâu một lần. Mới thi lần đầu? Nội dung đôi cho phép bạn chia sẻ các trạm với bạn đồng hành. Nếu có bệnh lý hoặc lâu chưa tập, hãy hỏi bác sĩ trước.',
          en: 'Start the first run slower than you want to. Take small, early breaks at each station instead of one long stop. New to racing? Doubles lets you share the stations with a partner. If you have a health condition or have not trained for a while, talk to a doctor first.',
          ko: '첫 러닝은 생각보다 천천히 시작하세요. 각 스테이션에서는 길게 쉬기보다 짧게 자주 끊어 가세요. 처음이라면 파트너와 나누어 하는 더블 부문을 추천합니다. 기저질환이 있다면 먼저 의사와 상담하세요.',
          zh: '第一段跑步要比你预想的更慢。在每个站点尽早做短暂休息，而不是撑到崩溃后久停。首次参赛可以考虑双人组共同分担。有健康顾虑请先咨询医生。',
          es: 'Empieza la primera carrera más lento de lo que te apetece. Haz pausas cortas pronto en cada estación en vez de parar mucho tiempo. En dobles puedes repartir las estaciones con tu pareja.',
          fr: 'Démarrez le premier kilomètre plus lentement que souhaité. Faites de courtes pauses tôt sur chaque station plutôt qu’un long arrêt. En duo, vous partagez les ateliers avec un partenaire.',
        },
      },
    ],
  },
  {
    id: 'stretch',
    slug: { en: 'a-gentle-morning-stretch', vi: 'gian-co-nhe-buoi-sang' },
    topic: {
      vi: 'Buổi sáng chậm',
      en: 'Slow mornings',
      ko: '느긋한 아침',
      zh: '慢节奏清晨',
      es: 'Mañanas lentas',
      fr: 'Matins doux',
    },
    title: {
      plain: {
        vi: 'Giãn cơ nhẹ nhàng',
        en: 'A gentle stretch',
        ko: '하루를 여는',
        zh: '轻柔伸展',
        es: 'Estiramiento suave',
        fr: 'Étirement doux',
      },
      italic: {
        vi: 'để bắt đầu ngày mới',
        en: 'to start your day',
        ko: '가벼운 스트레칭',
        zh: '开启新的一天',
        es: 'para empezar el día',
        fr: 'pour bien démarrer',
      },
    },
    summary: {
      vi: 'Vài động tác dễ cho buổi sáng cứng người, không cần dụng cụ.',
      en: 'Easy moves for stiff mornings, no equipment needed.',
      ko: '몸이 뻣뻣한 아침에 도구 없이 따라 하는 쉬운 동작들.',
      zh: '无需器材，适合晨起僵硬身体的简单伸展动作。',
      es: 'Movimientos sencillos para mañanas rígidas, sin material.',
      fr: 'Des gestes simples pour les réveils raides, sans matériel.',
    },
    image: '/images/paddleboard-stretch.webp',
    imageAlt: {
      vi: 'Một phụ nữ giãn cơ về phía trước trên ván SUP trong nắng ấm',
      en: 'A woman stretching forward on a paddleboard in warm light',
      ko: '따뜻한 햇살 아래 패들보드 위에서 앞으로 스트레칭하는 여성',
      zh: '一位女性在温暖光线下在浆板上向前伸展',
      es: 'Una mujer estirando hacia delante en una tabla de paddle con luz cálida',
      fr: 'Une femme s’étirant vers l’avant sur un paddle sous une lumière douce',
    },
    focus: '50% 45%',
    body: [
      {
        text: {
          vi: 'Không cần thảm, video hay giáo án. Dành khoảng năm phút, chuyển động chậm và thở vài nhịp thật êm ở mỗi tư thế.',
          en: 'You do not need a mat, a video or a plan. Give yourself about five minutes, move slowly, and take a few calm breaths in each position.',
          ko: '매트나 영상, 거창한 계획이 필요 없습니다. 5분 정도만 내어 천천히 움직이고 자세마다 깊고 편안하게 호흡하세요.',
          zh: '不需要瑜伽垫、视频或复杂计划。留出五分钟左右，放慢节奏，在每个动作里轻柔呼吸几次。',
          es: 'No necesitas esterilla, vídeo ni plan. Dedícate unos cinco minutos, muévete despacio y respira con calma en cada postura.',
          fr: 'Pas besoin de tapis, de vidéo ni de programme. Accordez-vous cinq minutes, bougez lentement et respirez calmement dans chaque posture.',
        },
      },
      {
        heading: {
          vi: 'Vươn tay và nghiêng người',
          en: 'Reach and lean',
          ko: '팔 뻗고 기울이기',
          zh: '举手侧倾',
          es: 'Estirar e inclinar',
          fr: 'S’étirer et incliner',
        },
        text: {
          vi: 'Đứng thẳng, vươn hai tay lên cao. Nắm một cổ tay và nghiêng nhẹ sang bên, rồi đổi bên. Bạn nên thấy phần sườn được kéo dài, không phải nhói ở lưng.',
          en: 'Stand tall and reach both arms up. Hold one wrist and lean gently to the side, then change sides. You should feel length along your ribs, not a pinch in your back.',
          ko: '곧게 서서 두 팔을 위로 뻗으세요. 한쪽 손목을 잡고 부드럽게 옆으로 기울인 뒤 반대쪽도 반복합니다. 허리가 찌릿하지 않고 옆구리가 길어지는 느낌이면 됩니다.',
          zh: '站直并高举双臂，握住一侧手腕轻柔侧倾，再换另一侧。感受肋侧被拉长，而不是腰背刺痛。',
          es: 'Ponte recto y levanta ambos brazos. Sujeta una muñeca e inclínate suavemente a un lado y luego al otro. Debes sentir longitud en las costillas, sin pellizcos en la espalda.',
          fr: 'Tenez-vous droit et levez les deux bras. Saisissez un poignet et inclinez-vous doucement sur le côté, puis changez. Sentez l’allongement des côtes, sans pincement lombaire.',
        },
      },
      {
        heading: {
          vi: 'Mở ngực',
          en: 'Open your chest',
          ko: '가슴 열기',
          zh: '打开胸腔',
          es: 'Abrir el pecho',
          fr: 'Ouvrir la poitrine',
        },
        text: {
          vi: 'Đan hai tay sau lưng, hoặc cầm một chiếc khăn. Hạ vai xuống và nâng ngực lên. Động tác này rất dễ chịu nếu bạn ngồi bàn giấy nhiều.',
          en: 'Link your hands behind your back, or hold a towel between them. Draw your shoulders down and lift your chest. This feels especially good if you sit at a desk.',
          ko: '등 뒤에서 깍지를 끼거나 수건을 잡으세요. 어깨를 내리고 가슴을 활짝 엽니다. 책상에 오래 앉아 있는 분들께 특히 좋습니다.',
          zh: '在背后十指相扣或拉住一条毛巾，沉肩挺胸。久坐办公人群做这个动作会特别舒服。',
          es: 'Entrelaza las manos detrás de la espalda o sujeta una toalla. Baja los hombros y eleva el pecho; ideal si pasas muchas horas sentado.',
          fr: 'Croisez les doigts derrière le dos ou tenez une serviette. Abaissez les épaules et ouvrez la poitrine : idéal après de longues heures assis.',
        },
      },
      {
        heading: {
          vi: 'Gập người và nghỉ',
          en: 'Fold and rest',
          ko: '숙이고 쉬기',
          zh: '前屈放松',
          es: 'Flexión y descanso',
          fr: 'Se pencher et relâcher',
        },
        text: {
          vi: 'Gập nhẹ gối, cúi người về trước, thả lỏng đầu và tay. Cuộn người lên thật chậm. Kết thúc trên sàn, hai gối mở, tay duỗi về trước, và ở lại bao lâu tùy thích.',
          en: 'Bend your knees and fold forward, letting your head and arms hang. Roll up slowly. Finish on the floor with your knees apart and arms stretched in front of you, and stay as long as you like.',
          ko: '무릎을 살짝 굽혀 상체를 숙이고 머리와 팔에 힘을 빼세요. 천천히 말아 올라온 뒤 바닥에 무릎을 벌리고 앉아 팔을 앞으로 뻗어 편히 쉽니다.',
          zh: '微曲双膝向前弯腰，让头和手臂自然垂落。再缓缓卷起起身，最后跪坐张开双膝、双臂前伸在地面放松。',
          es: 'Flexiona las rodillas e inclínate hacia delante soltando cabeza y brazos. Sube vértebra a vértebra y termina en el suelo con las rodillas separadas y brazos estirados al frente.',
          fr: 'Fléchissez les genoux et penchez-vous en avant, tête et bras relâchés. Remontez lentement et terminez au sol, genoux écartés et bras tendus devant vous.',
        },
      },
      {
        text: {
          vi: 'Giãn cơ không bao giờ nên gây đau. Bỏ qua động tác khiến bạn đau hoặc chóng mặt, và hỏi bác sĩ hoặc chuyên viên vật lý trị liệu nếu bạn có chấn thương hoặc đang mang thai.',
          en: 'Stretching should never hurt. Skip any move that causes pain or dizziness, and ask a doctor or physiotherapist if you have an injury or are pregnant.',
          ko: '스트레칭은 아프지 않아야 합니다. 통증이나 어지럼증이 느껴지는 동작은 건너뛰고, 부상이 있거나 임신 중이라면 전문가와 상의하세요.',
          zh: '伸展绝不应该伴随疼痛。跳过引起疼痛或头晕的动作；如有伤病或处于孕期，请先咨询医生或物理治疗师。',
          es: 'Estirar nunca debería doler. Omite cualquier postura que cause dolor o mareo y consulta a un médico o fisioterapeuta si tienes una lesión o estás embarazada.',
          fr: 'S’étirer ne doit jamais faire mal. Évitez tout mouvement douloureux ou qui donne le vertige, et demandez conseil à un professionnel en cas de blessure ou de grossesse.',
        },
      },
    ],
  },
];
