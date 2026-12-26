import type { Text } from '../utils/routes';
import type { Kind } from './events';

export interface Sport {
  id: string;
  tab: Text;
  title: { plain: Text; italic: Text };
  text: Text;
  bring: Text;
  image: string;
  imageAlt: Text;
  focus: string;
  /** The next Việt Nam event of this kind shows by itself. */
  kind: Kind;
  /** The button opens a story from data/stories.ts, or a guide from data/guides.ts. */
  story?: string;
  guide: string;
  /** Background of the open tab and its text block. */
  tone: string;
  /** Background of the "Next up" block. */
  tone2: string;
}

/** The tabs at the top of the front page. */
export const SPORTS: Sport[] = [
  {
    id: 'running', kind: 'running', guide: 'running', tone: 'bg-aqua', tone2: 'bg-seafoam',
    tab: { en: 'Running', vi: 'Chạy bộ' },
    title: { plain: { en: 'Find your', vi: 'Tìm nhịp chạy' }, italic: { en: 'easy pace', vi: 'của riêng bạn' } },
    text: { en: 'Run slowly enough to chat, early enough to beat the heat, and with people who wait for each other.', vi: 'Chạy đủ chậm để trò chuyện, đủ sớm để tránh nắng, và chạy cùng những người biết chờ nhau.' },
    bring: { en: 'Comfortable running shoes, water, and something bright if it is still dark.', vi: 'Giày chạy thoải mái, nước uống và áo sáng màu nếu trời còn tối.' },
    image: '/images/sea.webp', focus: '50% 60%',
    imageAlt: { en: 'Small boats on a calm blue sea in the early morning', vi: 'Những chiếc thuyền nhỏ trên mặt biển xanh lặng buổi sớm' },
  },
  {
    id: 'pilates-yoga', kind: 'wellness', guide: 'yoga', tone: 'bg-seafoam', tone2: 'bg-aqua',
    tab: { en: 'Pilates and yoga', vi: 'Pilates và yoga' },
    title: { plain: { en: 'Reach up,', vi: 'Vươn lên,' }, italic: { en: 'breathe out', vi: 'thở ra' } },
    text: { en: 'Yoga links movement with breath. Pilates builds a strong, steady middle. Both feel good after a long day at a desk.', vi: 'Yoga kết nối chuyển động với hơi thở. Pilates giúp vùng bụng và lưng khỏe, vững hơn. Cả hai đều dễ chịu sau một ngày dài ngồi bàn giấy.' },
    bring: { en: 'Clothes you can stretch in, a towel and grip socks for reformer Pilates. Studios usually have mats.', vi: 'Quần áo co giãn, khăn và tất chống trượt nếu tập Pilates với máy. Phòng tập thường có sẵn thảm.' },
    image: '/images/paddleboard-stretch.webp', focus: '50% 40%',
    imageAlt: { en: 'A woman stretching forward on a paddleboard in warm light', vi: 'Một phụ nữ giãn cơ về phía trước trên ván SUP trong nắng ấm' },
  },
  {
    id: 'hybrid-hyrox', kind: 'hyrox', guide: 'strength', story: 'hyrox', tone: 'bg-foam', tone2: 'bg-sun',
    tab: { en: 'Hybrid and HYROX', vi: 'Hybrid và HYROX' },
    title: { plain: { en: 'Run, lift,', vi: 'Chạy, nâng tạ,' }, italic: { en: 'repeat', vi: 'rồi lặp lại' } },
    text: { en: 'Hybrid training mixes running with strength work. HYROX turns that mix into a race you can do alone or with a partner.', vi: 'Tập hybrid kết hợp chạy bộ với tập sức mạnh. HYROX biến sự kết hợp đó thành cuộc đua, thi một mình hoặc cùng bạn.' },
    bring: { en: 'Shoes with good grip, a towel and plenty of water. Ask a coach to show you each movement first.', vi: 'Giày bám tốt, khăn và nhiều nước. Nhờ huấn luyện viên hướng dẫn từng động tác trước khi tập.' },
    image: '/images/training-walk.webp', focus: '50% 28%',
    imageAlt: { en: 'A woman carrying two dumbbells on a path under palm trees', vi: 'Một phụ nữ xách hai quả tạ đi trên lối dưới hàng cọ' },
  },
  {
    id: 'pickleball', kind: 'pickleball', guide: 'pickleball', story: 'pickleball', tone: 'bg-sun', tone2: 'bg-foam',
    tab: { en: 'Pickleball', vi: 'Pickleball' },
    title: { plain: { en: 'Bring a friend,', vi: 'Rủ thêm bạn,' }, italic: { en: 'or make one', vi: 'hoặc kết bạn mới' } },
    text: { en: 'A small court, a slow ball and mostly doubles. You can enjoy a real game on your first day.', vi: 'Sân nhỏ, bóng chậm và chủ yếu đánh đôi. Ngay ngày đầu bạn đã có thể chơi một trận đúng nghĩa.' },
    bring: { en: 'Court shoes, water and a hat. Many courts lend or rent paddles, so ask before you buy one.', vi: 'Giày sân cứng, nước và mũ. Nhiều sân cho mượn hoặc thuê vợt, nên hỏi trước khi mua.' },
    image: '/images/pickleball-player.webp', focus: '50% 12%',
    imageAlt: { en: 'A pickleball player waiting for the ball, paddle ready', vi: 'Người chơi pickleball cầm vợt chờ bóng' },
  },
];
