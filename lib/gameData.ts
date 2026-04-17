export type QuizQuestion = {
  id: string;
  type: "content" | "application" | "dilemma";
  question: string;
  context?: string;
  options: { key: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
};

export type ReflectionChoice = {
  key: "A" | "B";
  text: string;
  trait: string;
  traitLabel: string;
};

export type ReflectionQuestion = {
  prompt: string;
  context?: string;
  choices: [ReflectionChoice, ReflectionChoice];
  mirrorHcm: string;
};

export type Location = {
  id: string;
  order: number;
  name: string;
  region: string;
  pieceName: string;
  icon: string;
  image: string;
  imageCaption?: string;
  pinPosition: { top: string; left: string };
  narrative: string;
  quote?: { text: string; source: string };
  questions: [QuizQuestion, QuizQuestion];
  reflection: ReflectionQuestion;
};

export type BossFilter = {
  id: string;
  theme: string;
  statement: string;
  correct: boolean;
  explanation: string;
};

export const LOCATIONS: Location[] = [
  {
    id: "vietnam",
    order: 1,
    name: "Việt Nam",
    region: "Truyền thống dân tộc",
    pieceName: "Chủ nghĩa yêu nước",
    icon: "Flag",
    image: "/images/loc-vietnam.jpg",
    imageCaption: "Việt Nam cuối thế kỷ XIX — đầu XX",
    pinPosition: { top: "42%", left: "78%" },
    narrative:
      "Trải qua hàng nghìn năm lịch sử, truyền thống yêu nước là sợi chỉ đỏ xuyên suốt lịch sử dân tộc Việt Nam. Đó là sức mạnh giúp dân tộc chiến thắng mọi kẻ thù xâm lược, và là điểm xuất phát, động lực thôi thúc Nguyễn Tất Thành ra đi tìm đường cứu nước ngày 5/6/1911.",
    quote: {
      text: "Dân ta có một lòng nồng nàn yêu nước. Đó là một truyền thống quý báu của ta.",
      source: "Hồ Chí Minh",
    },
    questions: [
      {
        id: "q1",
        type: "content",
        question:
          "Theo giáo trình, yếu tố nào là điểm xuất phát, là động lực thúc đẩy Hồ Chí Minh ra đi tìm đường cứu nước?",
        options: [
          { key: "A", text: "Lòng khao khát tiếp thu văn hóa phương Tây tiên tiến" },
          {
            key: "B",
            text: "Chủ nghĩa yêu nước và truyền thống tốt đẹp của dân tộc",
          },
          {
            key: "C",
            text: "Ảnh hưởng từ phong trào Đông Du của Phan Bội Châu đương thời",
          },
          {
            key: "D",
            text: "Niềm hy vọng vào công cuộc canh tân của triều đình Huế",
          },
        ],
        correct: "B",
        explanation:
          "Chủ nghĩa yêu nước là nền tảng tư tưởng, điểm xuất phát và động lực giúp Hồ Chí Minh ra đi tìm đường cứu nước. Phong trào Đông Du (C) và canh tân Duy Tân là những ảnh hưởng đương thời, nhưng chúng đều bắt nguồn từ chính lòng yêu nước. Triều đình Huế (D) lúc đó đã đầu hàng.",
      },
      {
        id: "q2",
        type: "application",
        question:
          "Theo tư tưởng Hồ Chí Minh, ý nghĩa lớn nhất của chủ nghĩa yêu nước đối với lịch sử dân tộc Việt Nam là gì?",
        options: [
          {
            key: "A",
            text: "Là phương tiện duy trì ổn định chế độ phong kiến tập quyền",
          },
          {
            key: "B",
            text: "Là động lực, sức mạnh giúp dân tộc tồn tại và vượt qua mọi khó khăn",
          },
          {
            key: "C",
            text: "Là cơ sở để xác lập uy thế của một triều đại mới",
          },
          {
            key: "D",
            text: "Là công cụ phục vụ mục tiêu mở rộng ảnh hưởng ra ngoài biên giới",
          },
        ],
        correct: "B",
        explanation:
          "Chủ nghĩa yêu nước Việt Nam không phục vụ một triều đại hay một giai cấp nhất định (A, C, D). Nó là sức mạnh xuyên suốt giúp dân tộc tồn tại và vượt qua mọi gian khổ trong dựng nước và giữ nước — nên được trao truyền bất chấp triều đại nào đang trị vì.",
      },
    ],
    reflection: {
      prompt: "Nếu bạn là một thanh niên Việt Nam năm 1911",
      context:
        "Hai bàn tay trắng. Không biết tiếng Pháp. Không rõ ngày trở về. Các phong trào trong nước đều đang thất bại.",
      choices: [
        {
          key: "A",
          text: "Ở lại, tham gia các phong trào yêu nước trong nước — điều mình biết rõ, trong một môi trường mình thuộc",
          trait: "play_safe",
          traitLabel: "Ở trong cái đã biết",
        },
        {
          key: "B",
          text: "Ra đi, chưa biết đích đến, chưa biết có trở về được không — đi để tìm điều chưa ai tìm ra",
          trait: "dare_to_leave",
          traitLabel: "Rời bỏ cái đã biết",
        },
      ],
      mirrorHcm:
        "Ngày 5/6/1911, người thanh niên 21 tuổi xuống tàu Amiral Latouche-Tréville làm phụ bếp. Ông không biết mình sẽ đi đâu, bao lâu, hay có về được không. Ông vẫn đi — vì các con đường đã có đều đã thất bại.",
    },
  },
  {
    id: "confucianism",
    order: 2,
    name: "Nho giáo",
    region: "Châu Á — Phương Đông",
    pieceName: "Tinh thần đạo đức Nho giáo",
    icon: "ScrollText",
    image: "/images/loc-nho-giao.jpg",
    imageCaption: "Nho giáo — truyền thống tu thân, hành đạo",
    pinPosition: { top: "28%", left: "84%" },
    narrative:
      'Khi nghiên cứu Nho giáo, Hồ Chí Minh đã kế thừa tinh thần trọng đạo đức, tu dưỡng, rèn luyện đạo đức con người, và quan niệm về một xã hội lý tưởng "thế giới đại đồng". Đồng thời, Người loại bỏ những yếu tố lạc hậu như tư tưởng đẳng cấp, trọng nam khinh nữ.',
    quote: {
      text: "Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương: Đông, Tây, Nam, Bắc. Người có bốn đức: Cần, Kiệm, Liêm, Chính.",
      source: "Hồ Chí Minh",
    },
    questions: [
      {
        id: "q3",
        type: "content",
        question:
          "Khi tiếp thu Nho giáo, Bác Hồ đã chú ý kế thừa và đổi mới yếu tố cốt lõi nào nhất để áp dụng cho con người Việt Nam?",
        options: [
          {
            key: "A",
            text: "Tư tưởng trung quân ái quốc — trung với vua, với ngôi vị người đứng đầu",
          },
          {
            key: "B",
            text: "Tinh thần trọng đạo đức, tu dưỡng, rèn luyện đạo đức con người",
          },
          {
            key: "C",
            text: "Học thuyết Tam cương Ngũ thường quy định trật tự xã hội",
          },
          {
            key: "D",
            text: "Hệ thống thi cử khoa bảng để lựa chọn hiền tài",
          },
        ],
        correct: "B",
        explanation:
          'Bác kế thừa cốt lõi đạo đức — phát triển thành "Cần, Kiệm, Liêm, Chính, Chí Công Vô Tư". Tam cương (C) và trung quân (A) là những thứ ông chủ động loại bỏ vì gắn với chế độ phong kiến. Khoa bảng (D) chỉ là hình thức, không phải tinh thần.',
      },
      {
        id: "q4",
        type: "dilemma",
        context:
          "Bạn đang xây dựng nền đạo đức cho thanh niên Việt Nam mới. Nho giáo có 2000 năm lịch sử ở Đông Á, nhưng cũng gắn liền với tam cương, đẳng cấp, trọng nam khinh nữ. Trung Quốc cùng thời đang trong thế lưỡng nan này.",
        question: "Tiếp thu Nho giáo, bạn sẽ chọn cách nào?",
        options: [
          {
            key: "A",
            text: "Giữ toàn bộ hệ thống — Ngũ luân, Tam cương, Đại đồng — vì đã được kiểm nghiệm hàng nghìn năm",
          },
          {
            key: "B",
            text: "Giữ đạo đức tu dưỡng cá nhân và lý tưởng Đại đồng, loại bỏ Tam cương, trọng nam khinh nữ, đẳng cấp",
          },
          {
            key: "C",
            text: "Từ chối toàn bộ Nho giáo — đó là sản phẩm của phong kiến, không phù hợp thời đại mới",
          },
          {
            key: "D",
            text: "Chỉ giữ lý tưởng Đại đồng — một xã hội không giai cấp, không biên giới",
          },
        ],
        correct: "B",
        explanation:
          'Bác không giữ nguyên (A → bảo thủ), không phủ định (C → mất gốc văn hóa), không chọn nửa vời (D → thiếu nền tảng đạo đức cá nhân). Ông lọc: giữ phần đạo đức và lý tưởng Đại đồng, bỏ phần đẳng cấp và trọng nam khinh nữ. Đây là cách "kế thừa có phê phán" — điều mà Nho giáo Trung Quốc cùng thời không làm được.',
      },
    ],
    reflection: {
      prompt: "Khi bạn cố gắng trở nên tốt hơn",
      context:
        "Học thêm. Dậy sớm. Bớt nóng giận. Những nỗ lực thầm lặng ấy — phần lớn đến từ đâu?",
      choices: [
        {
          key: "A",
          text: "Vì bạn muốn trở thành một người mà chính bạn tôn trọng",
          trait: "inner_driven",
          traitLabel: "Tu dưỡng từ bên trong",
        },
        {
          key: "B",
          text: "Vì bạn không muốn làm bố mẹ, thầy cô, hay người thân thất vọng",
          trait: "outer_driven",
          traitLabel: "Tu dưỡng theo kỳ vọng bên ngoài",
        },
      ],
      mirrorHcm:
        "Suốt hai năm bị giam ở Quảng Tây 1942-1943, Bác viết 133 bài thơ của Nhật ký trong tù. Không ai đọc. Không ai chấm điểm. Ông làm thơ để giữ mình — tu dưỡng khi không có ai nhìn.",
    },
  },
  {
    id: "buddhism",
    order: 3,
    name: "Phật giáo",
    region: "Châu Á — Phương Đông",
    pieceName: "Lòng từ bi Phật giáo",
    icon: "Heart",
    image: "/images/loc-phat-giao.jpg",
    imageCaption: "Phật giáo — lòng từ bi, vị tha, yêu thương con người",
    pinPosition: { top: "42%", left: "70%" },
    narrative:
      "Hồ Chí Minh đặc biệt trân trọng tư tưởng từ bi, vị tha, yêu thương con người của Phật giáo. Người kế thừa tinh thần đề cao quyền bình đẳng của con người và chân lý, đồng thời khuyến khích làm việc thiện, đề cao lao động. Những yếu tố yếm thế, xa lánh cuộc đời thì được Bác loại bỏ.",
    quote: {
      text: "Đức Phật là đại từ đại bi, cứu khổ cứu nạn, muốn chúng sinh đều được ấm no, hạnh phúc.",
      source: "Hồ Chí Minh",
    },
    questions: [
      {
        id: "q5",
        type: "content",
        question:
          "Yếu tố tư tưởng nào của Phật giáo được Hồ Chí Minh đánh giá cao và tiếp thu sâu sắc nhất?",
        options: [
          {
            key: "A",
            text: "Giáo lý vô thường — khuyên con người chấp nhận đau khổ như một quy luật",
          },
          {
            key: "B",
            text: "Tinh thần xuất gia tu hành, lánh xa thế tục để tìm giác ngộ",
          },
          {
            key: "C",
            text: "Tư tưởng từ bi, vị tha, yêu thương con người",
          },
          {
            key: "D",
            text: "Thuyết luân hồi nhân quả — mỗi hành động đều có nghiệp báo",
          },
        ],
        correct: "C",
        explanation:
          "Bác tiếp thu tinh thần từ bi, vị tha, khuyến khích làm việc thiện. Ngược lại, ông loại bỏ những yếu tố yếm thế (A), xa lánh đời (B), hoặc khiến con người cam chịu (D) — vì đất nước đang cần hành động, không cần buông xuôi.",
      },
      {
        id: "q6",
        type: "dilemma",
        context:
          'Năm 1945, Nha Bình dân học vụ mở lớp xóa mù chữ ở một làng quê. Trong lớp có cả: địa chủ cũ (đã giao ruộng), bần cố nông, phụ nữ, người già. Họ đều không biết chữ. Bạn là người phụ trách lớp.',
        question: "Bạn sẽ bố trí lớp học ra sao?",
        options: [
          {
            key: "A",
            text: "Xếp chỗ ngồi theo vai vế cũ — địa chủ ngồi trên, để tránh xung đột và giữ trật tự làng",
          },
          {
            key: "B",
            text: "Tách thành các lớp riêng: nam/nữ, người có học cũ/bần cố nông — hợp lý về sư phạm",
          },
          {
            key: "C",
            text: "Xếp lẫn lộn, ai đến trước ngồi trước — trong lớp chỉ có học trò, không có giai cấp",
          },
          {
            key: "D",
            text: "Hoãn lớp học lại, đợi chính quyền phân loại rõ mỗi người theo tiêu chuẩn cách mạng mới",
          },
        ],
        correct: "C",
        explanation:
          'Bác dạy: "Dốt là giặc". A duy trì trật tự phong kiến. B củng cố tư tưởng đẳng cấp một cách hợp lý hóa. D lấy thủ tục che mất việc cần làm ngay. C — lớp chỉ có học trò — là cách đầu tiên để chữ "bình đẳng" trở thành trải nghiệm thật, không phải khẩu hiệu.',
      },
    ],
    reflection: {
      prompt: "Trên đường, bạn thấy một người yếu thế bị ức hiếp",
      context:
        "Không ai quen biết. Bạn chưa rõ họ đang tranh cãi gì. Người xung quanh đều đi tiếp. Phản ứng đầu tiên của bạn là...",
      choices: [
        {
          key: "A",
          text: "Dừng lại, lên tiếng — dù có thể bị vạ lây, dù chưa rõ đầu đuôi",
          trait: "engaged_compassion",
          traitLabel: "Từ bi dấn thân",
        },
        {
          key: "B",
          text: "Đi tiếp — chuyện người ngoài khó biết đúng sai, không nên can thiệp",
          trait: "detached_observe",
          traitLabel: "Đứng ngoài quan sát",
        },
      ],
      mirrorHcm:
        "Năm 1912, trên boong tàu Pháp, Nguyễn Tất Thành chứng kiến một phụ nữ da đen bị đánh. Ông xuống can. Từ lần ấy, ông bắt đầu viết về số phận những người bị áp bức — không chỉ người Việt, mà ở mọi nơi ông đến.",
    },
  },
  {
    id: "taoism",
    order: 4,
    name: "Lão giáo",
    region: "Châu Á — Phương Đông",
    pieceName: "Lối sống hòa đồng Lão giáo",
    icon: "Mountain",
    image: "/images/loc-lao-giao.jpg",
    imageCaption: "Lão giáo — hòa đồng với thiên nhiên, ít ham vật chất",
    pinPosition: { top: "34%", left: "76%" },
    narrative:
      'Khi nghiên cứu Lão giáo (Đạo giáo), Hồ Chí Minh khuyên con người nên sống gắn bó với thiên nhiên, hòa đồng với thiên nhiên, bảo vệ môi trường. Bác đã kêu gọi tổ chức phong trào "Tết trồng cây" và khuyên cán bộ thoát mọi ràng buộc của vòng danh lợi.',
    quote: {
      text: "Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.",
      source: "Hồ Chí Minh",
    },
    questions: [
      {
        id: "q7",
        type: "content",
        question:
          "Khi nghiên cứu Lão giáo, Hồ Chí Minh đặc biệt khuyên con người nên kế thừa lối sống như thế nào?",
        options: [
          {
            key: "A",
            text: "Sống ẩn dật, xa lánh xã hội để giữ sự thanh tịnh cá nhân",
          },
          {
            key: "B",
            text: "Sống gắn bó với thiên nhiên, hòa đồng với thiên nhiên",
          },
          {
            key: "C",
            text: "Theo đuổi các phương thuật tu tiên, cầu trường sinh bất lão",
          },
          {
            key: "D",
            text: 'Giữ thái độ "vô vi" — không can thiệp vào những biến động của xã hội',
          },
        ],
        correct: "B",
        explanation:
          'Bác dạy sống hòa đồng với thiên nhiên, bảo vệ môi trường sinh thái — cụ thể hóa qua phong trào "Tết trồng cây". Ẩn dật (A) và vô vi bị động (D) đều trái với tinh thần dấn thân cách mạng. Trường sinh (C) chỉ là lệch lạc dân gian của Lão giáo.',
      },
      {
        id: "q8",
        type: "dilemma",
        context:
          'Năm 1947, kháng chiến gian khổ ở Việt Bắc. Một địa phương vùng xôi đậu mang biếu đoàn cán bộ một cặp ngà voi và 50 đồng bạc Đông Dương — "để các ông làm việc lớn hơn, chúng tôi biết ơn Bác". Bạn là cán bộ trực tiếp nhận.',
        question: "Bạn quyết định thế nào?",
        options: [
          {
            key: "A",
            text: "Nhận để không phụ lòng dân, sau đó nhập vào quỹ đoàn thể dùng cho việc công",
          },
          {
            key: "B",
            text: "Nhận, nhưng dùng vào đúng việc công và báo cáo công khai toàn đơn vị",
          },
          {
            key: "C",
            text: "Từ chối — trong kháng chiến, cán bộ tuyệt đối không nhận quà có giá trị từ dân",
          },
          {
            key: "D",
            text: "Nhận trước, rồi tìm cách trả lại dưới danh nghĩa đoàn thể sau",
          },
        ],
        correct: "C",
        explanation:
          'Bác viết "Cần Kiệm Liêm Chính Chí Công Vô Tư" không phải khẩu hiệu — ông sống như thế suốt đời với hai bộ kaki, đôi dép cao su. Cán bộ nhận quà "cho việc lớn hơn" (A, B, D) chính là điểm bắt đầu của mọi tham nhũng — mỗi đáp án đều có vẻ hợp lý, nhưng đều mở cửa cho dân quen với việc biếu xén. Chữ Liêm là ranh giới không co giãn.',
      },
    ],
    reflection: {
      prompt: "Với bạn, thành công trong đời trông giống gì?",
      context:
        "Nếu 20 năm sau, bạn hài lòng khi nhìn lại, điều đó có nghĩa là bạn đã...",
      choices: [
        {
          key: "A",
          text: "Sống nhẹ, đủ dùng, làm được một vài điều có ích — không cần nhiều",
          trait: "enough_is_enough",
          traitLabel: "Đủ là đủ",
        },
        {
          key: "B",
          text: "Sở hữu đủ nhiều để không còn phải lo lắng về bất cứ điều gì nữa",
          trait: "accumulate",
          traitLabel: "Tích lũy để an toàn",
        },
      ],
      mirrorHcm:
        "Cuối đời, tài sản của Bác gồm: hai bộ kaki, một đôi dép cao su, một chiếc đồng hồ Pobeda cũ, vài cuốn sách. Không có tài khoản. Không có nhà riêng. Di chúc của ông dặn: đừng tổ chức điếu phúng linh đình.",
    },
  },
  {
    id: "western",
    order: 5,
    name: "Phương Tây",
    region: "Pháp — Mỹ",
    pieceName: "Dân chủ & Nhân quyền",
    icon: "Landmark",
    image: "/images/loc-phuong-tay.jpg",
    imageCaption: "Pháp — Mỹ: Tuyên ngôn 1776, Cách mạng 1789",
    pinPosition: { top: "28%", left: "50%" },
    narrative:
      'Ngay từ thời niên thiếu, Nguyễn Tất Thành đã tìm hiểu khẩu hiệu "Tự do - Bình đẳng - Bác ái" của Đại cách mạng Pháp (1789). Trong quá trình bôn ba, Bác nghiên cứu Tuyên ngôn Độc lập Mỹ (1776) và vận dụng sáng tạo quyền con người thành quyền của các dân tộc trong Tuyên ngôn Độc lập Việt Nam 2/9/1945.',
    quote: {
      text: "Tất cả mọi người đều sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc.",
      source: "Tuyên ngôn Độc lập Việt Nam, 2/9/1945 — trích dẫn từ Tuyên ngôn Độc lập Mỹ 1776",
    },
    questions: [
      {
        id: "q9",
        type: "content",
        question:
          "Ngay từ khi còn học ở Trường Tiểu học Pháp — bản xứ (1905), Hồ Chí Minh đã tìm hiểu khẩu hiệu nổi tiếng nào của Đại cách mạng Pháp?",
        options: [
          { key: "A", text: "Vô sản toàn thế giới, liên hiệp lại!" },
          { key: "B", text: "Không có gì quý hơn độc lập, tự do" },
          { key: "C", text: "Tự do — Bình đẳng — Bác ái" },
          { key: "D", text: "Dân giàu, nước mạnh, xã hội công bằng" },
        ],
        correct: "C",
        explanation:
          '"Liberté, Égalité, Fraternité" là khẩu hiệu của Đại cách mạng Pháp 1789. A là của Marx 1848. B là của chính Bác Hồ (1966). D là khẩu hiệu của Việt Nam đương đại. Ba đáp án sai đều là khẩu hiệu cách mạng có thật, nhưng ở thời đại khác.',
      },
      {
        id: "q10",
        type: "dilemma",
        context:
          'Ngày 2/9/1945. Bạn đang viết bản Tuyên ngôn Độc lập của Việt Nam. Trong tay có Tuyên ngôn Độc lập Mỹ 1776 — "mọi người sinh ra bình đẳng". Nhưng lúc này, hầu hết cường quốc vẫn coi Việt Nam là thuộc địa cần trao lại cho Pháp. Mở đầu thế nào?',
        question: "Bạn sẽ mở đầu bản Tuyên ngôn ra sao?",
        options: [
          {
            key: "A",
            text: "Trích nguyên văn Tuyên ngôn Mỹ 1776 — để Mỹ và Pháp không thể phản bác chính lời của họ",
          },
          {
            key: "B",
            text: "Viết một bản tuyên ngôn dựa hoàn toàn trên chủ nghĩa Mác-Lênin — đứng vững trên lập trường giai cấp",
          },
          {
            key: "C",
            text: "Trích Mỹ 1776, rồi nâng quyền con người thành quyền các dân tộc — buộc phương Tây đối diện logic của chính họ",
          },
          {
            key: "D",
            text: "Viết một tuyên ngôn thuần túy Việt Nam, không trích ai — để giữ bản sắc dân tộc",
          },
        ],
        correct: "C",
        explanation:
          'Bác không copy (A → vẫn chỉ nói về quyền cá nhân), không đóng cửa (B → phương Tây không nghe), không tự cô lập (D → mất đòn bẩy). Ông chọn C — trích rồi "Suy rộng ra": "Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng". Hai chữ "Suy rộng ra" là toàn bộ nhân tố chủ quan của ông — biết dùng logic đối phương để nói điều đối phương chưa dám thừa nhận.',
      },
    ],
    reflection: {
      prompt: "Trong phòng họp, bạn nhận ra ý kiến mình khác với đa số",
      context:
        'Đa số đã đồng thuận. Nói ra, bạn có thể trở thành "người khó tính". Im lặng, bạn giữ được hài hòa. Bạn sẽ...',
      choices: [
        {
          key: "A",
          text: "Nói thẳng suy nghĩ — chấp nhận bị xem là khác biệt, miễn là điều cần nói đã được nói",
          trait: "speak_up",
          traitLabel: "Nói ra cái mình tin",
        },
        {
          key: "B",
          text: "Giữ im lặng, có thể góp ý riêng với một người tin cậy sau — giữ hài hòa của cuộc họp",
          trait: "keep_silent",
          traitLabel: "Chọn hài hòa trước",
        },
      ],
      mirrorHcm:
        "Tại Đại hội Tours tháng 12/1920, 3000 đảng viên Xã hội Pháp bỏ phiếu về việc gia nhập Quốc tế Cộng sản. Nguyễn Ái Quốc là người duy nhất đến từ thuộc địa. Ông bỏ phiếu tách ra — vì đó là lực lượng duy nhất nói đến quyền các dân tộc bị áp bức. Ông lên tiếng khi tất cả đang tranh cãi về châu Âu.",
    },
  },
  {
    id: "marxism",
    order: 6,
    name: "Liên Xô",
    region: "Chủ nghĩa Mác - Lênin",
    pieceName: "Thế giới quan & Phương pháp luận",
    icon: "Star",
    image: "/images/loc-lien-xo.jpg",
    imageCaption: "Liên Xô — Chủ nghĩa Mác-Lênin, con đường cách mạng vô sản",
    pinPosition: { top: "20%", left: "60%" },
    narrative:
      'Tháng 7/1920, Nguyễn Ái Quốc đọc "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa" của Lênin trên báo L\'Humanité. Đây là bước ngoặt quyết định, đánh dấu sự chuyển biến về chất trong tư tưởng của Người — từ chủ nghĩa yêu nước đến chủ nghĩa cộng sản.',
    quote: {
      text: "Luận cương của Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao! Tôi vui mừng đến phát khóc lên. Ngồi một mình trong buồng mà tôi nói to lên như đang nói trước quần chúng đông đảo: Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!",
      source: "Hồ Chí Minh, kể lại sự kiện tháng 7/1920",
    },
    questions: [
      {
        id: "q11",
        type: "content",
        question:
          "Tiền đề lý luận nào có vai trò QUYẾT ĐỊNH nhất trong việc hình thành tư tưởng Hồ Chí Minh?",
        options: [
          { key: "A", text: "Tinh hoa văn hóa phương Đông (Nho, Phật, Lão)" },
          { key: "B", text: "Tinh hoa văn hóa phương Tây (Dân chủ, Nhân quyền)" },
          {
            key: "C",
            text: "Truyền thống yêu nước và các giá trị văn hóa truyền thống Việt Nam",
          },
          { key: "D", text: "Chủ nghĩa Mác - Lênin" },
        ],
        correct: "D",
        explanation:
          "Ba yếu tố A, B, C đều là tiền đề quan trọng — nhưng chúng là nền tảng, động lực, hoặc tinh hoa bổ sung. Chủ nghĩa Mác-Lênin mới là tiền đề lý luận quyết định — đánh dấu bước chuyển biến về chất: từ người yêu nước thành người cộng sản, từ tìm đường thành tìm thấy đường.",
      },
      {
        id: "q12",
        type: "dilemma",
        context:
          "Năm 1930, bạn đang thành lập Đảng Cộng sản Việt Nam. Marx dạy: cách mạng bắt đầu từ giai cấp công nhân đại công nghiệp. Nhưng Việt Nam là thuộc địa nông nghiệp — 90% là nông dân, không có đại công nghiệp. Liên Xô đã thành công với công thức nguyên gốc.",
        question: "Bạn xây dựng lực lượng cách mạng theo công thức nào?",
        options: [
          {
            key: "A",
            text: "Tập trung vào giai cấp công nhân như Marx đã chỉ rõ — các lực lượng khác là phụ",
          },
          {
            key: "B",
            text: "Kết hợp chủ nghĩa Mác-Lênin với phong trào công nhân VÀ phong trào yêu nước — bổ sung đặc thù Việt Nam",
          },
          {
            key: "C",
            text: "Chờ đến khi Việt Nam có công nghiệp lớn mới làm cách mạng — không thể đốt cháy giai đoạn lịch sử",
          },
          {
            key: "D",
            text: "Bỏ Marx, dùng tư tưởng Cần Vương làm cách mạng thuần Việt — giữ nguyên bản sắc dân tộc",
          },
        ],
        correct: "B",
        explanation:
          "Marx viết cho châu Âu công nghiệp. Bác không đợi Việt Nam thành châu Âu (C → chậm 100 năm), không bỏ Marx (D → Cần Vương đã thất bại), không áp nguyên công thức 'công nhân' (A → ai sẽ làm cách mạng ở nước 90% nông dân?). Ông thêm 'phong trào yêu nước' — một yếu tố KHÔNG có trong sách của Marx — vào công thức. Đó là cách biến Mác-Lênin thành phương pháp luận thay vì công thức cứng.",
      },
    ],
    reflection: {
      prompt: "Khi tiếp thu một ý tưởng hay từ bên ngoài",
      context:
        "Một mô hình, một triết lý, một cách làm đã thành công ở bối cảnh khác. Khuynh hướng đầu tiên của bạn là...",
      choices: [
        {
          key: "A",
          text: "Áp dụng nguyên vẹn — cái gì đã chứng minh hiệu quả thì cứ theo đúng công thức",
          trait: "copy_as_is",
          traitLabel: "Theo nguyên công thức",
        },
        {
          key: "B",
          text: "Lấy nguyên lý cốt lõi, điều chỉnh chi tiết cho phù hợp hoàn cảnh của mình",
          trait: "adapt_critically",
          traitLabel: "Lấy phương pháp, bỏ công thức",
        },
      ],
      mirrorHcm:
        'Bác không lập "Đảng Công nhân" như châu Âu. Ông lập Đảng Cộng sản Việt Nam — kết hợp Mác-Lênin với phong trào công nhân VÀ phong trào yêu nước. Hai chữ "phong trào yêu nước" không có trong sách của Marx. Đó là cách một học thuyết trở thành phương pháp luận, thay vì công thức.',
    },
  },
];

export const BOSS_FILTERS: BossFilter[] = [
  {
    id: "f1",
    theme: "Sự độc lập",
    statement:
      'Khi tiếp thu lý luận Mác - Lênin, thái độ của người cách mạng nên là "copy" y nguyên mô hình của Liên Xô và áp dụng vào Việt Nam.',
    correct: false,
    explanation:
      "Hồ Chí Minh có bản lĩnh tư duy độc lập, tự chủ, sáng tạo; vận dụng đúng quy luật chung vào bối cảnh cụ thể của Việt Nam chứ không sao chép máy móc.",
  },
  {
    id: "f2",
    theme: "Tính phê phán",
    statement:
      "Hồ Chí Minh chỉ tiếp thu những cái tốt từ bên ngoài mà không bao giờ dám lên tiếng phê phán các khuyết điểm của các học thuyết lớn.",
    correct: false,
    explanation:
      "Bác là người giàu tính phê phán, đổi mới. Người nhận định Nho giáo, Phật giáo hay Chủ nghĩa Tam Dân dù có ưu điểm nhưng vẫn có những hạn chế lịch sử cần phải lọc bỏ.",
  },
  {
    id: "f3",
    theme: "Thực tiễn",
    statement:
      "Để đúc kết được Tư tưởng Hồ Chí Minh, chỉ cần ngồi trong thư viện đọc thật nhiều sách là đủ.",
    correct: false,
    explanation:
      'Hồ Chí Minh có "năng lực hoạt động, tổng kết thực tiễn phát triển lý luận". Tư tưởng của Người được đúc kết từ quá trình lao động, bôn ba thực tiễn gần 30 nước trên thế giới.',
  },
  {
    id: "f4",
    theme: "Sự kết hợp",
    statement:
      "Sự ra đời của Đảng Cộng sản Việt Nam — kết tinh của tư tưởng Hồ Chí Minh — là sự kết hợp của Chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước.",
    correct: true,
    explanation:
      'Khác với châu Âu chỉ có phong trào công nhân, Hồ Chí Minh bổ sung thêm "phong trào yêu nước" — một đặc thù của dân tộc Việt Nam — để hình thành nên Đảng Cộng sản.',
  },
];

export const PROLOGUE_TEXT = `Giữa thế kỷ XIX, thực dân Pháp nổ súng xâm lược Việt Nam (1858). Triều đình nhà Nguyễn từng bước đầu hàng. Đất nước chìm trong đêm trường nô lệ.

Hàng loạt phong trào yêu nước nổ ra — Cần Vương, Đông Du, Duy Tân, Yên Bái — nhưng tất cả đều thất bại vì chưa tìm được con đường cứu nước đúng đắn.

Ngày 5 tháng 6 năm 1911, tại Bến Nhà Rồng, người thanh niên Nguyễn Tất Thành quyết chí ra đi tìm đường cứu nước với hai bàn tay trắng và một trái tim yêu nước cháy bỏng.

"Tôi muốn đi ra nước ngoài xem nước Pháp và các nước khác làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta."`;

export const VICTORY_MESSAGE = `Hồ Chí Minh không sinh ra đã có tư tưởng hoàn chỉnh.

Ông chọn. Ông sai. Ông sửa. Và ông tiếp tục chọn.

Sáu mảnh ghép bạn vừa lắp ráp — Người đã mất gần 30 năm để chọn lọc từng mảnh, từ gần 30 quốc gia.

Còn bạn, trong suốt hành trình vừa rồi, bạn đã thấy gì về chính mình?`;
