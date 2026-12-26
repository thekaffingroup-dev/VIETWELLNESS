import type { Text } from '../utils/routes';

export interface Guide {
  /** Also the link to this part of the Learn page, for example /learn#running */
  id: string;
  name: Text;
  line: Text;
  why: Text;
  first: Text;
  local: Text;
  /** A story in data/stories.ts to read next. */
  story?: string;
  tone: string;
}

/** Beginner guides on the Learn page. */
export const GUIDES: Guide[] = [
  {
    id: 'running', tone: 'bg-aqua',
    name: { en: 'Walking and running', vi: 'Đi bộ và chạy bộ' },
    line: { en: 'The easiest place to begin', vi: 'Khởi đầu dễ nhất' },
    why: { en: 'You need a pair of comfortable shoes and a little time. It builds stamina, clears your head and shows you a city up close.', vi: 'Chỉ cần một đôi giày thoải mái và chút thời gian. Bạn khỏe hơn, đầu óc nhẹ hơn và ngắm thành phố thật gần.' },
    first: { en: 'Walk for a few minutes, jog gently for one, and repeat. If you can still chat, the pace is right. Rest the next day.', vi: 'Đi bộ vài phút, chạy chậm một phút, rồi lặp lại. Vẫn trò chuyện được là tốc độ vừa sức. Hôm sau hãy nghỉ.' },
    local: { en: 'Go early, before the heat and traffic. Carry water, wear something bright, and check the air quality before a long run in the big cities.', vi: 'Đi sớm, trước khi nắng gắt và đông xe. Mang nước, mặc đồ sáng màu và xem chất lượng không khí trước khi chạy dài ở thành phố lớn.' },
  },
  {
    id: 'pickleball', tone: 'bg-sun', story: 'pickleball',
    name: { en: 'Pickleball', vi: 'Pickleball' },
    line: { en: 'Quick to learn, easy to meet people', vi: 'Dễ học, dễ kết bạn' },
    why: { en: 'The court is small and most games are doubles, so you talk, laugh and move at the same time.', vi: 'Sân nhỏ, đa số chơi đôi, nên bạn vừa vận động vừa trò chuyện và cười thật nhiều.' },
    first: { en: 'Borrow a paddle and wear court shoes. Practise soft shots near the net before you try to hit hard.', vi: 'Mượn vợt và mang giày sân cứng. Tập đánh nhẹ gần lưới trước khi nghĩ đến cú đánh mạnh.' },
    local: { en: 'Evenings are the busiest time in the cities. Outdoor courts get hot and slippery, so look for shade and stop when it rains.', vi: 'Buổi tối là lúc đông nhất ở thành phố. Sân ngoài trời dễ nóng và trơn, nên chọn sân có mái và dừng khi trời mưa.' },
  },
  {
    id: 'yoga', tone: 'bg-seafoam', story: 'stretch',
    name: { en: 'Pilates and yoga', vi: 'Pilates và yoga' },
    line: { en: 'Slow down and loosen up', vi: 'Chậm lại và thả lỏng' },
    why: { en: 'Yoga links movement and breath, so you feel less stiff and calmer. Pilates uses small, careful moves to build a strong middle and better balance.', vi: 'Yoga kết nối chuyển động và hơi thở, giúp bạn bớt cứng người và bình tĩnh hơn. Pilates dùng những động tác nhỏ, chính xác để vùng bụng và lưng khỏe hơn, giữ thăng bằng tốt hơn.' },
    first: { en: 'Choose a beginner class. For Pilates, mat classes are the simplest start, and reformer classes use a sliding machine. Tell the teacher about any injury or pregnancy, and use blocks or skip a pose whenever you like.', vi: 'Chọn lớp cơ bản. Với Pilates, lớp tập trên thảm là dễ bắt đầu nhất, còn lớp reformer dùng máy trượt. Báo giáo viên nếu bạn có chấn thương hoặc đang mang thai, dùng gạch tập hoặc bỏ qua động tác khi cần.' },
    local: { en: 'Many parks have free morning groups, and joining in is usually as simple as asking. In studios, check which language the class uses.', vi: 'Nhiều công viên có nhóm tập buổi sáng miễn phí, thường chỉ cần hỏi là được tham gia. Ở phòng tập, hãy hỏi lớp dùng ngôn ngữ nào.' },
  },
  {
    id: 'strength', tone: 'bg-foam', story: 'hyrox',
    name: { en: 'Hybrid and HYROX', vi: 'Hybrid và HYROX' },
    line: { en: 'Feel stronger in daily life', vi: 'Khỏe hơn trong đời sống hằng ngày' },
    why: { en: 'Hybrid training mixes running with strength work, which makes stairs, luggage and long days easier. HYROX adds a race and a friendly finish line.', vi: 'Tập hybrid kết hợp chạy bộ với tập sức mạnh, giúp leo cầu thang, xách đồ và đi cả ngày dễ hơn. HYROX thêm một cuộc đua và vạch đích đầy tiếng cổ vũ.' },
    first: { en: 'Start with squats to a chair, wall push-ups and carrying two light bags. Learn the movement first and add weight later.', vi: 'Bắt đầu với ngồi xuống đứng lên từ ghế, chống đẩy vào tường và xách hai túi nhẹ. Tập đúng động tác trước, thêm tạ sau.' },
    local: { en: 'Many gyms offer trial or day visits. Ask for a coach to check your form, and choose a room with a fan or air conditioning on hot days.', vi: 'Nhiều phòng gym cho tập thử hoặc tập theo ngày. Nhờ huấn luyện viên xem giúp động tác, và chọn phòng có quạt hoặc máy lạnh khi trời nóng.' },
  },
  {
    id: 'water', tone: 'bg-sand', story: 'water',
    name: { en: 'Swimming and paddleboarding', vi: 'Bơi và chèo ván' },
    line: { en: 'Cool, quiet and kind to joints', vi: 'Mát, yên tĩnh và nhẹ cho khớp' },
    why: { en: 'Water supports your body, so you can work hard with less impact. It is also the nicest place to be on a hot day.', vi: 'Nước nâng đỡ cơ thể nên bạn vận động nhiều mà ít va chạm. Ngày nóng thì không đâu dễ chịu bằng.' },
    first: { en: 'Begin in a pool with a lifeguard. If you cannot swim well, take lessons first and wear a life jacket on a board.', vi: 'Bắt đầu ở hồ bơi có cứu hộ. Nếu bơi chưa vững, hãy học bơi trước và mặc áo phao khi chèo ván.' },
    local: { en: 'Never go into the sea alone. Swim between the flags, follow the lifeguards, and stay out in storms or strong currents.', vi: 'Không xuống biển một mình. Bơi trong khu vực có cờ, làm theo hướng dẫn cứu hộ và không xuống nước khi có bão hoặc dòng chảy mạnh.' },
  },
  {
    id: 'rest', tone: 'bg-lagoon',
    name: { en: 'Rest and recovery', vi: 'Nghỉ ngơi và phục hồi' },
    line: { en: 'The part most of us skip', vi: 'Phần chúng ta hay bỏ qua' },
    why: { en: 'Your body gets stronger while it rests. Sleep, food and easy days matter as much as the workout.', vi: 'Cơ thể khỏe lên trong lúc nghỉ. Giấc ngủ, bữa ăn và những ngày nhẹ nhàng quan trọng không kém buổi tập.' },
    first: { en: 'Keep at least one easy day between hard ones. Take a slow walk, stretch for a few minutes and go to bed a little earlier.', vi: 'Để ít nhất một ngày nhẹ giữa hai ngày tập nặng. Đi bộ chậm, giãn cơ vài phút và đi ngủ sớm hơn một chút.' },
    local: { en: 'Massage, herbal steam and foot baths are easy to find. Skip heat and steam if you feel dizzy, are pregnant or have a heart condition, unless your doctor says it is fine.', vi: 'Massage, xông hơi thảo dược và ngâm chân rất dễ tìm. Tránh xông nóng nếu bạn chóng mặt, đang mang thai hoặc có bệnh tim, trừ khi bác sĩ đồng ý.' },
  },
];
