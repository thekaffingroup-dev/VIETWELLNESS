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
    topic: { en: 'Slow mornings', vi: 'Buổi sáng chậm' },
    title: { plain: { en: 'Mornings', vi: 'Buổi sáng' }, italic: { en: 'on the water', vi: 'trên mặt nước' } },
    summary: {
      en: 'What a paddleboard meditation class feels like, and how to find your balance on your first try.',
      vi: 'Một buổi thiền trên ván SUP diễn ra thế nào, và cách giữ thăng bằng ngay lần đầu.',
    },
    image: '/images/paddleboard-meditation.webp',
    imageAlt: { en: 'A meditation class sitting on paddleboards in a pool', vi: 'Lớp thiền ngồi trên ván SUP giữa hồ bơi' },
    focus: '66% 40%',
    body: [
      { text: {
        en: 'The board moves before you do. That is the first surprise of meditating on water: sitting still takes a little work, and the work is what quiets your mind.',
        vi: 'Tấm ván chuyển động trước cả bạn. Đó là điều bất ngờ đầu tiên khi thiền trên nước: ngồi yên cũng cần một chút sức, và chính điều đó làm đầu óc lắng lại.',
      } },
      { heading: { en: 'What happens in a class', vi: 'Một buổi học diễn ra thế nào' }, text: {
        en: 'Beginner classes usually take place in a pool or another calm stretch of water, with the boards tied or anchored so they do not drift. You start seated, breathe slowly, then add simple stretches from hands and knees. Standing up is always optional.',
        vi: 'Lớp cho người mới thường ở hồ bơi hoặc vùng nước lặng, ván được buộc hoặc neo để không trôi. Bạn bắt đầu ở tư thế ngồi, thở chậm, rồi thêm vài động tác giãn cơ khi quỳ chống tay. Đứng lên hay không là tùy bạn.',
      } },
      { heading: { en: 'Finding your balance', vi: 'Giữ thăng bằng' }, text: {
        en: 'Sit or kneel over the middle of the board, near the handle. Keep your knees apart, look at one fixed point and let your hips move with the water. If the board wobbles, breathe out and lower your body. And if you fall in, laugh and climb back on.',
        vi: 'Ngồi hoặc quỳ ngay giữa ván, gần tay cầm. Mở rộng hai gối, nhìn vào một điểm cố định và để hông chuyển động theo mặt nước. Ván lắc thì thở ra và hạ thấp người. Lỡ rơi xuống nước thì cứ cười rồi leo lên lại.',
      } },
      { heading: { en: 'What to bring', vi: 'Mang theo gì' }, text: {
        en: 'Clothes that can get wet, a towel, sunscreen, water and a dry bag for your phone. Tell the teacher before class if you are not a confident swimmer, and ask for a life jacket.',
        vi: 'Đồ có thể ướt, khăn, kem chống nắng, nước uống và túi chống nước cho điện thoại. Nếu bơi chưa vững, hãy nói với người hướng dẫn trước giờ học và mặc áo phao.',
      } },
    ],
  },
  {
    id: 'pickleball',
    slug: { en: 'your-first-pickleball-game', vi: 'tran-pickleball-dau-tien' },
    topic: { en: 'Social sport', vi: 'Thể thao kết nối' },
    title: { plain: { en: 'Your first pickleball game,', vi: 'Trận pickleball đầu tiên,' }, italic: { en: 'from kit to etiquette', vi: 'từ dụng cụ đến phép lịch sự' } },
    summary: {
      en: 'The few rules you need, what to wear and how to join a game when you do not know anyone.',
      vi: 'Vài luật cần nhớ, mặc gì và cách vào sân khi chưa quen ai.',
    },
    image: '/images/pickleball-player.webp',
    imageAlt: { en: 'A pickleball player waiting for the ball, paddle ready', vi: 'Người chơi pickleball cầm vợt chờ bóng' },
    focus: '50% 24%',
    body: [
      { text: {
        en: 'Pickleball is easy to start because the court is small, the ball is slow and most people play doubles. You can enjoy a real game on your first day.',
        vi: 'Pickleball dễ bắt đầu vì sân nhỏ, bóng bay chậm và đa số chơi đôi. Ngay ngày đầu bạn đã có thể chơi một trận đúng nghĩa.',
      } },
      { heading: { en: 'Four rules to remember', vi: 'Bốn luật cần nhớ' }, text: {
        en: 'Serve underhand, diagonally across the court. Let the ball bounce once on each side before anyone hits it in the air. Do not volley while standing in the kitchen, the area next to the net. Games usually go to 11 points, and you need to win by two.',
        vi: 'Giao bóng từ dưới lên, chéo sân. Để bóng nảy một lần ở mỗi bên rồi mới được đánh bóng trên không. Không đánh bóng trên không khi đứng trong vùng bếp, tức khu vực sát lưới. Ván đấu thường đến 11 điểm và phải hơn hai điểm.',
      } },
      { heading: { en: 'What to wear and bring', vi: 'Mặc gì, mang gì' }, text: {
        en: 'Wear court or tennis shoes, because running shoes can roll when you move sideways. Bring water, a towel and a hat. Many courts lend or rent paddles, so ask before you buy one.',
        vi: 'Mang giày sân cứng hoặc giày tennis, vì giày chạy dễ lật cổ chân khi di chuyển ngang. Đem nước, khăn và mũ. Nhiều sân cho mượn hoặc thuê vợt, nên hỏi trước khi mua.',
      } },
      { heading: { en: 'Joining a game', vi: 'Vào sân cùng mọi người' }, text: {
        en: 'Say it is your first time. People are usually kind to beginners. Call the score before each serve, return balls that roll in from the next court, and tap paddles at the net when the game ends.',
        vi: 'Cứ nói đây là lần đầu bạn chơi, mọi người thường rất nhiệt tình với người mới. Đọc điểm trước mỗi lần giao bóng, trả bóng lăn sang từ sân bên và chạm vợt chào nhau khi hết ván.',
      } },
    ],
  },
  {
    id: 'hyrox',
    slug: { en: 'getting-ready-for-hyrox-hanoi', vi: 'chuan-bi-cho-hyrox-ha-noi' },
    topic: { en: 'Training', vi: 'Tập luyện' },
    title: { plain: { en: 'Getting ready for', vi: 'Chuẩn bị cho' }, italic: { en: 'HYROX Hanoi', vi: 'HYROX Hà Nội' } },
    summary: {
      en: 'Carries, sleds and steady running: what to practise before race day.',
      vi: 'Xách tạ, đẩy xe trượt và chạy đều: nên tập gì trước ngày thi.',
    },
    image: '/images/training-walk.webp',
    imageAlt: { en: 'A woman carrying two dumbbells on a path under palm trees', vi: 'Một phụ nữ xách hai quả tạ đi trên lối dưới hàng cọ' },
    focus: '50% 30%',
    body: [
      { text: {
        en: 'HYROX has the same format everywhere: run 1 km, finish a workout station, and repeat until you have done eight of each. The race rewards steady people more than fast starters.',
        vi: 'HYROX có thể thức giống nhau ở mọi nơi: chạy 1 km, hoàn thành một trạm bài tập, lặp lại đủ tám lần. Cuộc đua này dành cho người bền bỉ hơn là người xuất phát nhanh.',
      } },
      { heading: { en: 'The eight stations', vi: 'Tám trạm bài tập' }, text: {
        en: 'In order, they are the SkiErg, sled push, sled pull, burpee broad jumps, rowing, farmers carry, sandbag lunges and wall balls. Try each one at least once before race day, so nothing feels new.',
        vi: 'Theo thứ tự gồm: SkiErg, đẩy xe trượt, kéo xe trượt, burpee bật xa, chèo máy, xách tạ đi bộ, chùng chân với bao cát và ném bóng tường. Hãy thử mỗi trạm ít nhất một lần trước ngày thi để không bị bỡ ngỡ.',
      } },
      { heading: { en: 'A simple training week', vi: 'Một tuần tập đơn giản' }, text: {
        en: 'Plan one easy run, one run with short faster parts, one strength session, and one session that mixes both. Keep a rest day between the two hardest ones. Build up slowly, and stop if something hurts.',
        vi: 'Gồm một buổi chạy nhẹ, một buổi chạy có vài đoạn nhanh, một buổi tập sức mạnh và một buổi kết hợp cả hai. Để một ngày nghỉ giữa hai buổi nặng nhất. Tăng dần từ từ và dừng lại nếu thấy đau.',
      } },
      { heading: { en: 'On the day', vi: 'Trong ngày thi' }, text: {
        en: 'Start the first run slower than you want to. Take small, early breaks at each station instead of one long stop. New to racing? Doubles lets you share the stations with a partner. If you have a health condition or have not trained for a while, talk to a doctor first.',
        vi: 'Chạy chặng đầu chậm hơn bạn muốn. Ở mỗi trạm, nghỉ ngắn và sớm thay vì dừng lâu một lần. Mới thi lần đầu? Nội dung đôi cho phép bạn chia sẻ các trạm với bạn đồng hành. Nếu có bệnh lý hoặc lâu chưa tập, hãy hỏi bác sĩ trước.',
      } },
    ],
  },
  {
    id: 'stretch',
    slug: { en: 'a-gentle-morning-stretch', vi: 'gian-co-nhe-buoi-sang' },
    topic: { en: 'Slow mornings', vi: 'Buổi sáng chậm' },
    title: { plain: { en: 'A gentle stretch', vi: 'Giãn cơ nhẹ nhàng' }, italic: { en: 'to start your day', vi: 'để bắt đầu ngày mới' } },
    summary: { en: 'Easy moves for stiff mornings, no equipment needed.', vi: 'Vài động tác dễ cho buổi sáng cứng người, không cần dụng cụ.' },
    image: '/images/paddleboard-stretch.webp',
    imageAlt: { en: 'A woman stretching forward on a paddleboard in warm light', vi: 'Một phụ nữ giãn cơ về phía trước trên ván SUP trong nắng ấm' },
    focus: '50% 45%',
    body: [
      { text: {
        en: 'You do not need a mat, a video or a plan. Give yourself about five minutes, move slowly, and take a few calm breaths in each position.',
        vi: 'Không cần thảm, video hay giáo án. Dành khoảng năm phút, chuyển động chậm và thở vài nhịp thật êm ở mỗi tư thế.',
      } },
      { heading: { en: 'Reach and lean', vi: 'Vươn tay và nghiêng người' }, text: {
        en: 'Stand tall and reach both arms up. Hold one wrist and lean gently to the side, then change sides. You should feel length along your ribs, not a pinch in your back.',
        vi: 'Đứng thẳng, vươn hai tay lên cao. Nắm một cổ tay và nghiêng nhẹ sang bên, rồi đổi bên. Bạn nên thấy phần sườn được kéo dài, không phải nhói ở lưng.',
      } },
      { heading: { en: 'Open your chest', vi: 'Mở ngực' }, text: {
        en: 'Link your hands behind your back, or hold a towel between them. Draw your shoulders down and lift your chest. This feels especially good if you sit at a desk.',
        vi: 'Đan hai tay sau lưng, hoặc cầm một chiếc khăn. Hạ vai xuống và nâng ngực lên. Động tác này rất dễ chịu nếu bạn ngồi bàn giấy nhiều.',
      } },
      { heading: { en: 'Fold and rest', vi: 'Gập người và nghỉ' }, text: {
        en: 'Bend your knees and fold forward, letting your head and arms hang. Roll up slowly. Finish on the floor with your knees apart and arms stretched in front of you, and stay as long as you like.',
        vi: 'Gập nhẹ gối, cúi người về trước, thả lỏng đầu và tay. Cuộn người lên thật chậm. Kết thúc trên sàn, hai gối mở, tay duỗi về trước, và ở lại bao lâu tùy thích.',
      } },
      { text: {
        en: 'Stretching should never hurt. Skip any move that causes pain or dizziness, and ask a doctor or physiotherapist if you have an injury or are pregnant.',
        vi: 'Giãn cơ không bao giờ nên gây đau. Bỏ qua động tác khiến bạn đau hoặc chóng mặt, và hỏi bác sĩ hoặc chuyên viên vật lý trị liệu nếu bạn có chấn thương hoặc đang mang thai.',
      } },
    ],
  },
];
