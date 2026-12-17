import type { ChapterData } from '../types/physics';

export const CHAPTERS: ChapterData[] = [
  {
    id: 'c1-nhiet',
    number: 1,
    title: 'Chương 1: Vật lí nhiệt',
    shortTitle: 'Vật lí nhiệt',
    subtitle: 'Cấu trúc chất, Nội năng, Định luật I NĐLH & Nhiệt chuyển thể',
    examWeight: '22% – 25% đề thi',
    accentColor: 'amber',
    overview:
      'Chương nền tảng mở đầu chương trình Vật lí 12 mới. Câu hỏi thường khai thác mạnh quy ước dấu Định luật I Nhiệt động lực học, đọc đồ thị nhiệt độ – thời gian khi đun nóng/chuyển thể và bài toán cân bằng nhiệt có kèm quá trình nóng chảy/hóa hơi.',
    topics: [
      {
        id: 'c1-t1',
        title: 'Mô hình động học phân tử & Sự chuyển thể',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Nắm vững sự khác biệt về khoảng cách, lực tương tác và chuyển động phân tử ở 3 thể Rắn – Lỏng – Khí cùng đặc điểm nhiệt độ trong quá trình chuyển thể.',
        keyPoints: [
          {
            title: '3 nội dung cốt lõi của thuyết động học phân tử',
            content:
              'Các chất được cấu tạo từ các hạt riêng biệt (phân tử). Các phân tử chuyển động hỗn loạn không ngừng; nhiệt độ càng cao, tốc độ chuyển động nhiệt càng lớn. Giữa các phân tử có đồng thời lực hút và lực đẩy (lực tương tác phân tử).',
          },
          {
            title: 'Đặc điểm quá trình chuyển thể (Nóng chảy / Hóa hơi)',
            content:
              'Trong suốt thời gian nóng chảy (của chất kết tinh) hoặc sôi ở áp suất không đổi, nhiệt độ của chất KHÔNG TĂNG dù vẫn tiếp tục nhận nhiệt lượng. Nhiệt lượng nhận vào dùng để phá vỡ liên kết giữa các phân tử (tăng thế năng phân tử).',
            highlight: true,
          },
          {
            title: 'Bay hơi và Sôi',
            content:
              'Bay hơi xảy ra ở mọi nhiệt độ trên bề mặt thoáng của chất lỏng. Sôi xảy ra ở một nhiệt độ xác định (phụ thuộc bản chất chất lỏng và áp suất bề mặt) ở cả bên trong lòng và trên bề mặt chất lỏng.',
          },
        ],
        comparisonTable: {
          headers: ['Đặc điểm', 'Thể rắn', 'Thể lỏng', 'Thể khí'],
          rows: [
            ['Khoảng cách phân tử', 'Rất gần nhau', 'Xa hơn thể rắn một chút', 'Rất xa nhau (gấp hàng chục lần kích thước phân tử)'],
            ['Lực tương tác', 'Rất mạnh', 'Trung bình (lớn hơn khí, nhỏ hơn rắn)', 'Rất yếu (gần như bằng 0 ở khí lí tưởng)'],
            ['Chuyển động nhiệt', 'Dao động quanh VTCB cố định', 'Dao động quanh VTCB có thể dịch chuyển', 'Chuyển động hỗn loạn hoàn toàn về mọi phía'],
            ['Hình dạng & Thể tích', 'Xác định cả hai', 'Thể tích xác định, hình dạng theo bình', 'Không xác định cả hai (chiếm toàn bộ bình)'],
          ],
        },
        commonTraps: [
          'Nhầm lẫn: Khi nước đá đang tan ở $0^\\circ\\text{C}$, động năng trung bình của phân tử không đổi (vì $T$ không đổi), chỉ có thế năng tương tác phân tử tăng lên làm nội năng tăng.',
          'Chất rắn vô định hình (thủy tinh, nhựa đường) KHÔNG có nhiệt độ nóng chảy xác định, khác với chất rắn kết tinh.',
        ],
      },
      {
        id: 'c1-t2',
        title: 'Nội năng & Định luật I Nhiệt động lực học',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Trọng tâm tuyệt đối của Chương 1: xác định đúng dấu của $A$, $Q$, $\\Delta U$ trong các quá trình truyền nhiệt và thực hiện công.',
        keyPoints: [
          {
            title: 'Khái niệm Nội năng ($U$)',
            content:
              'Nội năng của một vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Nội năng phụ thuộc vào **nhiệt độ $T$** và **thể tích $V$** của vật: $U = f(T, V)$. Riêng với khí lí tưởng, thế năng tương tác bằng 0 nên $U$ chỉ phụ thuộc vào $T$.',
          },
          {
            title: 'Hai cách làm biến đổi nội năng',
            content:
              'Có hai cách làm biến đổi nội năng: **Thực hiện công** (có sự chuyển hóa từ cơ năng sang nội năng) và **Truyền nhiệt** (chỉ có sự truyền trực tiếp nội năng từ vật nóng sang vật lạnh hơn).',
          },
          {
            title: 'Định luật I Nhiệt động lực học & Quy ước dấu',
            content:
              'Độ biến thiên nội năng bằng tổng công và nhiệt lượng mà hệ nhận được: $$\\Delta U = A + Q$$ Quy ước dấu chuẩn SGK: $Q > 0$ (hệ nhận nhiệt), $Q < 0$ (hệ tỏa/truyền nhiệt); $A > 0$ (hệ nhận công / bị nén), $A < 0$ (hệ thực hiện công / giãn nở).',
            highlight: true,
          },
        ],
        commonTraps: [
          'Cẩn thận chiều nén/giãn khí: Khi khí **giãn nở đẩy piston** đi lên $\\Rightarrow$ khí **thực hiện công** $\\Rightarrow A < 0$. Nhiều bạn thay nhầm $A > 0$ dẫn đến sai dấu $\\Delta U$.',
          'Trong quá trình đẳng tích ($V = \\text{const}$), khí không thực hiện công và không nhận công: $A = 0 \\Rightarrow \\Delta U = Q$.',
        ],
        quickExample: {
          question:
            'Truyền cho khối khí trong xi-lanh nhiệt lượng $150\\text{ J}$, khối khí nở ra và thực hiện một công $90\\text{ J}$ đẩy piston. Tính độ biến thiên nội năng của khối khí.',
          solution:
            'Khí nhận nhiệt $\\Rightarrow Q = +150\\text{ J}$. Khí thực hiện công $\\Rightarrow A = -90\\text{ J}$. Theo Định luật I NĐLH: $\\Delta U = A + Q = -90 + 150 = +60\\text{ J}$ (nội năng tăng $60\\text{ J}$).',
        },
      },
      {
        id: 'c1-t3',
        title: 'Thang nhiệt độ, Nhiệt dung riêng & Nhiệt chuyển thể',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Nắm chắc chuyển đổi thang Kelvin – Celsius và công thức tính nhiệt lượng trong cả 2 giai đoạn: thay đổi nhiệt độ và chuyển thể.',
        keyPoints: [
          {
            title: 'Thang nhiệt độ Celsius và Kelvin (nhiệt độ tuyệt đối)',
            content:
              'Liên hệ chuẩn: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$ (hoặc $273{,}15$ tùy đề cho). Lưu ý cực kỳ quan trọng về **độ biến thiên nhiệt độ**: $\\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C})$.',
            highlight: true,
          },
          {
            title: 'Nhiệt lượng làm thay đổi nhiệt độ',
            content:
              'Công thức: $Q = m \\cdot c \\cdot \\Delta T$, với $c$ là nhiệt dung riêng ($\\text{J}/(\\text{kg}\\cdot\\text{K})$), tức nhiệt lượng cần thiết để làm $1\\text{ kg}$ chất đó tăng thêm $1\\text{ K}$ (hoặc $1^\\circ\\text{C}$).',
          },
          {
            title: 'Nhiệt nóng chảy riêng ($\\lambda$) & Nhiệt hóa hơi riêng ($L$)',
            content:
              'Nhiệt lượng để làm nóng chảy hoàn toàn khối lượng $m$ ở nhiệt độ nóng chảy: $Q = \\lambda m$ ($\\lambda$ có đơn vị $\\text{J/kg}$). Nhiệt lượng để hóa hơi hoàn toàn khối lượng $m$ ở nhiệt độ sôi: $Q = L m$ ($L$ có đơn vị $\\text{J/kg}$).',
          },
        ],
        commonTraps: [
          'Khi bài toán đun nước đá từ $-10^\\circ\\text{C}$ thành hơi nước ở $100^\\circ\\text{C}$, phải chia đủ 4 giai đoạn: (1) Đá tăng từ $-10^\\circ\\text{C} \\to 0^\\circ\\text{C}$ dùng $c_{\\text{đá}}$; (2) Đá tan ở $0^\\circ\\text{C}$ dùng $\\lambda$; (3) Nước tăng $0^\\circ\\text{C} \\to 100^\\circ\\text{C}$ dùng $c_{\\text{nước}}$; (4) Hóa hơi dùng $L$.',
          'Không bao giờ cộng $273$ vào $\\Delta t$! Ví dụ tăng từ $20^\\circ\\text{C}$ lên $50^\\circ\\text{C}$ thì $\\Delta T = 50 - 20 = 30\\text{ K}$ (không phải $303\\text{ K}$).',
        ],
      },
    ],
  },
  {
    id: 'c2-khi',
    number: 2,
    title: 'Chương 2: Khí lí tưởng',
    shortTitle: 'Khí lí tưởng',
    subtitle: 'Các đẳng quá trình, Phương trình trạng thái & Động học phân tử khí',
    examWeight: '25% – 28% đề thi',
    accentColor: 'sky',
    overview:
      'Chương có tỷ trọng câu hỏi vận dụng đồ thị và tính toán rất cao (đặc biệt ở Phần II Đúng/Sai và Phần III Trả lời ngắn). Học sinh cần thuộc lòng 3 đẳng quá trình, phương trình Clapeyron và liên hệ giữa áp suất – động năng phân tử – nhiệt độ.',
    topics: [
      {
        id: 'c2-t1',
        title: 'Các định luật thực nghiệm & Phương trình trạng thái khí lí tưởng',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Từ 3 thông số trạng thái $(p, V, T)$ với $T$ bắt buộc tính theo Kelvin, thiết lập phương trình liên hệ cho lượng khí xác định và cho $n$ mol khí.',
        keyPoints: [
          {
            title: '3 Đẳng quá trình của một lượng khí xác định ($m = \\text{const}$)',
            content:
              '• **Đẳng nhiệt ($T = \\text{const}$ — Định luật Boyle)**: $p_1 V_1 = p_2 V_2$ (đường đẳng nhiệt trong hệ $p-V$ là nhánh hypebol).\n• **Đẳng áp ($p = \\text{const}$ — Định luật Charles)**: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ (đường đẳng áp trong hệ $V-T$ là đường thẳng kéo dài đi qua gốc tọa độ $O$).\n• **Đẳng tích ($V = \\text{const}$)**: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$ (đường đẳng tích trong hệ $p-T$ là đường thẳng kéo dài qua gốc $O$).',
            highlight: true,
          },
          {
            title: 'Phương trình trạng thái & Phương trình Clapeyron',
            content:
              'Với lượng khí xác định: $$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$$ Với $n = \\frac{m}{M}$ mol khí: $$pV = nRT = \\frac{m}{M}RT$$ Trong hệ SI: $p$ ($\\text{Pa}$), $V$ ($\text{m}^3$), $T$ ($\text{K}$), $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.',
            highlight: true,
          },
        ],
        commonTraps: [
          'Lỗi sai kinh điển: Thay nhiệt độ độ C ($t$) trực tiếp vào $\\frac{pV}{T}$ thay vì đổi sang Kelvin ($T = t + 273$).',
          'Nhầm đơn vị trong $pV = nRT$: Nếu dùng $R = 8{,}31$ thì $V$ BẮT BUỘC đổi sang $\\text{m}^3$ ($1\\text{ lít} = 10^{-3}\\text{ m}^3$) và $p$ sang $\\text{Pa}$ ($1\\text{ atm} \\approx 1{,}013\\cdot 10^5\\text{ Pa}$), khối lượng mol $M$ đổi sang $\\text{kg/mol}$ hoặc tính thẳng $n = \\frac{m(\\text{g})}{M(\\text{g/mol})}$.',
        ],
        quickExample: {
          question:
            'Một lượng khí lí tưởng ở $27^\\circ\\text{C}$, áp suất $2\\text{ atm}$, thể tích $6\\text{ lít}$ được nén đẳng nhiệt xuống còn $4\\text{ lít}$, sau đó đun nóng đẳng tích lên $177^\\circ\\text{C}$. Tìm áp suất cuối.',
          solution:
            'Giai đoạn 1 (đẳng nhiệt): $p_2 = \\frac{p_1 V_1}{V_2} = \\frac{2\\cdot 6}{4} = 3\\text{ atm}$. Giai đoạn 2 (đẳng tích): $T_1 = 27 + 273 = 300\\text{ K}$, $T_3 = 177 + 273 = 450\\text{ K} \\Rightarrow p_3 = p_2\\frac{T_3}{T_1} = 3\\cdot\\frac{450}{300} = 4{,}5\\text{ atm}$.',
        },
      },
      {
        id: 'c2-t2',
        title: 'Áp suất khí theo mô hình động học phân tử & Động năng trung bình',
        mustKnow: true,
        examFrequency: 'Cao',
        summary:
          'Giải thích bản chất vi mô của áp suất và nhiệt độ tuyệt đối $T$ thông qua mật độ phân tử $\\mu$ và động năng tịnh tiến trung bình.',
        keyPoints: [
          {
            title: 'Công thức áp suất chất khí theo mô hình động học phân tử',
            content:
              '$$p = \\frac{1}{3}\\mu m \\overline{v^2} = \\frac{2}{3}\\mu \\overline{W_đ}$$ Trong đó $\\mu = \\frac{N}{V}$ là mật độ phân tử ($\\text{phân tử/m}^3$), $m$ là khối lượng 1 phân tử, $\\overline{v^2}$ là trung bình của bình phương tốc độ.',
          },
          {
            title: 'Động năng tịnh tiến trung bình & Tốc độ căn quân phương',
            content:
              'Động năng tịnh tiến trung bình của phân tử khí lí tưởng CHỈ phụ thuộc vào nhiệt độ tuyệt đối $T$: $$\\overline{W_đ} = \\frac{3}{2}kT$$ với hằng số Boltzmann $k = \\frac{R}{N_A} \\approx 1{,}38\\cdot 10^{-23}\\text{ J/K}$. Suy ra tốc độ căn quân phương: $$v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3kT}{m}} = \\sqrt{\\frac{3RT}{M}}$$',
            highlight: true,
          },
        ],
        commonTraps: [
          'Ở CÙNG một nhiệt độ $T$, mọi loại khí lí tưởng khác nhau (như $\\text{H}_2$ và $\\text{O}_2$) đều có **cùng động năng trung bình $\\overline{W_đ}$**, nhưng khí nhẹ hơn ($M$ nhỏ hơn) có tốc độ căn quân phương $v_{\\text{rms}}$ lớn hơn.',
          'Mật độ phân tử $\\mu = \\frac{p}{kT}$ (suy ra từ $p = \\mu kT$).',
        ],
      },
    ],
  },
  {
    id: 'c3-tu',
    number: 3,
    title: 'Chương 3: Từ trường',
    shortTitle: 'Từ trường',
    subtitle: 'Lực từ, Cảm ứng điện từ, Dòng điện xoay chiều & Sóng điện từ',
    examWeight: '25% – 28% đề thi',
    accentColor: 'indigo',
    overview:
      'Chương kết hợp cả hình dung không gian 3D (chiều lực từ, chiều dòng điện cảm ứng) và công thức tính toán suất điện động, dòng điện xoay chiều, máy biến áp.',
    topics: [
      {
        id: 'c3-t1',
        title: 'Từ trường & Lực từ tác dụng lên dây dẫn mang dòng điện',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Xác định phương, chiều và độ lớn lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện đặt trong từ trường đều.',
        keyPoints: [
          {
            title: 'Độ lớn lực từ & Quy tắc bàn tay trái',
            content:
              'Lực từ $\\vec{F}$ tác dụng lên đoạn dây dài $L$ mang dòng $I$ đặt trong từ trường đều $\\vec{B}$: $$F = B I L \\sin\\alpha$$ với $\\alpha = (\\vec{B}, \\vec{I})$. Chiều tuân theo **quy tắc bàn tay trái**: Đặt bàn tay trái hứng các đường sức từ xuyên vào lòng bàn tay, chiều từ cổ tay đến ngón giữa chỉ chiều dòng $I$, ngón cái choãi ra $90^\\circ$ chỉ chiều lực từ $\\vec{F}$.',
            highlight: true,
          },
          {
            title: 'Các trường hợp góc đặc biệt',
            content:
              'Khi dây dẫn song song với đường sức từ ($\\alpha = 0^\\circ$ hoặc $180^\\circ$) thì $F = 0$. Khi dây vuông góc với đường sức từ ($\\alpha = 90^\\circ$) thì $F_{\\max} = BIL$ (đây cũng là cách định nghĩa độ lớn cảm ứng từ $B = \\frac{F_{\\max}}{IL}$, đơn vị Tesla $\\text{T}$).',
          },
        ],
        commonTraps: [
          'Nhầm lẫn giữa quy tắc bàn tay trái (xác định chiều **lực từ**) và quy tắc nắm tay phải (xác định chiều **đường sức từ** do dòng điện sinh ra).',
          'Quên tính lực căng dây hoặc trọng lực khi cân bằng đoạn dây dẫn treo trong từ trường (phải vẽ đủ hợp lực $\\vec{P} + \\vec{F} + \\vec{T} = \\vec{0}$).',
        ],
      },
      {
        id: 'c3-t2',
        title: 'Từ thông & Hiện tượng cảm ứng điện từ',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Tính từ thông qua khung dây, vận dụng định luật Lenz tìm chiều dòng cảm ứng và định luật Faraday tính suất điện động cảm ứng.',
        keyPoints: [
          {
            title: 'Từ thông ($\\Phi$)',
            content:
              'Từ thông qua khung dây $N$ vòng, diện tích mỗi vòng $S$: $$\\Phi = N B S \\cos\\alpha$$ Trong đó $\\alpha = (\\vec{n}, \\vec{B})$ là góc hợp bởi **vectơ pháp tuyến $\\vec{n}$** của mặt phẳng khung dây và vectơ cảm ứng từ $\\vec{B}$. Đơn vị: Weber ($\\text{Wb}$).',
            highlight: true,
          },
          {
            title: 'Định luật Lenz & Định luật Faraday',
            content:
              '• **Định luật Lenz**: Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại** sự biến thiên từ thông ban đầu qua mạch kín (tăng thì chống lại bằng cách ngược chiều $\\vec{B}$; giảm thì bù vào bằng cách cùng chiều $\\vec{B}$).\n• **Định luật Faraday**: $$e_c = -\\frac{\\Delta \\Phi}{\\Delta t}, \\quad |e_c| = N\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right|$$',
            highlight: true,
          },
        ],
        commonTraps: [
          'Đề bài rất hay gài góc hợp bởi $\\vec{B}$ và **mặt phẳng khung dây** (ví dụ $\\beta = 30^\\circ$). Khi đó góc $\\alpha = (\\vec{n}, \\vec{B}) = 90^\\circ - 30^\\circ = 60^\\circ$!',
          'Khung dây đặt cố định nhưng $B$ biến thiên đều theo thời gian: $\\Delta \\Phi = N S \\cos\\alpha \\cdot (B_2 - B_1)$. Nếu khung có điện trở $R$, cường độ dòng cảm ứng $I_c = \\frac{|e_c|}{R}$.',
        ],
      },
      {
        id: 'c3-t3',
        title: 'Đại cương dòng điện xoay chiều, Máy biến áp & Sóng điện từ',
        mustKnow: true,
        examFrequency: 'Cao',
        summary:
          'Nắm các giá trị hiệu dụng, nguyên tắc tạo dòng xoay chiều, công thức máy biến áp lí tưởng và tính chất của sóng điện từ.',
        keyPoints: [
          {
            title: 'Giá trị hiệu dụng & Biểu thức tức thời',
            content:
              'Từ thông biến thiên điều hòa $\\Phi = \\Phi_0\\cos(\\omega t)$ sinh ra suất điện động $e = E_0\\sin(\\omega t)$ với $E_0 = \\omega N B S$. Liên hệ giá trị hiệu dụng và cực đại: $$I = \\frac{I_0}{\\sqrt{2}}, \\quad U = \\frac{U_0}{\\sqrt{2}}, \\quad E = \\frac{E_0}{\\sqrt{2}}$$ Công suất tỏa nhiệt trên điện trở thuần $R$: $P = I^2 R$.',
          },
          {
            title: 'Máy biến áp lí tưởng',
            content:
              'Hoạt động dựa trên hiện tượng cảm ứng điện từ, chỉ biến đổi điện áp **xoay chiều** (không dùng cho dòng một chiều không đổi), **không làm thay đổi tần số** $f$: $$\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$$',
            highlight: true,
          },
          {
            title: 'Sóng điện từ',
            content:
              'Là sóng ngang gồm $\\vec{E}$ và $\\vec{B}$ vuông góc với nhau và vuông góc phương truyền sóng $\\vec{v}$, dao động **cùng pha**. Truyền được trong chân không với tốc độ $c \\approx 3\\cdot 10^8\\text{ m/s}$, bước sóng $\\lambda = cT = \\frac{c}{f}$.',
          },
        ],
        commonTraps: [
          'Số chỉ của ampe kế, vôn kế xoay chiều và thông số ghi trên thiết bị điện gia dụng (220 V) đều là **giá trị hiệu dụng**, không phải cực đại ($220\\sqrt{2}\\text{ V}$).',
          'Trong sóng điện từ, $\\vec{E}$ và $\\vec{B}$ biến thiên **cùng pha** nhau (khi $E$ cực đại thì $B$ cũng cực đại), nhiều bạn hay nhầm thành vuông pha.',
        ],
      },
    ],
  },
  {
    id: 'c4-hatnhan',
    number: 4,
    title: 'Chương 4: Vật lí hạt nhân',
    shortTitle: 'Vật lí hạt nhân',
    subtitle: 'Độ hụt khối, Năng lượng liên kết, Phản ứng hạt nhân & Phóng xạ',
    examWeight: '22% – 25% đề thi',
    accentColor: 'emerald',
    overview:
      'Chương dễ "ăn điểm tuyệt đối" nếu nắm chắc 4 định luật bảo toàn, quy đổi đơn vị khối lượng nguyên tử ($1\\text{ u} \\approx 931{,}5\\text{ MeV}/c^2$) và công thức phóng xạ theo lũy thừa của $2^{-t/T}$.',
    topics: [
      {
        id: 'c4-t1',
        title: 'Cấu tạo hạt nhân, Độ hụt khối & Năng lượng liên kết',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Xác định số proton, neutron, tính độ hụt khối, năng lượng liên kết và so sánh độ bền vững của hạt nhân.',
        keyPoints: [
          {
            title: 'Ký hiệu hạt nhân & Bán kính',
            content:
              'Hạt nhân $^A_Z X$ gồm $Z$ proton và $N = A - Z$ neutron (tổng $A$ nucleon). Bán kính gần đúng: $R = R_0 A^{1/3}$ với $R_0 \\approx 1{,}2\\cdot 10^{-15}\\text{ m} = 1{,}2\\text{ fm}$. Mật độ hạt nhân gần như không đổi với mọi hạt nhân.',
          },
          {
            title: 'Độ hụt khối & Năng lượng liên kết',
            content:
              'Độ hụt khối: $$\\Delta m = Z m_p + (A - Z) m_n - m_X$$ Năng lượng liên kết: $$W_{lk} = \\Delta m \\cdot c^2$$ Năng lượng liên kết riêng (đặc trưng cho **mức độ bền vững** của hạt nhân): $$\\varepsilon = \\frac{W_{lk}}{A}$$',
            highlight: true,
          },
        ],
        commonTraps: [
          'Hạt nhân bền vững nhất là hạt nhân có **năng lượng liên kết riêng $\\varepsilon$ lớn nhất** (nằm ở vùng $50 \\le A \\le 80$, như $^{56}_{26}\\text{Fe}$), KHÔNG phải hạt nhân có $W_{lk}$ lớn nhất.',
          'Kiểm tra kỹ đề cho khối lượng **hạt nhân** hay khối lượng **nguyên tử** (nếu tính theo khối lượng nguyên tử thì $\\Delta m = Z m_{\\text{H}} + (A-Z)m_n - m_{\\text{nguyên tử } X}$ để triệt tiêu khối lượng electron).',
        ],
      },
      {
        id: 'c4-t2',
        title: 'Phản ứng hạt nhân & Năng lượng tỏa/thu',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Viết phương trình phản ứng cân bằng $A, Z$ và tính năng lượng phản ứng hạt nhân qua khối lượng hoặc độ hụt khối / năng lượng liên kết.',
        keyPoints: [
          {
            title: '4 Định luật bảo toàn trong phản ứng hạt nhân',
            content:
              '1. Bảo toàn điện tích ($Z_1 + Z_2 = Z_3 + Z_4$).\n2. Bảo toàn số nucleon / số khối ($A_1 + A_2 = A_3 + A_4$).\n3. Bảo toàn năng lượng toàn phần.\n4. Bảo toàn động lượng ($\\vec{p}_1 + \\vec{p}_2 = \\vec{p}_3 + \\vec{p}_4$).',
            highlight: true,
          },
          {
            title: 'Năng lượng phản ứng hạt nhân ($\\Delta E$)',
            content:
              '$$\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})c^2 = (W_{lk\\text{ sau}} - W_{lk\\text{ trước}}) = K_{\\text{sau}} - K_{\\text{trước}}$$ Nếu $\\Delta E > 0$: phản ứng **tỏa năng lượng**. Nếu $\\Delta E < 0$: phản ứng **thu năng lượng**.',
            highlight: true,
          },
          {
            title: 'Phân hạch và Nhiệt hạch (Tổng hợp hạt nhân)',
            content:
              '• **Phân hạch**: Hạt nhân rất nặng ($^{235}\\text{U}, ^{239}\\text{Pu}$) hấp thụ neutron chậm vỡ thành hai hạt nhân trung bình (tỏa năng lượng).\n• **Tổng hợp hạt nhân (Nhiệt hạch)**: Hai hạt nhân rất nhẹ ($^2_1\\text{H}, ^3_1\\text{H}$) kết hợp ở nhiệt độ siêu cao tạo hạt nhân nặng hơn ($^4_2\\text{He}$), tỏa năng lượng tính trên 1 đơn vị khối lượng lớn hơn nhiều so với phân hạch.',
          },
        ],
        commonTraps: [
          'Dấu ngược chiều nhau: $\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})c^2$ nhưng lại bằng $(W_{lk\\text{ sau}} - W_{lk\\text{ trước}})$ và $(\\Delta m_{\\text{sau}} - \\Delta m_{\\text{trước}})c^2$. Học sinh rất hay lấy $W_{lk\\text{ trước}} - W_{lk\\text{ sau}}$ dẫn đến sai dấu tỏa/thu!',
          'Phản ứng hạt nhân KHÔNG bảo toàn khối lượng nghỉ, KHÔNG bảo toàn số proton riêng lẻ, KHÔNG bảo toàn số neutron riêng lẻ.',
        ],
      },
      {
        id: 'c4-t3',
        title: 'Hiện tượng phóng xạ & Định luật phóng xạ',
        mustKnow: true,
        examFrequency: 'Rất cao',
        summary:
          'Bản chất 4 tia phóng xạ và công thức tính số hạt, khối lượng còn lại, số hạt bị phân rã, độ phóng xạ theo chu kỳ bán rã $T$.',
        keyPoints: [
          {
            title: 'Bản chất các tia phóng xạ',
            content:
              '• **Tia $\\alpha$**: Dòng hạt nhân $^4_2\\text{He}$ (lệch về bản âm tụ điện, đâm xuyên kém, ion hóa mạnh).\n• **Tia $\\beta^-$**: Dòng electron $^0_{-1}e$ (lệch mạnh về bản dương).\n• **Tia $\\beta^+$**: Dòng positron $^0_{+1}e$ (lệch về bản âm).\n• **Tia $\\gamma$**: Sóng điện từ bước sóng rất ngắn (không mang điện, KHÔNG bị lệch trong điện trường/từ trường, đâm xuyên cực mạnh).',
          },
          {
            title: 'Định luật phóng xạ & Độ phóng xạ ($H$)',
            content:
              'Số hạt nhân và khối lượng **còn lại** sau thời gian $t$: $$N = N_0 \\cdot 2^{-\\frac{t}{T}} = N_0 e^{-\\lambda t}, \\qquad m = m_0 \\cdot 2^{-\\frac{t}{T}}$$ Số hạt nhân **đã bị phân rã**: $\\Delta N = N_0\\left(1 - 2^{-\\frac{t}{T}}\\right)$.\nĐộ phóng xạ: $$H = \\lambda N = H_0 \\cdot 2^{-\\frac{t}{T}}, \\quad \\lambda = \\frac{\\ln 2}{T}$$ Đơn vị SI của $H$ là Becquerel ($1\\text{ Bq} = 1\\text{ phân rã/s}$).',
            highlight: true,
          },
        ],
        commonTraps: [
          'Khi tính độ phóng xạ $H = \\lambda N$ ra đơn vị $\\text{Bq}$, BẮT BUỘC đổi chu kỳ bán rã $T$ sang **giây (s)** trước khi tính $\\lambda = \\frac{\\ln 2}{T}$.',
          'Đọc kỹ đề hỏi **khối lượng chất phóng xạ còn lại** hay **khối lượng hạt nhân con tạo thành**: $m_{\\text{con}} = \\frac{A_{\\text{con}}}{A_{\\text{mẹ}}}\\Delta m_{\\text{mẹ}} = \\frac{A_{\\text{con}}}{A_{\\text{mẹ}}} m_0 (1 - 2^{-t/T})$.',
        ],
      },
    ],
  },
];
