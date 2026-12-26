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
    name: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    line: { en: 'Pickleball, studios and social runs', vi: 'Pickleball, phòng tập và chạy cộng đồng' },
    intro: {
      en: 'The city moves early and late, before and after the heat. Join a run club at sunrise, or find a lit court after work.',
      vi: 'Thành phố vận động từ sớm và đến khuya, tránh giờ nắng gắt. Chạy cùng một câu lạc bộ lúc bình minh, hoặc ra sân có đèn sau giờ làm.',
    },
    spots: [
      { name: { en: 'Tao Đàn Park', vi: 'Công viên Tao Đàn' }, text: { en: 'Tall trees and morning exercise groups, right in the centre.', vi: 'Cây cao rợp bóng và các nhóm tập buổi sáng, ngay trung tâm.' } },
      { name: { en: 'Thảo Điền', vi: 'Thảo Điền' }, text: { en: 'A riverside area known for studios, cafés and an international crowd.', vi: 'Khu ven sông có nhiều phòng tập, quán cà phê và cộng đồng quốc tế.' } },
    ],
  },
  {
    id: 'ha-noi', tone: 'bg-seafoam',
    name: { en: 'Hà Nội', vi: 'Hà Nội' },
    line: { en: 'Early laps around the lakes', vi: 'Chạy sớm quanh những hồ nước' },
    intro: {
      en: 'Hà Nội wakes up around its lakes. Go early to share the path with walkers, runners and dance groups.',
      vi: 'Hà Nội thức dậy quanh những hồ nước. Đi sớm để cùng đi bộ, chạy và tập nhảy với mọi người.',
    },
    spots: [
      { name: { en: 'Hoàn Kiếm Lake', vi: 'Hồ Hoàn Kiếm' }, text: { en: 'A short, flat lap in the old centre. The streets around it close to cars at weekends.', vi: 'Một vòng ngắn, bằng phẳng giữa trung tâm cũ. Cuối tuần, các phố quanh hồ cấm xe để đi bộ.' } },
      { name: { en: 'West Lake', vi: 'Hồ Tây' }, text: { en: 'The city’s biggest lake, good for a long run or an easy ride.', vi: 'Hồ lớn nhất thành phố, hợp để chạy dài hoặc đạp xe thong thả.' } },
    ],
  },
  {
    id: 'da-nang', tone: 'bg-foam',
    name: { en: 'Đà Nẵng', vi: 'Đà Nẵng' },
    line: { en: 'Beach mornings and a March marathon', vi: 'Buổi sáng trên biển và giải marathon tháng 3' },
    intro: {
      en: 'Sea on one side, mountains on the other. Swim, run or stretch on the sand before breakfast.',
      vi: 'Một bên là biển, một bên là núi. Bơi, chạy hoặc giãn cơ trên cát trước bữa sáng.',
    },
    spots: [
      { name: { en: 'Mỹ Khê Beach', vi: 'Biển Mỹ Khê' }, text: { en: 'A long sandy beach that fills with swimmers at sunrise. Swim between the flags.', vi: 'Bãi cát dài đông người tắm biển lúc bình minh. Nhớ bơi trong khu vực có cờ.' } },
      { name: { en: 'Sơn Trà Peninsula', vi: 'Bán đảo Sơn Trà' }, text: { en: 'Forest roads, steep climbs and wide views over the bay.', vi: 'Đường rừng, dốc đứng và tầm nhìn rộng ra vịnh.' } },
    ],
  },
  {
    id: 'lam-dong', tone: 'bg-sun',
    name: { en: 'Lâm Đồng', vi: 'Lâm Đồng' },
    line: { en: 'Highland trails and cooler air', vi: 'Đường mòn cao nguyên và không khí mát lành' },
    intro: {
      en: 'Pine forests, lakes and cool mornings around Đà Lạt make this the place to slow down or go long.',
      vi: 'Rừng thông, hồ nước và buổi sáng se lạnh quanh Đà Lạt, nơi để sống chậm lại hoặc chạy thật xa.',
    },
    spots: [
      { name: { en: 'Xuân Hương Lake', vi: 'Hồ Xuân Hương' }, text: { en: 'An easy lap in the middle of Đà Lạt for a walk or a first run at altitude.', vi: 'Một vòng dễ đi giữa lòng Đà Lạt, hợp để đi bộ hoặc chạy làm quen với độ cao.' } },
      { name: { en: 'Langbiang', vi: 'Langbiang' }, text: { en: 'A well-known mountain hike near Đà Lạt. Start early and bring a layer.', vi: 'Cung leo núi nổi tiếng gần Đà Lạt. Nên đi sớm và mang thêm áo.' } },
    ],
  },
];
