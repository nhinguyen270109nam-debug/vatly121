import type {
  ChapterCheatSheet,
  ExamFocusItem,
  MethodGuide,
} from '../types/physics';

export const EXAM_STRUCTURE_2025 = [
  {
    part: 'Phần I: Trắc nghiệm nhiều lựa chọn',
    questionCount: '18 câu (Câu 1 – 18)',
    pointsPerQuestion: '0,25 điểm / câu',
    maxScore: '4,50 điểm (45%)',
    focus:
      'Kiểm tra nhanh nhận biết – thông hiểu lý thuyết trọng tâm, công thức cơ bản, đơn vị đo, hiện tượng vật lí và tính toán 1–2 bước.',
  },
  {
    part: 'Phần II: Trắc nghiệm Đúng / Sai',
    questionCount: '4 câu × 4 ý a, b, c, d (16 ý)',
    pointsPerQuestion: 'Đúng 1 ý: 0,1đ | 2 ý: 0,25đ | 3 ý: 0,5đ | 4 ý: 1,0đ',
    maxScore: '4,00 điểm (40%)',
    focus:
      'Mỗi câu là một bối cảnh thực nghiệm hoặc đồ thị thực tế (4 ý đi từ Nhận biết → Thông hiểu → Vận dụng). Chỉ cần sai 1 ý sẽ mất ngay 0,5 điểm!',
  },
  {
    part: 'Phần III: Trắc nghiệm Trả lời ngắn',
    questionCount: '6 câu (Câu 1 – 6)',
    pointsPerQuestion: '0,25 điểm / câu',
    maxScore: '1,50 điểm (15%)',
    focus:
      'Bài toán định lượng đòi hỏi tính toán chính xác, đổi đúng đơn vị và làm tròn theo đúng yêu cầu (ví dụ: làm tròn đến hàng phần mười hoặc 2 chữ số thập phân).',
  },
];

export const EXAM_FOCUS_ITEMS: ExamFocusItem[] = [
  {
    id: 'ef-1',
    chapterId: 'c1-nhiet',
    topic: 'Quy ước dấu Định luật I Nhiệt động lực học (ΔU = A + Q)',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I & Phần II',
    keySkill: 'Phân biệt nhanh khí nhận công/thực hiện công, nhận nhiệt/tỏa nhiệt.',
  },
  {
    id: 'ef-2',
    chapterId: 'c1-nhiet',
    topic: 'Đồ thị nhiệt độ – thời gian khi đun nóng chất rắn/lỏng qua điểm chuyển thể',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần II & Phần III',
    keySkill: 'Đọc đoạn nằm ngang (đang nóng chảy/sôi), tính c, λ, L từ công suất bếp P.',
  },
  {
    id: 'ef-3',
    chapterId: 'c1-nhiet',
    topic: 'Đổi nhiệt độ K ↔ °C và bài toán cân bằng nhiệt',
    frequency: 'Thường xuyên',
    partAppearance: 'Phần I & Phần III',
    keySkill: 'Nhớ ΔT(K) = Δt(°C) và chia đúng các giai đoạn thu – tỏa nhiệt.',
  },
  {
    id: 'ef-4',
    chapterId: 'c2-khi',
    topic: 'Các đẳng quá trình & Đọc đồ thị p-V, V-T, p-T',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I & Phần II',
    keySkill: 'Nhận diện đường đẳng quá trình, so sánh thông số tại hai trạng thái.',
  },
  {
    id: 'ef-5',
    chapterId: 'c2-khi',
    topic: 'Phương trình trạng thái pV/T = const & Clapeyron pV = nRT',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần II & Phần III',
    keySkill: 'Bài toán bơm khí, ống thủy tinh có cột thủy ngân, khí cầu, bình chứa khí.',
  },
  {
    id: 'ef-6',
    chapterId: 'c2-khi',
    topic: 'Động năng trung bình W_đ = (3/2)kT & Áp suất động học phân tử',
    frequency: 'Thường xuyên',
    partAppearance: 'Phần I & Phần III',
    keySkill: 'Nhớ W_đ chỉ phụ thuộc T; đổi M sang kg/mol khi tính v_rms.',
  },
  {
    id: 'ef-7',
    chapterId: 'c3-tu',
    topic: 'Lực từ F = BILsinα & Quy tắc bàn tay trái',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I & Phần II',
    keySkill: 'Xác định chiều F, B, I trong không gian và bài toán cân bằng thanh dây dẫn.',
  },
  {
    id: 'ef-8',
    chapterId: 'c3-tu',
    topic: 'Từ thông, Định luật Lenz & Suất điện động cảm ứng Faraday',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I, II & III',
    keySkill: 'Xác định góc α = (n, B), chiều dòng cảm ứng và tính |e_c| = N|ΔΦ/Δt|.',
  },
  {
    id: 'ef-9',
    chapterId: 'c3-tu',
    topic: 'Giá trị hiệu dụng xoay chiều, Máy biến áp & Sóng điện từ',
    frequency: 'Thường xuyên',
    partAppearance: 'Phần I & Phần III',
    keySkill: 'Phân biệt U và U₀; dùng U₁/U₂ = N₁/N₂ = I₂/I₁ và λ = c/f.',
  },
  {
    id: 'ef-10',
    chapterId: 'c4-hatnhan',
    topic: 'Độ hụt khối, Năng lượng liên kết riêng & Độ bền vững hạt nhân',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I & Phần III',
    keySkill: 'So sánh ε = W_lk/A để tìm hạt nhân bền nhất; đổi 1 u = 931,5 MeV/c².',
  },
  {
    id: 'ef-11',
    chapterId: 'c4-hatnhan',
    topic: 'Cân bằng phương trình phản ứng hạt nhân & Năng lượng tỏa/thu',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần I & Phần III',
    keySkill: 'Bảo toàn A, Z và tính ΔE = (m_trước - m_sau)c² = W_lk sau - W_lk trước.',
  },
  {
    id: 'ef-12',
    chapterId: 'c4-hatnhan',
    topic: 'Định luật phóng xạ, Độ phóng xạ H & Xác định tuổi cổ vật',
    frequency: 'Chắc chắn có',
    partAppearance: 'Phần II & Phần III',
    keySkill: 'Tính tỉ số hạt con/mẹ, đổi T sang giây khi tính H = (ln2/T)N (Bq).',
  },
];

export const CHAPTER_CHEAT_SHEETS: ChapterCheatSheet[] = [
  {
    chapterId: 'c1-nhiet',
    title: 'Tổng ôn 1 trang — Chương 1: Vật lí nhiệt',
    coreRules: [
      'Nhiệt độ không đổi trong suốt thời gian nóng chảy (chất kết tinh) hoặc sôi → động năng phân tử không đổi, nội năng tăng do thế năng phân tử tăng.',
      'Quy ước dấu ΔU = A + Q: Nhận (+) / Mất hay Thực hiện (-).',
      'Thang Kelvin là tuyệt đối: T(K) = t(°C) + 273; độ biến thiên ΔT = Δt.',
      'Phương trình cân bằng nhiệt: ∑Q_thu = ∑Q_tỏa (chú ý các giai đoạn chuyển thể).',
    ],
    fastChecks: [
      { mistake: 'Cộng 273 vào Δt khi tính Q = mcΔT', fix: 'Chỉ cộng 273 khi đổi một giá trị nhiệt độ t sang T; hiệu nhiệt độ ΔT = t₂ - t₁.' },
      { mistake: 'Lấy A > 0 khi khí giãn nở đẩy piston', fix: 'Khí giãn nở = sinh công ra ngoài → A < 0. Khí bị nén = nhận công → A > 0.' },
    ],
    summaryTable: [
      { concept: 'Định luật I NĐLH', formulaOrRule: '$\\Delta U = A + Q$', note: 'Đẳng tích: $A=0 \\Rightarrow \\Delta U = Q$' },
      { concept: 'Nhiệt dung riêng', formulaOrRule: '$Q = mc\\Delta T$', note: '$c_{\\text{nước}} \\approx 4200\\text{ J/(kg}\\cdot\\text{K)}$' },
      { concept: 'Nóng chảy / Hóa hơi', formulaOrRule: '$Q = \\lambda m \\; | \\; Q = Lm$', note: 'Xảy ra tại nhiệt độ không đổi' },
      { concept: 'Công suất bếp đun', formulaOrRule: '$H\\cdot P\\cdot t = Q_{\\text{ích}}$', note: 'Đổi $t$ sang giây (s) khi $P$ tính bằng W' },
    ],
  },
  {
    chapterId: 'c2-khi',
    title: 'Tổng ôn 1 trang — Chương 2: Khí lí tưởng',
    coreRules: [
      'Mọi bài toán khí lí tưởng đều phải đổi nhiệt độ sang Kelvin (K) trước khi bấm máy.',
      'Đồ thị V-T (đẳng áp) và p-T (đẳng tích) là đường thẳng có đường kéo dài đi qua gốc tọa độ O(0; 0).',
      'Nếu lượng khí thay đổi (bơm thêm hoặc xì bớt khí): dùng bảo toàn số mol $n = \\frac{pV}{RT}$ thay vì $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$.',
      'Động năng trung bình phân tử $\\overline{W_đ} = \\frac{3}{2}kT$ chỉ phụ thuộc vào $T$, không phụ thuộc loại khí hay áp suất.',
    ],
    fastChecks: [
      { mistake: 'Quên đổi lít sang m³ trong pV = nRT', fix: '1 lít = 10⁻³ m³; 1 atm = 1,013·10⁵ Pa khi dùng R = 8,31.' },
      { mistake: 'Dùng Δt(°C) để lập tỉ lệ đẳng tích/đẳng áp', fix: 'Luôn đổi t₁, t₂ sang T₁, T₂ (Kelvin) rồi mới lập tỉ lệ T₂/T₁.' },
    ],
    summaryTable: [
      { concept: 'Phương trình trạng thái', formulaOrRule: '$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$', note: 'Lượng khí không đổi ($n = \\text{const}$)' },
      { concept: 'Clapeyron', formulaOrRule: '$pV = nRT = \\frac{m}{M}RT$', note: '$R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$' },
      { concept: 'Áp suất động học', formulaOrRule: '$p = \\frac{1}{3}\\mu m \\overline{v^2} = \\mu k T$', note: '$\\mu = N/V$ là mật độ phân tử' },
      { concept: 'Động năng & v_rms', formulaOrRule: '$\\overline{W_đ} = \\frac{3}{2}kT; \\; v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$', note: '$M$ tính bằng $\\text{kg/mol}$' },
    ],
  },
  {
    chapterId: 'c3-tu',
    title: 'Tổng ôn 1 trang — Chương 3: Từ trường',
    coreRules: [
      'Chiều lực từ → Bàn tay trái (B đâm vào lòng bàn tay, cổ tay→ngón chỉ I, ngón cái chỉ F).',
      'Chiều dòng điện cảm ứng → Định luật Lenz (tăng thì chống lại bằng cách ngược chiều B; giảm thì bù thêm bằng cách cùng chiều B) + Nắm tay phải.',
      'Từ thông Φ = NBS·cosα luôn dùng α = góc giữa pháp tuyến n và B (nếu đề cho góc với mặt phẳng khung là β thì α = 90° - β).',
      'Sóng điện từ là sóng ngang, E và B luôn vuông góc nhau nhưng dao động CÙNG PHA.',
    ],
    fastChecks: [
      { mistake: 'Lấy thẳng góc giữa B và mặt khung thay vào cosα', fix: 'Vẽ pháp tuyến vuông góc mặt phẳng khung trước rồi mới lấy cosα.' },
      { mistake: 'Nhầm giá trị cực đại U₀ với hiệu dụng U', fix: 'Giá trị hiệu dụng U = U₀/√2; biểu thức u = 220√2 cos(100πt) có U = 220 V.' },
    ],
    summaryTable: [
      { concept: 'Lực từ', formulaOrRule: '$F = BIL\\sin\\alpha$', note: '$\\alpha = (\\vec{B}, \\vec{I})$' },
      { concept: 'Từ thông', formulaOrRule: '$\\Phi = NBS\\cos\\alpha$', note: 'Đơn vị: Weber (Wb); $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$' },
      { concept: 'Cảm ứng Faraday', formulaOrRule: '$|e_c| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$', note: 'Dòng cảm ứng $I_c = |e_c|/R$' },
      { concept: 'Máy biến áp lí tưởng', formulaOrRule: '$\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$', note: 'Tần số $f$ không đổi' },
    ],
  },
  {
    chapterId: 'c4-hatnhan',
    title: 'Tổng ôn 1 trang — Chương 4: Vật lí hạt nhân',
    coreRules: [
      'Độ bền vững hạt nhân do năng lượng liên kết riêng ε = W_lk / A quyết định (cao nhất ở vùng 50 ≤ A ≤ 80).',
      'Phản ứng hạt nhân chỉ bảo toàn: A, Z, động lượng, năng lượng toàn phần (KHÔNG bảo toàn khối lượng nghỉ).',
      'Công thức tỏa/thu năng lượng: ΔE = (m_trước - m_sau)c² = W_lk sau - W_lk trước.',
      'Phóng xạ tuân theo hàm mũ giảm dần 2^(-t/T), hoàn toàn độc lập với nhiệt độ, áp suất bên ngoài.',
    ],
    fastChecks: [
      { mistake: 'Quên đổi chu kỳ bán rã T sang giây khi tính H (Bq)', fix: 'H(Bq) = (ln2 / T_giây) × N; 1 ngày = 86400 s.' },
      { mistake: 'Lấy nhầm W_lk trước trừ W_lk sau', fix: 'Khối lượng thì trước - sau; năng lượng liên kết / độ hụt khối / động năng thì sau - trước!' },
    ],
    summaryTable: [
      { concept: 'Độ hụt khối & W_lk', formulaOrRule: '$\\Delta m = Zm_p + (A-Z)m_n - m_X$', note: '$W_{lk}(\\text{MeV}) = \\Delta m(\\text{u})\\cdot 931{,}5$' },
      { concept: 'Năng lượng phản ứng', formulaOrRule: '$\\Delta E = (m_t - m_s)c^2$', note: '$\\Delta E > 0$: tỏa; $\\Delta E < 0$: thu' },
      { concept: 'Định luật phóng xạ', formulaOrRule: '$N = N_0 2^{-t/T}$', note: 'Bị phân rã: $\\Delta N = N_0(1 - 2^{-t/T})$' },
      { concept: 'Độ phóng xạ', formulaOrRule: '$H = \\lambda N = \\frac{\\ln 2}{T}N$', note: '$1\\text{ Ci} = 3{,}7\\cdot 10^{10}\\text{ Bq}$' },
    ],
  },
];

export const METHOD_GUIDES: MethodGuide[] = [
  {
    id: 'mg-1',
    chapterId: 'chung',
    title: 'Chiến thuật làm Phần II (Đúng/Sai) & Phần III (Trả lời ngắn) đạt điểm tối đa',
    targetType: 'Kỹ năng phòng thi THPT 2025+',
    steps: [
      'Với Phần II (Đúng/Sai): Điểm tăng theo cấp số nhân (1 ý = 0,1đ; 2 ý = 0,25đ; 3 ý = 0,5đ; 4 ý = 1,0đ). Tuyệt đối không chọn cảm tính ở ý c, d nếu chưa kiểm chứng công thức vì sai 1 ý mất ngay 0,5 điểm.',
      'Đọc kỹ câu dẫn chung của bài Đúng/Sai: gạch chân các dữ kiện ẩn như "khí lí tưởng", "bình kín có thể tích không đổi", "nén đẳng nhiệt", "máy biến áp lí tưởng".',
      'Với Phần III (Trả lời ngắn): Kiểm tra đơn vị ở cuối câu hỏi (ví dụ: kJ hay J, lít hay m³, mV hay V, năm hay ngày) và quy tắc làm tròn (hàng phần mười = 1 chữ số sau dấu phẩy, hàng phần trăm = 2 chữ số).',
      'Nếu kết quả tính ra là số vô tỉ hoặc phân số, giữ nguyên giá trị chính xác trong máy tính đến bước cuối cùng mới làm tròn.',
    ],
    proTips: [
      'Ước lượng độ lớn trước khi chốt đáp án Phần III: ví dụ tốc độ phân tử khí cỡ hàng trăm m/s; năng lượng phản ứng hạt nhân cỡ vài MeV đến vài trăm MeV.',
      'Phân bổ thời gian vàng cho 50 phút: Phần I (15 phút) → Phần II (20 phút) → Phần III (12 phút) → Kiểm tra sai số & tô phiếu (3 phút).',
    ],
    workedExample: {
      problem:
        'Một câu Phần III yêu cầu tính độ biến thiên nội năng theo đơn vị **kJ**, tính ra $\\Delta U = 12450\\text{ J}$, làm tròn đến hàng phần mười.',
      approach:
        'Đổi đơn vị: $12450\\text{ J} = 12{,}45\\text{ kJ}$. Làm tròn đến hàng phần mười được $12{,}5$.',
      answer: '12,5',
    },
  },
  {
    id: 'mg-2',
    chapterId: 'c1-nhiet',
    title: 'Phương pháp đọc nhanh Đồ thị Nhiệt độ – Thời gian & Tính Nhiệt chuyển thể',
    targetType: 'Đồ thị Nhiệt học & Cân bằng nhiệt',
    steps: [
      'Bước 1: Xác định các đoạn thẳng nghiêng (chất đang tăng nhiệt độ ở một thể duy nhất: $Q = mc\\Delta T$) và các đoạn nằm ngang (chất đang chuyển thể: $Q = \\lambda m$ hoặc $Q = Lm$).',
      'Bước 2: Nếu nguồn nhiệt có công suất không đổi $P$ (và hiệu suất $H$), nhiệt lượng cung cấp trong khoảng thời gian $\\Delta t$ là $Q = H \\cdot P \\cdot \\Delta t$.',
      'Bước 3: Suy ra trực tiếp đại lượng cần tìm từ tỷ số thời gian! Ví dụ: $\\frac{\\lambda}{c\\Delta T} = \\frac{\\Delta t_{\\text{nóng chảy}}}{\\Delta t_{\\text{tăng nhiệt}}}$ mà không cần biết $P$ hay $m$.',
    ],
    proTips: [
      'Độ dốc của đoạn nghiêng càng nhỏ (thời gian tăng 1°C càng lâu) thì nhiệt dung riêng $c$ ở thể đó càng LỚN (nước lỏng $c \\approx 4200$ lớn hơn nước đá $c \\approx 2100$ nên đoạn nước tăng nhiệt thoải hơn đoạn đá tăng nhiệt).',
    ],
    workedExample: {
      problem:
        'Đun $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ bằng bếp có công suất có ích không đổi. Sau $4\\text{ phút}$ đá tan hoàn toàn thành nước ở $0^\\circ\\text{C}$. Hỏi cần thêm bao lâu để đun nước từ $0^\\circ\\text{C}$ lên $100^\\circ\\text{C}$? Biết $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$, $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$.',
      approach:
        'Vì công suất có ích không đổi nên $\\frac{\\Delta t_2}{\\Delta t_1} = \\frac{Q_2}{Q_1} = \\frac{mc\\Delta T}{\\lambda m} = \\frac{4200 \\cdot 100}{3{,}34\\cdot 10^5} \\approx 1{,}2575 \\Rightarrow \\Delta t_2 = 4 \\cdot 1{,}2575 \\approx 5{,}03\\text{ phút}$.',
      answer: '≈ 5,03 phút',
    },
  },
  {
    id: 'mg-3',
    chapterId: 'c2-khi',
    title: 'Kỹ thuật Tỷ lệ thức & Đọc đồ thị Chu trình Khí lí tưởng ($p-V$, $V-T$, $p-T$)',
    targetType: 'Khí lí tưởng & Đồ thị trạng thái',
    steps: [
      'Bước 1 (Bài toán biến đổi trạng thái): Lập bảng 2–3 trạng thái $(p_1, V_1, T_1) \\to (p_2, V_2, T_2)$. Mọi nhiệt độ phải đổi ngay sang Kelvin ($T = t + 273$).',
      'Bước 2 (Bài toán trộn khí / bơm khí): Dùng bảo toàn số mol $n_{\\text{sau}} = n_1 + n_2 \\Rightarrow \\frac{pV}{T} = \\frac{p_1V_1}{T_1} + \\frac{p_2V_2}{T_2}$ (giúp triệt tiêu hằng số $R$ cực nhanh).',
      'Bước 3 (So sánh 2 đường đẳng tích/đẳng áp trên đồ thị): Kẻ một đường thẳng đứng (hoặc ngang) cắt hai đường đẳng quá trình tại cùng $T$ (hoặc cùng $p, V$), dùng $pV = nRT$ để so sánh đại lượng còn lại.',
    ],
    proTips: [
      'Trong hệ $p-V$, đường đẳng nhiệt càng xa gốc tọa độ $O$ thì nhiệt độ $T$ càng CAO (vì $pV = nRT$ lớn hơn).',
      'Trong hệ $V-T$, đường đẳng áp nào có độ dốc $\\tan\\alpha = V/T$ LỚN HƠN thì áp suất $p$ của nó NHỎ HƠN (vì $V/T = nR/p$).',
    ],
    workedExample: {
      problem:
        'Dùng bơm tay có thể tích mỗi lần bơm $V_0 = 0{,}5\\text{ lít}$ lấy không khí ở áp suất $1\\text{ atm}$ để bơm vào một bình kín dung tích $10\\text{ lít}$ ban đầu chứa không khí ở $1\\text{ atm}$. Coi nhiệt độ không đổi, sau $40$ lần bơm áp suất trong bình là bao nhiêu atm?',
      approach:
        'Áp dụng định luật Boyle cho toàn bộ lượng khí trước và sau khi bơm: $p_0 (V + 40 V_0) = p \\cdot V \\Rightarrow 1\\cdot (10 + 40\\cdot 0{,}5) = p \\cdot 10 \\Rightarrow p = 3\\text{ atm}$.',
      answer: '3 atm',
    },
  },
  {
    id: 'mg-4',
    chapterId: 'c3-tu',
    title: 'Quy trình 3 bước xác định Chiều dòng điện cảm ứng (Định luật Lenz) & Tính suất điện động',
    targetType: 'Cảm ứng điện từ & Lực từ',
    steps: [
      'Bước 1 (Xác định chiều $\\vec{B}$ ban đầu): Xác định vectơ cảm ứng từ $\\vec{B}$ đi qua mặt phẳng khung dây (đi vào $\\otimes$ hay đi ra $\\odot$).',
      'Bước 2 (Xác định tăng/giảm từ thông): Nếu $\\Phi$ TĂNG, vectơ cảm ứng từ sinh ra $\\vec{B}_c$ phải NGƯỢC CHIỀU $\\vec{B}$. Nếu $\\Phi$ GIẢM, $\\vec{B}_c$ phải CÙNG CHIỀU $\\vec{B}$.',
      'Bước 3 (Dùng quy tắc nắm tay phải): Ngón cái chỉ theo chiều $\\vec{B}_c$, bốn ngón tay khum lại chỉ chiều dòng điện cảm ứng $I_c$ chạy trong khung dây.',
      'Bước 4 (Tính độ lớn): Kiểm tra xem trong $\\Phi = NBS\\cos\\alpha$ đại lượng nào biến thiên ($B, S$, hay $\\alpha$) rồi thế vào $|e_c| = N\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right|$.',
    ],
    proTips: [
      'Nếu cho đồ thị $\\Phi(t)$ hoặc $B(t)$ dạng đoạn thẳng: $\\frac{\\Delta \\Phi}{\\Delta t}$ chính là độ dốc của đoạn thẳng đó. Đoạn nào nằm ngang ($\\Delta\\Phi = 0$) thì $e_c = 0$.',
    ],
    workedExample: {
      problem:
        'Khung dây tròn $N = 100$ vòng, diện tích $S = 20\\text{ cm}^2$ đặt vuông góc với từ trường đều. Trong $0{,}1\\text{ s}$, cảm ứng từ tăng đều từ $0{,}2\\text{ T}$ lên $0{,}6\\text{ T}$. Tính suất điện động cảm ứng.',
      approach:
        'Khung vuông góc $\\vec{B} \\Rightarrow \\alpha = 0^\\circ \\Rightarrow \\cos\\alpha = 1$. Đổi $S = 20\\cdot 10^{-4} = 2\\cdot 10^{-3}\\text{ m}^2$. $|e_c| = N S \\frac{|B_2 - B_1|}{\\Delta t} = 100 \\cdot 2\\cdot 10^{-3} \\cdot \\frac{0{,}6 - 0{,}2}{0{,}1} = 0{,}8\\text{ V}$.',
      answer: '0,8 V',
    },
  },
  {
    id: 'mg-5',
    chapterId: 'c4-hatnhan',
    title: 'Giải nhanh bài toán Phóng xạ theo tỷ số Hạt nhân con / Hạt nhân mẹ',
    targetType: 'Định luật phóng xạ & Xác định tuổi',
    steps: [
      'Bước 1: Ghi nhớ cứ $1$ hạt nhân mẹ phân rã sẽ tạo ra đúng $1$ hạt nhân con (nếu chỉ có 1 chuỗi phân rã): $N_{\\text{con}} = \\Delta N_{\\text{mẹ}} = N_0(1 - 2^{-t/T})$.',
      'Bước 2: Lập ngay tỷ số số hạt con trên số hạt mẹ còn lại: $$\\frac{N_{\\text{con}}}{N_{\\text{mẹ}}} = \\frac{N_0(1 - 2^{-t/T})}{N_0 2^{-t/T}} = 2^{t/T} - 1$$',
      'Bước 3: Nếu đề cho tỷ số **khối lượng** $\\frac{m_{\\text{con}}}{m_{\\text{mẹ}}}$, nhân thêm tỷ số số khối: $$\\frac{m_{\\text{con}}}{m_{\\text{mẹ}}} = \\frac{A_{\\text{con}}}{A_{\\text{mẹ}}}\\left(2^{t/T} - 1\\right)$$',
      'Bước 4: Suy ra $2^{t/T}$, lấy $\\log_2$ hai vế để tìm thời gian $t$.',
    ],
    proTips: [
      'Nếu đề nói mẫu phóng xạ ban đầu tinh khiết sau thời gian $\\Delta t$ nhỏ hơn rất nhiều so với $T$ ($t \\ll T$), có thể xấp xỉ $1 - e^{-\\lambda t} \\approx \\lambda t$ để tính nhanh, nhưng thi THPT nên bấm thẳng $2^{-t/T}$ để đảm bảo chính xác tuyệt đối.',
    ],
    workedExample: {
      problem:
        'Chất phóng xạ $^{210}_{84}\\text{Po}$ có chu kỳ bán rã $T = 138\\text{ ngày}$ phân rã $\\alpha$ thành $^{206}_{82}\\text{Pb}$. Ban đầu mẫu Po tinh khiết. Sau bao lâu tỷ số hạt Pb tạo thành và hạt Po còn lại bằng $7$?',
      approach:
        'Áp dụng công thức tỷ số: $\\frac{N_{\\text{Pb}}}{N_{\\text{Po}}} = 2^{t/T} - 1 = 7 \\Rightarrow 2^{t/T} = 8 = 2^3 \\Rightarrow t = 3T = 3\\cdot 138 = 414\\text{ ngày}$.',
      answer: '414 ngày',
    },
  },
];
