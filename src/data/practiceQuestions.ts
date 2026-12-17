import type { Question } from '../types/physics';

export const PRACTICE_QUESTIONS: Question[] = [
  // ================= CHƯƠNG 1: VẬT LÍ NHIỆT =================
  {
    id: 'p-c1-1',
    type: 'mcq',
    chapterId: 'c1-nhiet',
    difficulty: 'nhan-biet',
    examRelevance: 'Thường ra Phần I',
    prompt:
      'Trong suốt quá trình nước đá đang tan ở $0^\\circ\\text{C}$ dưới áp suất tiêu chuẩn, nhận xét nào sau đây về các phân tử nước là đúng?',
    options: [
      'Động năng trung bình của các phân tử tăng lên liên tục.',
      'Động năng trung bình không đổi, thế năng tương tác phân tử tăng lên.',
      'Nội năng của khối nước đá không thay đổi.',
      'Thế năng tương tác phân tử giảm xuống do liên kết bền hơn.',
    ],
    correctIndex: 1,
    methodHint:
      'Nhiệt độ liên quan trực tiếp đến động năng trung bình phân tử; chuyển thể làm thay đổi khoảng cách/liên kết phân tử (thế năng).',
    explanation:
      'Khi đá đang tan, nhiệt độ giữ nguyên ở $0^\\circ\\text{C}$ nên động năng trung bình của phân tử không đổi. Nhiệt lượng cung cấp dùng để phá vỡ mạng tinh thể, làm thế năng tương tác phân tử tăng $\\Rightarrow$ nội năng tăng.',
  },
  {
    id: 'p-c1-2',
    type: 'mcq',
    chapterId: 'c1-nhiet',
    difficulty: 'thong-hieu',
    examRelevance: 'Chắc chắn có (Định luật I NĐLH)',
    prompt:
      'Truyền cho khối khí trong xi-lanh một nhiệt lượng $200\\text{ J}$. Khí nở ra và thực hiện một công $120\\text{ J}$ đẩy pít-tông đi lên. Độ biến thiên nội năng của khối khí là:',
    options: [
      'Tăng $80\\text{ J}$.',
      'Giảm $80\\text{ J}$.',
      'Tăng $320\\text{ J}$.',
      'Giảm $320\\text{ J}$.',
    ],
    correctIndex: 0,
    methodHint:
      'Áp dụng $\\Delta U = A + Q$ với quy ước: nhận nhiệt $Q > 0$, thực hiện công $A < 0$.',
    explanation:
      'Khí nhận nhiệt $\\Rightarrow Q = +200\\text{ J}$. Khí giãn nở thực hiện công $\\Rightarrow A = -120\\text{ J}$. Ta có $\\Delta U = A + Q = -120 + 200 = +80\\text{ J}$, tức nội năng tăng $80\\text{ J}$.',
  },
  {
    id: 'p-c1-3',
    type: 'mcq',
    chapterId: 'c1-nhiet',
    difficulty: 'thong-hieu',
    prompt:
      'Nhiệt lượng cần thiết để đun nóng $2\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ (biết nhiệt dung riêng của nước $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) là:',
    options: ['$168\\text{ kJ}$.', '$840\\text{ kJ}$.', '$672\\text{ kJ}$.', '$336\\text{ kJ}$.'],
    correctIndex: 2,
    methodHint: 'Dùng $Q = m c \\Delta T$, nhớ $\\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C})$.',
    explanation:
      '$\\Delta T = 100 - 20 = 80\\text{ K}$. Nhiệt lượng: $Q = 2 \\cdot 4200 \\cdot 80 = 672\\,000\\text{ J} = 672\\text{ kJ}$.',
  },
  {
    id: 'p-c1-4',
    type: 'true_false',
    chapterId: 'c1-nhiet',
    difficulty: 'van-dung',
    examRelevance: 'Dạng chuẩn Phần II (Thí nghiệm nhiệt)',
    prompt:
      'Người ta dùng một bếp điện có công suất có ích $P = 1000\\text{ W}$ không đổi để làm tan chảy hoàn toàn $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$, sau đó tiếp tục đun nước đến khi sôi ở $100^\\circ\\text{C}$. Cho nhiệt nóng chảy riêng của nước đá $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$ và nhiệt dung riêng của nước $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$. Xét các phát biểu sau:',
    methodHint:
      'Chia làm 2 giai đoạn rõ ràng: GĐ1 tan đá ở $0^\\circ\\text{C}$ ($Q_1 = \\lambda m$), GĐ2 đun nước từ $0^\\circ\\text{C} \\to 100^\\circ\\text{C}$ ($Q_2 = mc\\Delta T$), với $t = Q/P$.',
    explanation:
      'Tính từng giai đoạn từ công suất $P = 1000\\text{ J/s}$. Lưu ý trong suốt quá trình tan đá, nhiệt độ không đổi bằng $0^\\circ\\text{C}$.',
    statements: [
      {
        id: 'a',
        text: 'Nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ là $167\\text{ kJ}$.',
        isTrue: true,
        explanation: 'Đúng: $Q_1 = \\lambda m = 3{,}34\\cdot 10^5 \\cdot 0{,}5 = 167\\,000\\text{ J} = 167\\text{ kJ}$.',
      },
      {
        id: 'b',
        text: 'Thời gian để nước đá tan hoàn toàn là $167\\text{ s}$.',
        isTrue: true,
        explanation: 'Đúng: $t_1 = Q_1 / P = 167\\,000 / 1000 = 167\\text{ s}$.',
      },
      {
        id: 'c',
        text: 'Trong suốt $167\\text{ s}$ đầu tiên, nhiệt độ của khối nước đá tăng đều từ $0^\\circ\\text{C}$ lên $4^\\circ\\text{C}$.',
        isTrue: false,
        explanation: 'Sai: Nước đá là chất rắn kết tinh nên nhiệt độ giữ nguyên ở $0^\\circ\\text{C}$ suốt thời gian nóng chảy.',
      },
      {
        id: 'd',
        text: 'Sau khi đá tan hết, cần đun thêm $210\\text{ s}$ nữa để nước đạt đến $100^\\circ\\text{C}$.',
        isTrue: true,
        explanation: 'Đúng: $Q_2 = 0{,}5 \\cdot 4200 \\cdot (100 - 0) = 210\\,000\\text{ J} \\Rightarrow t_2 = 210\\,000 / 1000 = 210\\text{ s}$.',
      },
    ],
  },
  {
    id: 'p-c1-5',
    type: 'short_answer',
    chapterId: 'c1-nhiet',
    difficulty: 'van-dung',
    examRelevance: 'Hay ra Phần III',
    prompt:
      'Thả một miếng đồng khối lượng $0{,}2\\text{ kg}$ ở nhiệt độ $100^\\circ\\text{C}$ vào $0{,}5\\text{ kg}$ nước ở $20^\\circ\\text{C}$. Bỏ qua sự trao đổi nhiệt với bình chứa và môi trường. Cho $c_{\\text{Cu}} = 380\\text{ J/(kg}\\cdot\\text{K)}$, $c_{\\text{nước}} = 4200\\text{ J/(kg}\\cdot\\text{K)}$. Nhiệt độ khi cân bằng nhiệt là bao nhiêu $^\\circ\\text{C}$? (Làm tròn đến hàng phần mười).',
    correctValue: 22.8,
    tolerance: 0.06,
    unit: '°C',
    methodHint: 'Thiết lập phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$.',
    explanation:
      'Ta có $0{,}2\\cdot 380\\cdot (100 - t) = 0{,}5\\cdot 4200\\cdot (t - 20) \\Leftrightarrow 76(100 - t) = 2100(t - 20) \\Leftrightarrow 2176t = 49600 \\Rightarrow t \\approx 22{,}79^\\circ\\text{C} \\approx 22{,}8^\\circ\\text{C}$.',
  },
  {
    id: 'p-c1-6',
    type: 'short_answer',
    chapterId: 'c1-nhiet',
    difficulty: 'van-dung',
    prompt:
      'Một ấm nước chứa $1{,}5\\text{ kg}$ nước đang sôi ở $100^\\circ\\text{C}$. Nếu tiếp tục đun cho đến khi có $0{,}2\\text{ kg}$ nước hóa thành hơi ở $100^\\circ\\text{C}$ thì nhiệt lượng nước đã nhận thêm là bao nhiêu $\\text{kJ}$? Biết nhiệt hóa hơi riêng của nước là $L = 2{,}26\\cdot 10^6\\text{ J/kg}$.',
    correctValue: 452,
    tolerance: 0.1,
    unit: 'kJ',
    methodHint: 'Chỉ tính phần khối lượng $m = 0{,}2\\text{ kg}$ thực sự hóa hơi, không lấy $1{,}5\\text{ kg}$.',
    explanation:
      'Nhiệt lượng chỉ dùng để hóa hơi $0{,}2\\text{ kg}$ nước ở $100^\\circ\\text{C}$: $Q = L m = 2{,}26\\cdot 10^6 \\cdot 0{,}2 = 452\\,000\\text{ J} = 452\\text{ kJ}$.',
  },

  // ================= CHƯƠNG 2: KHÍ LÍ TƯỞNG =================
  {
    id: 'p-c2-1',
    type: 'mcq',
    chapterId: 'c2-khi',
    difficulty: 'nhan-biet',
    prompt:
      'Trong hệ tọa độ $(V, T)$ với $T$ là nhiệt độ tuyệt đối, đường đẳng áp của một lượng khí lí tưởng xác định có dạng:',
    options: [
      'Đường hypebol.',
      'Đường thẳng có đường kéo dài đi qua gốc tọa độ $O$.',
      'Đường thẳng song song với trục $OT$.',
      'Đường parabol.',
    ],
    correctIndex: 1,
    methodHint: 'Theo định luật Charles: $V/T = \\text{const} \\Rightarrow V$ tỉ lệ thuận với $T$.',
    explanation:
      'Vì $V = (\\text{hằng số}) \\cdot T$ nên đồ thị $V-T$ là đường thẳng kéo dài đi qua gốc tọa độ $(0; 0)$.',
  },
  {
    id: 'p-c2-2',
    type: 'mcq',
    chapterId: 'c2-khi',
    difficulty: 'thong-hieu',
    prompt:
      'Nén đẳng nhiệt một lượng khí lí tưởng từ thể tích $12\\text{ lít}$ ở áp suất $1{,}5\\text{ atm}$ xuống còn thể tích $4\\text{ lít}$. Áp suất của khí sau khi nén bằng:',
    options: ['$0{,}5\\text{ atm}$.', '$3{,}0\\text{ atm}$.', '$4{,}5\\text{ atm}$.', '$6{,}0\\text{ atm}$.'],
    correctIndex: 2,
    methodHint: 'Đẳng nhiệt dùng định luật Boyle: $p_1 V_1 = p_2 V_2$.',
    explanation:
      '$p_2 = \\frac{p_1 V_1}{V_2} = \\frac{1{,}5 \\cdot 12}{4} = 4{,}5\\text{ atm}$.',
  },
  {
    id: 'p-c2-3',
    type: 'mcq',
    chapterId: 'c2-khi',
    difficulty: 'thong-hieu',
    examRelevance: 'Thường ra Phần I',
    prompt:
      'Khi nung nóng một khối khí lí tưởng từ nhiệt độ $27^\\circ\\text{C}$ lên đến $327^\\circ\\text{C}$ thì động năng tịnh tiến trung bình của các phân tử khí sẽ:',
    options: [
      'Tăng gấp $12{,}1$ lần.',
      'Tăng gấp $2$ lần.',
      'Tăng gấp $4$ lần.',
      'Không thay đổi.',
    ],
    correctIndex: 1,
    methodHint: 'Đổi cả hai nhiệt độ sang Kelvin rồi dùng $\\overline{W_đ} = \\frac{3}{2}kT$.',
    explanation:
      '$T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 327 + 273 = 600\\text{ K} = 2T_1$. Vì $\\overline{W_đ} \\propto T$ nên động năng trung bình tăng gấp $2$ lần.',
  },
  {
    id: 'p-c2-4',
    type: 'true_false',
    chapterId: 'c2-khi',
    difficulty: 'van-dung',
    examRelevance: 'Dạng chuẩn Phần II',
    prompt:
      'Một bình kín có thể tích không đổi $V = 8{,}31\\text{ lít}$ chứa $2\\text{ mol}$ khí lí tưởng ở nhiệt độ $27^\\circ\\text{C}$. Cho hằng số khí $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ và hằng số Boltzmann $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$. Xét các nhận định sau:',
    methodHint:
      'Đổi $V = 8{,}31\\cdot 10^{-3}\\text{ m}^3$, $T = 300\\text{ K}$, rồi áp dụng $pV = nRT$ và $\\overline{W_đ} = \\frac{3}{2}kT$.',
    explanation:
      'Kết hợp phương trình Clapeyron và công thức động năng trung bình của phân tử khí.',
    statements: [
      {
        id: 'a',
        text: 'Nhiệt độ tuyệt đối của khối khí trong bình là $300\\text{ K}$.',
        isTrue: true,
        explanation: 'Đúng: $T = 27 + 273 = 300\\text{ K}$.',
      },
      {
        id: 'b',
        text: 'Áp suất của khí trong bình ở $27^\\circ\\text{C}$ bằng $6\\cdot 10^5\\text{ Pa}$.',
        isTrue: true,
        explanation: 'Đúng: $p = \\frac{nRT}{V} = \\frac{2 \\cdot 8{,}31 \\cdot 300}{8{,}31\\cdot 10^{-3}} = 6\\cdot 10^5\\text{ Pa}$.',
      },
      {
        id: 'c',
        text: 'Nếu đun nóng đẳng tích khối khí lên $177^\\circ\\text{C}$ thì áp suất khí tăng thêm $2\\cdot 10^5\\text{ Pa}$.',
        isTrue: false,
        explanation: 'Sai: $T_2 = 177 + 273 = 450\\text{ K} \\Rightarrow p_2 = 6\\cdot 10^5 \\cdot \\frac{450}{300} = 9\\cdot 10^5\\text{ Pa}$, tức tăng thêm $3\\cdot 10^5\\text{ Pa}$.',
      },
      {
        id: 'd',
        text: 'Động năng tịnh tiến trung bình của mỗi phân tử khí ở $27^\\circ\\text{C}$ bằng $6{,}21\\cdot 10^{-21}\\text{ J}$.',
        isTrue: true,
        explanation: 'Đúng: $\\overline{W_đ} = \\frac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$.',
      },
    ],
  },
  {
    id: 'p-c2-5',
    type: 'short_answer',
    chapterId: 'c2-khi',
    difficulty: 'van-dung',
    prompt:
      'Một lượng khí lí tưởng ban đầu có thể tích $4\\text{ lít}$, áp suất $1\\text{ atm}$ và nhiệt độ $27^\\circ\\text{C}$. Khi chuyển sang trạng thái mới có áp suất $2\\text{ atm}$ và nhiệt độ $177^\\circ\\text{C}$ thì thể tích khối khí là bao nhiêu lít?',
    correctValue: 3,
    tolerance: 0.01,
    unit: 'lít',
    methodHint: 'Dùng phương trình trạng thái $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$ với $T$ tính theo Kelvin.',
    explanation:
      '$T_1 = 300\\text{ K}, T_2 = 450\\text{ K}$. Suy ra $V_2 = V_1\\cdot\\frac{p_1}{p_2}\\cdot\\frac{T_2}{T_1} = 4\\cdot\\frac{1}{2}\\cdot\\frac{450}{300} = 3\\text{ lít}$.',
  },
  {
    id: 'p-c2-6',
    type: 'short_answer',
    chapterId: 'c2-khi',
    difficulty: 'van-dung-cao',
    examRelevance: 'Hay ra Phần III',
    prompt:
      'Tính tốc độ căn quân phương ($v_{\\text{rms}}$) theo đơn vị $\\text{m/s}$ của các phân tử khí Oxygen ($\\text{O}_2$, $M = 32\\text{ g/mol}$) ở nhiệt độ $27^\\circ\\text{C}$. Lấy $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ và làm tròn kết quả đến hàng đơn vị.',
    correctValue: 483,
    tolerance: 1,
    unit: 'm/s',
    methodHint: 'Đổi $M = 0{,}032\\text{ kg/mol}$ và dùng $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.',
    explanation:
      '$v_{\\text{rms}} = \\sqrt{\\frac{3 \\cdot 8{,}31 \\cdot 300}{0{,}032}} = \\sqrt{233718{,}75} \\approx 483{,}44\\text{ m/s} \\approx 483\\text{ m/s}$.',
  },

  // ================= CHƯƠNG 3: TỪ TRƯỜNG =================
  {
    id: 'p-c3-1',
    type: 'mcq',
    chapterId: 'c3-tu',
    difficulty: 'nhan-biet',
    prompt:
      'Một đoạn dây dẫn thẳng mang dòng điện đặt song song với các đường sức từ của một từ trường đều. Độ lớn lực từ tác dụng lên đoạn dây dẫn:',
    options: [
      'Bằng $0$.',
      'Đạt giá trị cực đại $BIL$.',
      'Phụ thuộc vào chiều dài dây.',
      'Hướng vuông góc với mặt phẳng chứa dây và $\\vec{B}$.',
    ],
    correctIndex: 0,
    methodHint: 'Áp dụng $F = BIL\\sin\\alpha$ với $\\alpha = 0^\\circ$ hoặc $180^\\circ$.',
    explanation:
      'Vì dòng điện song song với đường sức từ nên $\\sin\\alpha = 0 \\Rightarrow F = 0$.',
  },
  {
    id: 'p-c3-2',
    type: 'mcq',
    chapterId: 'c3-tu',
    difficulty: 'thong-hieu',
    prompt:
      'Đoạn dây dẫn dài $0{,}5\\text{ m}$ mang dòng điện $4\\text{ A}$ đặt trong từ trường đều có cảm ứng từ $B = 0{,}4\\text{ T}$ sao cho vectơ cảm ứng từ hợp với chiều dòng điện một góc $30^\\circ$. Lực từ tác dụng lên đoạn dây có độ lớn:',
    options: ['$0{,}8\\text{ N}$.', '$0{,}4\\text{ N}$.', '$0{,}4\\sqrt{3}\\text{ N}$.', '$0{,}2\\text{ N}$.'],
    correctIndex: 1,
    methodHint: 'Áp dụng $F = BIL\\sin\\alpha$.',
    explanation:
      '$F = 0{,}4 \\cdot 4 \\cdot 0{,}5 \\cdot \\sin 30^\\circ = 0{,}8 \\cdot 0{,}5 = 0{,}4\\text{ N}$.',
  },
  {
    id: 'p-c3-3',
    type: 'mcq',
    chapterId: 'c3-tu',
    difficulty: 'thong-hieu',
    examRelevance: 'Bẫy góc α rất hay ra',
    prompt:
      'Một khung dây phẳng gồm $50$ vòng dây, mỗi vòng có diện tích $40\\text{ cm}^2$, đặt trong từ trường đều $B = 0{,}5\\text{ T}$. Đường sức từ hợp với **mặt phẳng khung dây** một góc $30^\\circ$. Từ thông qua khung dây bằng:',
    options: ['$0{,}1\\text{ Wb}$.', '$0{,}05\\sqrt{3}\\text{ Wb}$.', '$0{,}05\\text{ Wb}$.', '$0{,}5\\text{ Wb}$.'],
    correctIndex: 2,
    methodHint: 'Góc $\\alpha$ trong $\\Phi = NBS\\cos\\alpha$ là góc hợp với **pháp tuyến**, nên $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$.',
    explanation:
      'Đổi $S = 40\\cdot 10^{-4} = 4\\cdot 10^{-3}\\text{ m}^2$, góc $\\alpha = 60^\\circ$. Từ thông $\\Phi = 50 \\cdot 0{,}5 \\cdot 4\\cdot 10^{-3} \\cdot \\cos 60^\\circ = 0{,}05\\text{ Wb}$.',
  },
  {
    id: 'p-c3-4',
    type: 'true_false',
    chapterId: 'c3-tu',
    difficulty: 'van-dung',
    examRelevance: 'Dạng chuẩn Phần II',
    prompt:
      'Cho dòng điện xoay chiều có biểu thức $i = 4\\sqrt{2}\\cos(100\\pi t)\\text{ (A)}$ chạy qua một điện trở thuần $R = 20\\text{ }\\Omega$. Xét tính đúng/sai của các phát biểu sau:',
    methodHint: 'Từ $i = I_0\\cos(\\omega t)$ xác định $I_0$, $I = I_0/\\sqrt{2}$, $f = \\omega/(2\\pi)$ và $P = I^2 R$.',
    explanation:
      'Lưu ý phân biệt giá trị cực đại $I_0$ và giá trị hiệu dụng $I$; dùng công thức máy biến áp lí tưởng ở ý d.',
    statements: [
      {
        id: 'a',
        text: 'Cường độ dòng điện cực đại bằng $4\\sqrt{2}\\text{ A}$ và cường độ hiệu dụng bằng $4\\text{ A}$.',
        isTrue: true,
        explanation: 'Đúng: $I_0 = 4\\sqrt{2}\\text{ A} \\Rightarrow I = I_0/\\sqrt{2} = 4\\text{ A}$.',
      },
      {
        id: 'b',
        text: 'Tần số của dòng điện xoay chiều này là $100\\text{ Hz}$.',
        isTrue: false,
        explanation: 'Sai: $f = \\frac{\\omega}{2\\pi} = \\frac{100\\pi}{2\\pi} = 50\\text{ Hz}$.',
      },
      {
        id: 'c',
        text: 'Công suất tỏa nhiệt trung bình trên điện trở $R$ là $320\\text{ W}$.',
        isTrue: true,
        explanation: 'Đúng: $P = I^2 R = 4^2 \\cdot 20 = 320\\text{ W}$.',
      },
      {
        id: 'd',
        text: 'Nếu đưa điện áp hiệu dụng hai đầu điện trở ($80\\text{ V}$) vào cuộn sơ cấp máy biến áp lí tưởng có $N_1 = 500$ vòng, $N_2 = 1250$ vòng thì điện áp hiệu dụng thứ cấp bằng $200\\text{ V}$.',
        isTrue: true,
        explanation: 'Đúng: $U_2 = U_1 \\cdot \\frac{N_2}{N_1} = 80 \\cdot \\frac{1250}{500} = 200\\text{ V}$.',
      },
    ],
  },
  {
    id: 'p-c3-5',
    type: 'short_answer',
    chapterId: 'c3-tu',
    difficulty: 'van-dung',
    prompt:
      'Một khung dây kín gồm $200$ vòng dây, diện tích mỗi vòng $50\\text{ cm}^2$, đặt vuông góc với đường sức của một từ trường đều. Trong khoảng thời gian $0{,}2\\text{ s}$, cảm ứng từ giảm đều từ $0{,}8\\text{ T}$ xuống $0{,}2\\text{ T}$. Độ lớn suất điện động cảm ứng xuất hiện trong khung bằng bao nhiêu $\\text{V}$?',
    correctValue: 3,
    tolerance: 0.01,
    unit: 'V',
    methodHint: 'Dùng $|e_c| = N S \\left|\\frac{B_2 - B_1}{\\Delta t}\\right|$ với $S$ đổi sang $\\text{m}^2$.',
    explanation:
      'Đổi $S = 50\\cdot 10^{-4} = 5\\cdot 10^{-3}\\text{ m}^2$. $|e_c| = 200 \\cdot 5\\cdot 10^{-3} \\cdot \\frac{|0{,}2 - 0{,}8|}{0{,}2} = 1 \\cdot 3 = 3\\text{ V}$.',
  },
  {
    id: 'p-c3-6',
    type: 'short_answer',
    chapterId: 'c3-tu',
    difficulty: 'thong-hieu',
    prompt:
      'Một đài phát thanh FM phát sóng điện từ có tần số $100\\text{ MHz}$. Biết tốc độ ánh sáng trong chân không $c = 3\\cdot 10^8\\text{ m/s}$. Bước sóng của sóng điện từ này trong chân không là bao nhiêu mét?',
    correctValue: 3,
    tolerance: 0.01,
    unit: 'm',
    methodHint: 'Đổi $100\\text{ MHz} = 10^8\\text{ Hz}$ và tính $\\lambda = c/f$.',
    explanation: '$\\lambda = \\frac{3\\cdot 10^8}{100\\cdot 10^6} = 3\\text{ m}$.',
  },

  // ================= CHƯƠNG 4: VẬT LÍ HẠT NHÂN =================
  {
    id: 'p-c4-1',
    type: 'mcq',
    chapterId: 'c4-hatnhan',
    difficulty: 'nhan-biet',
    prompt:
      'Trong các tia phóng xạ sau, tia nào KHÔNG bị lệch khi đi qua điện trường hoặc từ trường?',
    options: ['Tia $\\alpha$.', 'Tia $\\beta^-$.', 'Tia $\\beta^+$.', 'Tia $\\gamma$.'],
    correctIndex: 3,
    methodHint: 'Tia nào không mang điện tích thì không chịu tác dụng của lực điện và lực từ.',
    explanation:
      'Tia $\\gamma$ là sóng điện từ (chùm photon) không mang điện tích nên truyền thẳng không bị lệch trong điện – từ trường.',
  },
  {
    id: 'p-c4-2',
    type: 'mcq',
    chapterId: 'c4-hatnhan',
    difficulty: 'thong-hieu',
    prompt:
      'Cho khối lượng của hạt nhân $^{12}_6\\text{C}$, proton và neutron lần lượt là $12{,}0000\\text{ u}$; $1{,}0073\\text{ u}$ và $1{,}0087\\text{ u}$. Lấy $1\\text{ u} = 931{,}5\\text{ MeV}/c^2$. Năng lượng liên kết của hạt nhân $^{12}_6\\text{C}$ bằng:',
    options: ['$44{,}71\\text{ MeV}$.', '$89{,}42\\text{ MeV}$.', '$92{,}15\\text{ MeV}$.', '$7{,}45\\text{ MeV}$.'],
    correctIndex: 1,
    methodHint: '$W_{lk} = [Z m_p + (A-Z) m_n - m_X] \\cdot 931{,}5$.',
    explanation:
      '$\\Delta m = 6\\cdot 1{,}0073 + 6\\cdot 1{,}0087 - 12 = 0{,}096\\text{ u}$. Vậy $W_{lk} = 0{,}096 \\cdot 931{,}5 = 89{,}424\\text{ MeV} \\approx 89{,}42\\text{ MeV}$.',
  },
  {
    id: 'p-c4-3',
    type: 'mcq',
    chapterId: 'c4-hatnhan',
    difficulty: 'van-dung',
    examRelevance: 'Thường ra Phần I & III',
    prompt:
      'Xét phản ứng nhiệt hạch: $^2_1\\text{H} + ^3_1\\text{H} \\to ^4_2\\text{He} + ^1_0 n$. Biết năng lượng liên kết của các hạt nhân $^2_1\\text{H}$, $^3_1\\text{H}$ và $^4_2\\text{He}$ lần lượt là $2{,}22\\text{ MeV}$, $8{,}48\\text{ MeV}$ và $28{,}3\\text{ MeV}$. Phản ứng này:',
    options: [
      'Tỏa năng lượng $17{,}6\\text{ MeV}$.',
      'Thu năng lượng $17{,}6\\text{ MeV}$.',
      'Tỏa năng lượng $39{,}0\\text{ MeV}$.',
      'Thu năng lượng $39{,}0\\text{ MeV}$.',
    ],
    correctIndex: 0,
    methodHint: '$\\Delta E = W_{lk\\text{ sau}} - W_{lk\\text{ trước}}$. Hạt neutron tự do có $W_{lk} = 0$.',
    explanation:
      '$\\Delta E = 28{,}3 - (2{,}22 + 8{,}48) = +17{,}6\\text{ MeV} > 0$, vậy phản ứng tỏa năng lượng $17{,}6\\text{ MeV}$.',
  },
  {
    id: 'p-c4-4',
    type: 'true_false',
    chapterId: 'c4-hatnhan',
    difficulty: 'van-dung',
    examRelevance: 'Dạng chuẩn Phần II',
    prompt:
      'Đồng vị phóng xạ $^{131}_{53}\\text{I}$ được dùng trong y học hạt nhân có chu kỳ bán rã $T = 8\\text{ ngày}$. Ban đầu mẫu chất nguyên chất có khối lượng $m_0 = 100\\text{ g}$, phóng xạ $\\beta^-$ biến thành hạt nhân con bền $^{131}_{54}\\text{Xe}$. Xét các phát biểu sau:',
    methodHint:
      'Viết phương trình phân rã $\\beta^-$, dùng $m = m_0 2^{-t/T}$ để tìm lượng còn lại và $\\Delta m = m_0 - m$ để tìm lượng con tạo thành.',
    explanation:
      'Chú ý: Hằng số phóng xạ và chu kỳ bán rã là bản chất của hạt nhân, hoàn toàn không bị ảnh hưởng bởi nhiệt độ hay áp suất môi trường.',
    statements: [
      {
        id: 'a',
        text: 'Phương trình phân rã là $^{131}_{53}\\text{I} \\to ^{131}_{54}\\text{Xe} + ^0_{-1}e + \\bar{\\nu}_e$.',
        isTrue: true,
        explanation: 'Đúng: Số khối $A=131$ bảo toàn, điện tích $53 = 54 + (-1)$.',
      },
      {
        id: 'b',
        text: 'Sau $16\\text{ ngày}$, khối lượng $^{131}_{53}\\text{I}$ còn lại trong mẫu là $25\\text{ g}$.',
        isTrue: true,
        explanation: 'Đúng: $t = 16 = 2T \\Rightarrow m = 100 \\cdot 2^{-2} = 25\\text{ g}$.',
      },
      {
        id: 'c',
        text: 'Sau $24\\text{ ngày}$, khối lượng khí Xenon tạo thành bằng $75\\text{ g}$.',
        isTrue: false,
        explanation: 'Sai: Sau $24\\text{ ngày} = 3T$, còn lại $12{,}5\\text{ g}$ Iodine nên lượng Xenon tạo thành là $100 - 12{,}5 = 87{,}5\\text{ g}$.',
      },
      {
        id: 'd',
        text: 'Nếu nung nóng mẫu Iodine lên $500^\\circ\\text{C}$ thì chu kỳ bán rã của nó sẽ giảm xuống đáng kể.',
        isTrue: false,
        explanation: 'Sai: Quá trình phóng xạ có tính tự phát, không phụ thuộc nhiệt độ hay áp suất bên ngoài.',
      },
    ],
  },
  {
    id: 'p-c4-5',
    type: 'short_answer',
    chapterId: 'c4-hatnhan',
    difficulty: 'van-dung',
    prompt:
      'Chất phóng xạ $^{210}_{84}\\text{Po}$ có chu kỳ bán rã $T = 138\\text{ ngày}$ phân rã $\\alpha$ thành hạt nhân bền $^{206}_{82}\\text{Pb}$. Ban đầu mẫu $^{210}\\text{Po}$ nguyên chất. Sau thời gian $t = 276\\text{ ngày}$, tỷ số giữa số hạt nhân $^{206}\\text{Pb}$ tạo thành và số hạt nhân $^{210}\\text{Po}$ còn lại là bao nhiêu?',
    correctValue: 3,
    tolerance: 0.01,
    unit: 'lần',
    methodHint: 'Dùng công thức nhanh $N_{\\text{con}} / N_{\\text{mẹ}} = 2^{t/T} - 1$.',
    explanation:
      'Ta có $t/T = 276/138 = 2 \\Rightarrow \\frac{N_{\\text{Pb}}}{N_{\\text{Po}}} = 2^2 - 1 = 3$.',
  },
  {
    id: 'p-c4-6',
    type: 'short_answer',
    chapterId: 'c4-hatnhan',
    difficulty: 'van-dung-cao',
    examRelevance: 'Hay ra Phần III',
    prompt:
      'Một mẫu phóng xạ ban đầu chứa $N_0 = 10^{16}$ hạt nhân, có chu kỳ bán rã $T = 1000\\text{ s}$. Tính độ phóng xạ ban đầu $H_0$ của mẫu theo đơn vị $\\text{TBq}$ ($1\\text{ TBq} = 10^{12}\\text{ Bq}$), lấy $\\ln 2 \\approx 0{,}693$.',
    correctValue: 6.93,
    tolerance: 0.02,
    unit: 'TBq',
    methodHint: 'Dùng $H_0 = \\lambda N_0 = \\frac{\\ln 2}{T} N_0$.',
    explanation:
      '$H_0 = \\frac{0{,}693}{1000} \\cdot 10^{16} = 6{,}93\\cdot 10^{12}\\text{ Bq} = 6{,}93\\text{ TBq}$.',
  },
];
