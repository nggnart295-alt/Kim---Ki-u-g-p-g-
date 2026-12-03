export interface InteractionChoice {
  id: string;
  label: string;
  feedback: string;
}

export interface PageHotspot {
  id: string;
  pageNumber: number;
  title: string;
  buttonLabel: string;
  /** 'embedded' matches the PDF's own button artwork; 'seal' is a non-intrusive corner prompt */
  variant: 'embedded' | 'seal';
  /** Percentage bounding box relative to exact 1654x2340 PDF page */
  box: {
    left: number;
    top: number;
    width: number;
    height: number;
    roundedClass?: string;
  };
  leadIn: string;
  question: string;
  options: InteractionChoice[];
}

export interface StoryPageData {
  pageNumber: number;
  imageUrl: string;
  shortTitle: string;
  baNarration: string;
  baHintTitle: string;
  baHintText: string;
  hotspots: PageHotspot[];
}

const pageImg = (num: number) => `${import.meta.env.BASE_URL}assets/pages/page-${num}.jpg`;

export const COVER_DATA = {
  pageNumber: 1,
  imageUrl: pageImg(1),
  shortTitle: 'Bìa truyện',
  baGreeting:
    'Chào cháu yêu! Hôm nay bà cháu mình cùng giở cuốn truyện tranh “Kim – Kiều gặp gỡ” phỏng theo kiệt tác Truyện Kiều của đại thi hào Nguyễn Du nhé.',
  baPrompt:
    'Trước khi mở sách, cháu nhìn bức tranh bìa xem: hai nhân vật đứng giữa vườn xuân thanh bình, ánh mắt nhìn nhau đầy trang nhã. Khi nào sẵn sàng, cháu nhấn “MỞ SÁCH” để mình cùng bước vào câu chuyện nha!',
};

export const STORY_PAGES: StoryPageData[] = [
  {
    pageNumber: 2,
    imageUrl: pageImg(2),
    shortTitle: 'Gặp gỡ những nhân vật',
    baNarration:
      'Trang đầu tiên giới thiệu bốn gương mặt sẽ đồng hành trong buổi du xuân hôm nay: Thúy Kiều, Kim Trọng, Thúy Vân và em trai Vương Quan.',
    baHintTitle: 'Bà dặn cháu nhỏ',
    baHintText:
      'Cháu hãy đọc kỹ lời giới thiệu bên cạnh từng nhân vật rồi chạm vào nút xanh “Cùng theo dõi câu chuyện” bên dưới trang sách để trò chuyện cùng bà nhé.',
    hotspots: [
      {
        id: 'hs-p2-characters',
        pageNumber: 2,
        title: 'Dự đoán vai trò nhân vật',
        buttonLabel: 'Cùng theo dõi câu chuyện',
        variant: 'embedded',
        box: {
          left: 17.5,
          top: 86.3,
          width: 65,
          height: 7.5,
          roundedClass: 'rounded-full',
        },
        leadIn:
          'Bốn nhân vật đã lộ diện rồi đó cháu. Mỗi người trong tranh đều có nét riêng rất dễ mến.',
        question:
          'Theo cháu dự đoán, ai sẽ là hai nhân vật có cuộc gặp gỡ đặc biệt làm nên mạch chính của câu chuyện này?',
        options: [
          {
            id: 'p2-opt-1',
            label: 'Thúy Kiều và chàng thư sinh Kim Trọng',
            feedback:
              'Cháu tinh mắt lắm! Thúy Kiều có tâm hồn nhạy cảm, sâu sắc, còn Kim Trọng là chàng thư sinh phong nhã. Còn Vương Quan và Thúy Vân chính là những người thân đi cùng trong chuyến du xuân này.',
          },
          {
            id: 'p2-opt-2',
            label: 'Thúy Vân và người em trai Vương Quan',
            feedback:
              'Hai chị em Thúy Vân và Vương Quan rất gắn bó trong gia đình, nhưng trong chuyến du xuân này, Vương Quan sẽ là cầu nối để giới thiệu người bạn học Kim Trọng với chị gái Thúy Kiều đó cháu ạ.',
          },
          {
            id: 'p2-opt-3',
            label: 'Cả bốn nhân vật đều góp phần tạo nên cuộc gặp',
            feedback:
              'Suy nghĩ của cháu rất hay! Đúng là Thúy Kiều và Kim Trọng là trung tâm của những rung động đầu tiên, nhưng nhờ có Vương Quan ra chào đón và Thúy Vân đứng bên cạnh mà khung cảnh gặp gỡ mới tự nhiên, đầm ấm đến vậy.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    imageUrl: pageImg(3),
    shortTitle: 'Khách tới nơi tự tình',
    baNarration:
      'Từ nẻo đường hoa đào nở rộ, chàng Kim Trọng cưỡi ngựa đi tới. Vương Quan nhận ra người quen nên bước ra chào hỏi ân cần, còn hai chị em Kiều e lệ nép mình dưới tán hoa.',
    baHintTitle: 'Giải nghĩa cùng bà',
    baHintText:
      '“Nhà trâm anh” chỉ gia đình nề nếp, danh giá có truyền thống học hành ngày xưa; còn “e lệ” là nét dịu dàng, kín đáo khi gặp người mới quen.',
    hotspots: [
      {
        id: 'hs-p3-greeting',
        pageNumber: 3,
        title: 'Nét đẹp ứng xử ngày gặp gỡ',
        buttonLabel: 'Hỏi bà về khung tranh',
        variant: 'seal',
        box: {
          left: 73,
          top: 90.5,
          width: 24.5,
          height: 6.2,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Cháu nhìn khung tranh thứ ba nhé: khi Vương Quan trò chuyện với Kim Trọng, hai chị em Thúy Kiều không đứng chen vào mà khẽ lùi lại bên khóm hoa.',
        question:
          'Vì sao hai nàng lại “e lệ nép vào dưới hoa” khi khách vừa xuống ngựa chào hỏi?',
        options: [
          {
            id: 'p3-opt-1',
            label: 'Giữ nét đoan trang, lễ phép trước người khách mới gặp',
            feedback:
              'Đúng rồi cháu ạ! Ngày xưa, các thiếu nữ khuê các luôn giữ vẻ kín đáo, dịu dàng khi có khách nam tới. Đứng nép dưới hoa càng tôn thêm vẻ thanh lịch của hai chị em.',
          },
          {
            id: 'p3-opt-2',
            label: 'Hai chị em sợ hãi nên muốn tránh mặt đi về',
            feedback:
              'Không phải sợ đâu cháu ơi! Nhìn gương mặt hai nàng vẫn rất điềm đạm, lắng nghe cuộc trò chuyện của em trai. Đó là sự thẹn thùng nhẹ nhàng đầy duyên dáng đấy.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    imageUrl: pageImg(4),
    shortTitle: 'Chân dung Kim Trọng',
    baNarration:
      'Trang này khắc họa rõ nét con người Kim Trọng: sinh ra trong gia đình khá giả nề nếp, học vấn uyên bác, tính trời thông minh và phong thái vô cùng nho nhã.',
    baHintTitle: 'Bà gợi ý quan sát',
    baHintText:
      'Cháu ngắm kỹ khung tranh Kim Trọng ngồi viết bên thư phòng và nhấn vào tấm thẻ “Khám phá chân dung Kim Trọng” ở góc dưới bên phải nhé.',
    hotspots: [
      {
        id: 'hs-p4-kimtrong',
        pageNumber: 4,
        title: 'Khám phá chân dung Kim Trọng',
        buttonLabel: 'Khám phá chân dung Kim Trọng',
        variant: 'embedded',
        box: {
          left: 69,
          top: 84,
          width: 28.5,
          height: 9,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Bốn câu thơ trên trang sách ví von tài và đức của Kim Trọng như một bức chân dung hoàn chỉnh. Cháu thử nhìn cả bốn khung tranh xem nhé.',
        question:
          'Chi tiết nào cho thấy Kim Trọng vừa có tài học văn chương vừa có phong thái lịch thiệp?',
        options: [
          {
            id: 'p4-opt-1',
            label: 'Chàng chăm chú cầm bút bên sách vở, dáng điềm đạm thanh tao',
            feedback:
              'Cháu quan sát tinh tế quá! Trong thư phòng có ống bút, cuộn sách, đèn lồng ấm áp — đúng với câu “Văn chương nết đất thông minh tính trời”. Còn dáng vẻ thanh thoát ở khung cuối chính là nét “phong nhã, hào hoa”.',
          },
          {
            id: 'p4-opt-2',
            label: 'Chàng mặc trang phục cầu kỳ, dát vàng bạc để gây chú ý',
            feedback:
              'Cháu nhìn lại màu áo của chàng xem: chỉ là sắc xanh lam dịu mát, giản dị mà gọn gàng. Nguyễn Du ca ngợi vẻ đẹp toát ra từ trí tuệ và cốt cách bên trong chứ không phải sự phô trương bề ngoài cháu ạ.',
          },
          {
            id: 'p4-opt-3',
            label: 'Chàng chỉ giỏi cưỡi ngựa chứ ít khi đọc sách',
            feedback:
              'Ở trang trước chàng cưỡi ngựa du xuân, còn sang trang này khung tranh lớn thứ hai vẽ cảnh chàng say sưa nghiên bút giữa giá sách đầy ắp đó cháu!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    imageUrl: pageImg(5),
    shortTitle: 'Rung động đầu tiên',
    baNarration:
      'Dù chỉ mới thoáng gặp giữa vườn xuân rực hoa, cả Kim Trọng và Thúy Kiều đều cảm nhận được sự đồng điệu kỳ lạ trong tâm hồn.',
    baHintTitle: 'Giải nghĩa cùng bà',
    baHintText:
      '“Xuân lan thu cúc” khen hai chị em mỗi người một vẻ đẹp thanh cao như hoa lan mùa xuân, hoa cúc mùa thu. Cháu chạm vào nút “Giải mã rung động đầu tiên” nhé!',
    hotspots: [
      {
        id: 'hs-p5-firstflutter',
        pageNumber: 5,
        title: 'Giải mã rung động đầu tiên',
        buttonLabel: 'Giải mã rung động đầu tiên',
        variant: 'embedded',
        box: {
          left: 69,
          top: 88.2,
          width: 28.5,
          height: 9.2,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Hãy dừng lại một nhịp ở khung tranh cuối cùng: Thúy Kiều khẽ cúi mi, cánh hoa đào rơi nhẹ giữa hai người.',
        question:
          'Câu thơ “Tình trong như đã mặt ngoài còn e” muốn diễn tả tâm trạng gì của Kim Trọng và Thúy Kiều?',
        options: [
          {
            id: 'p5-opt-1',
            label: 'Trong lòng đã có thiện cảm sâu sắc nhưng bên ngoài vẫn e thẹn',
            feedback:
              'Thật chính xác! Không cần một lời nói lớn tiếng nào, chỉ qua ánh nhìn lặng lẽ và dáng cúi đầu khẽ khàng, hai người như đã thấu hiểu lòng nhau mà vẫn giữ nét kín đáo, ý nhị.',
          },
          {
            id: 'p5-opt-2',
            label: 'Cả hai đang ngại ngùng vì chưa hiểu lời giới thiệu của Vương Quan',
            feedback:
              'Thật ra Vương Quan đã chào hỏi xong rồi cháu ạ. Sự e ấp ở đây không phải vì lạ lẫm khó xử, mà vì những rung động đầu đời dịu dàng vừa nảy nở trong lòng.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 6,
    imageUrl: pageImg(6),
    shortTitle: 'Bao nỗi lưu luyến',
    baNarration:
      'Buổi gặp gỡ thoáng qua khiến lòng người ngẩn ngơ như “cơn tỉnh cơn mê”. Chàng Kim muốn nán lại thêm nhưng phép lịch sự không cho phép, đành dứt áo quay về.',
    baHintTitle: 'Bà gợi ý chú ý',
    baHintText:
      'Cháu nhìn bàn tay Kim Trọng đặt lên yên ngựa và ánh mắt ngoái lại ở hai khung tranh cuối — cử chỉ ấy nói thay rất nhiều điều chưa kịp nói.',
    hotspots: [
      {
        id: 'hs-p6-lingering',
        pageNumber: 6,
        title: 'Cử chỉ & tâm trạng lúc chia tay',
        buttonLabel: 'Cùng bà đọc cử chỉ',
        variant: 'seal',
        box: {
          left: 73,
          top: 90.5,
          width: 24.5,
          height: 6.2,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Ở trang này, lời thoại rất ít nhưng cử chỉ của nhân vật lại kể hết tâm trạng bên trong đó cháu.',
        question:
          'Chi tiết Kim Trọng tay vịn yên ngựa mà ánh mắt vẫn quay nhìn lại cho thấy điều gì?',
        options: [
          {
            id: 'p6-opt-1',
            label: 'Chàng vô cùng quyến luyến, bước đi chậm rãi vì chẳng nỡ rời xa',
            feedback:
              'Đúng vậy cháu ạ! Câu thơ “Rốn ngồi chẳng tiện dứt về chín khôn” nghĩa là ở lại thì không tiện lễ nghi, nhưng rời đi thì lòng ngập ngừng khó dứt. Ánh nhìn ngoái lại nói trọn nỗi lưu luyến ấy.',
          },
          {
            id: 'p6-opt-2',
            label: 'Chàng kiểm tra xem con ngựa có bị mệt không trước khi đi',
            feedback:
              'Cháu để ý hướng ánh mắt của chàng nhé: mặt chàng không nhìn xuống yên ngựa mà hướng thẳng về phía hai chị em Kiều đang đứng bên hiên hoa đấy!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 7,
    imageUrl: pageImg(7),
    shortTitle: 'Bóng chiều bên cầu',
    baNarration:
      'Mặt trời ngả bóng chiều vàng dịu. Khi bóng ngựa khuất dần trên con đường hoa, ánh mắt Thúy Kiều vẫn dõi theo qua cây cầu đá bắc ngang dòng nước trong veo.',
    baHintTitle: 'Bà chỉ cho cháu nét hay',
    baHintText:
      'Cháu ngắm bức tranh thứ ba vẽ cây cầu và hàng liễu rủ: không có nhân vật nào trong khung tranh ấy, nhưng cảnh vật lại mang đầy tâm sự.',
    hotspots: [
      {
        id: 'hs-p7-sunset',
        pageNumber: 7,
        title: 'Cảnh chiều và nỗi nhớ dõi theo',
        buttonLabel: 'Cảm nhận cảnh chiều',
        variant: 'seal',
        box: {
          left: 73,
          top: 90.5,
          width: 24.5,
          height: 6.2,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Ngay sau ánh mắt dõi theo của Thúy Kiều, tác giả lại dành hẳn một khung tranh rộng để vẽ cây cầu, dòng suối và hàng tơ liễu thướt tha.',
        question:
          'Theo cháu, khung cảnh “dưới cầu nước chảy trong veo / bên cầu tơ liễu bóng chiều thướt tha” gợi cảm giác gì?',
        options: [
          {
            id: 'p7-opt-1',
            label: 'Vẻ êm đềm, man mác buồn hòa cùng nỗi bịn rịn sau cuộc chia tay',
            feedback:
              'Cảm nhận của cháu thật tinh tế! Trong thơ cổ, đó gọi là “tả cảnh ngụ tình”. Dòng nước êm trôi và nhành liễu buông mềm trong nắng chiều như nối dài mãi nỗi nhớ dịu dàng của Thúy Kiều.',
          },
          {
            id: 'p7-opt-2',
            label: 'Khung cảnh nhộn nhịp, tưng bừng như lúc mới bắt đầu lễ hội',
            feedback:
              'Cháu nhìn ánh mặt trời lặn xuống đường chân trời và mặt nước tĩnh lặng xem: không khí chiều tà ở đây rất lắng đọng, nhẹ nhàng và có chút bâng khuâng chứ không ồn ã cháu nhé.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 8,
    imageUrl: pageImg(8),
    shortTitle: 'Lặng ngắm bóng nga',
    baNarration:
      'Hoàng hôn khép lại bằng tiếng chuông chiều vang xa. Đêm xuống, ánh trăng tròn (“gương nga”) rọi qua song cửa, giọt sương nhẹ đọng trên cành hải đường ngoài sân.',
    baHintTitle: 'Bà cùng cháu khám phá',
    baHintText:
      'Cháu hãy chạm vào thẻ “Khám phá cảnh đêm” bên cạnh khóm hoa hải đường để cùng bà lắng nghe nỗi lòng của Thúy Kiều lúc đêm về nhé.',
    hotspots: [
      {
        id: 'hs-p8-moonlight',
        pageNumber: 8,
        title: 'Khám phá cảnh đêm',
        buttonLabel: 'Khám phá cảnh đêm',
        variant: 'embedded',
        box: {
          left: 72.5,
          top: 62.5,
          width: 25.2,
          height: 7.4,
          roundedClass: 'rounded-xl',
        },
        leadIn:
          'Từ buổi chiều ngập nắng chuyển sang đêm trăng tĩnh lặng, Thúy Kiều trở về phòng nhưng tâm trí dường như vẫn còn thức cùng ánh trăng.',
        question:
          'Khi chỉ còn một mình lặng ngắm “bóng nga” qua khung cửa sổ, tâm trạng của Thúy Kiều lúc này thế nào?',
        options: [
          {
            id: 'p8-opt-1',
            label: 'Sâu lắng, bâng khuâng và âm thầm nhớ lại cuộc gặp gỡ ban chiều',
            feedback:
              'Đúng rồi cháu ạ! Cả không gian dường như ngưng đọng lại với ánh trăng chênh chếch, tiếng chuông chiều đã dứt và giọt sương nặng cành hoa. Sự tĩnh lặng ấy làm nổi bật những suy tư thầm kín trong lòng Kiều.',
          },
          {
            id: 'p8-opt-2',
            label: 'Nàng buồn ngủ và chỉ đứng đóng cửa sổ lại cho mát',
            feedback:
              'Cháu nhìn ánh mắt của Kiều ở khung tranh cuối nhé: nàng đứng lặng rất lâu, ngước nhìn vầng trăng sáng vằng vặc — đó là khoảnh khắc lắng đọng của một tâm hồn đang mang nhiều nhớ nhung.',
          },
        ],
      },
    ],
  },
];

export const CLOSING_REFLECTION: PageHotspot = {
  id: 'hs-closing-summary',
  pageNumber: 8,
  title: 'Ý nghĩa cuộc gặp gỡ Kim – Kiều',
  buttonLabel: 'Tổng kết cùng bà',
  variant: 'seal',
  box: {
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  },
  leadIn:
    'Vậy là bà cháu mình đã đi hết tám trang truyện rồi đấy! Từ buổi gặp tình cờ dưới tán hoa đào đến đêm trăng tĩnh lặng bên song cửa, câu chuyện đã khép lại thật đẹp.',
  question:
    'Sau khi đọc xong, điều gì ở cuộc gặp gỡ giữa Kim Trọng và Thúy Kiều khiến cháu ấn tượng nhất?',
  options: [
    {
      id: 'close-opt-1',
      label: 'Sự tinh tế, lễ độ và rung động chân thành qua từng ánh nhìn',
      feedback:
        'Bà rất vui khi cháu cảm nhận được điều đó! Vẻ đẹp của đoạn trích nằm ở sự chừng mực mà sâu sắc — tình cảm nảy nở tự nhiên, trong sáng và giàu văn hóa ứng xử.',
    },
    {
      id: 'close-opt-2',
      label: 'Cách thiên nhiên (hoa đào, bóng chiều, vầng trăng) hòa vào tâm trạng',
      feedback:
        'Chính xác cháu ạ! Mỗi bước chuyển của thời gian — từ nắng xuân rực rỡ sang hoàng hôn rồi đêm trăng — đều như người bạn đồng cảm với lòng người trong thơ Nguyễn Du.',
    },
    {
      id: 'close-opt-3',
      label: 'Cả vẻ đẹp con người lẫn sự hòa quyện tinh tế của thơ và tranh',
      feedback:
        'Cháu tổng kết trọn vẹn lắm! Khi biết kết hợp quan sát nét vẽ, cử chỉ nhân vật và lắng nghe vần thơ lục bát, cháu sẽ thấy văn học cổ điển gần gũi và sống động biết bao.',
    },
  ],
};

export const ALL_DISCOVERY_IDS = [
  ...STORY_PAGES.flatMap((p) => p.hotspots.map((h) => h.id)),
  CLOSING_REFLECTION.id,
];
