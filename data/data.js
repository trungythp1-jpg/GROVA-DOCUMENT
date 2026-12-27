/* =========================================================
   GROVA DOCUMENT
   DATA.JS — VERSION 201
========================================================= */

window.GROVA_DATA = {

  /* =======================================================
     APPLICATION
  ======================================================= */

  app: {
    name: "GROVA DOCUMENT",
    shortName: "GROVA DOC",
    description: "Hệ thống quản lý văn bản và hồ sơ GROVA HOLDINGS",
    version: "201"
  },

  /* =======================================================
     COMPANY
  ======================================================= */

  company: {
    name: "CÔNG TY CỔ PHẦN GROVA HOLDINGS",
    taxCode: "0202328361",
    address: "49A/348 Trần Nguyên Hãn, Phường An Biên, Thành phố Hải Phòng",
    representative: "PHẠM VĂN HỌC",
    position: "Giám Đốc"
  },

  /* =======================================================
     DOCUMENT TEMPLATES
  ======================================================= */

  templates: [

    {
      id: "00",
      code: "BIA-HĐ",
      name: "Bìa hợp đồng",
      title: "BÌA HỢP ĐỒNG",
      description: "Tạo bìa hợp đồng GROVA theo mẫu A4, nhập thông tin và in/xuất PDF.",
      category: "Hợp đồng",
      icon: "📘",
      file: "./templates/00-bia-hop-dong.html",
      enabled: true
    },

    {
      id: "01",
      code: "HĐNT",
      name: "Hợp đồng nguyên tắc",
      title: "HỢP ĐỒNG NGUYÊN TẮC",
      description: "Thi công lắp đặt khung thép thang máy",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/01-hop-dong-nguyen-tac.html",
      enabled: true
    },

    {
      id: "02",
      code: "PLHĐ",
      name: "Phụ lục hợp đồng",
      title: "PHỤ LỤC HỢP ĐỒNG THI CÔNG",
      description: "Phụ lục công trình thi công khung thép thang máy",
      category: "Hợp đồng",
      icon: "📋",
      file: "./templates/02-phu-luc-hop-dong.html",
      enabled: true
    },

    {
      id: "03",
      code: "PĐNTC",
      name: "Phiếu đề nghị thi công",
      title: "PHIẾU ĐỀ NGHỊ THI CÔNG",
      description: "Phiếu đề nghị thi công nội bộ công ty",
      category: "Thi công",
      icon: "📝",
      file: "./templates/03-de-nghi-thi-cong.html",
      enabled: true
    },

    {
      id: "04",
      code: "BBPS",
      name: "Biên bản xác nhận phát sinh",
      title: "BIÊN BẢN XÁC NHẬN PHÁT SINH",
      description: "Xác nhận các nội dung phát sinh của công trình",
      category: "Thi công",
      icon: "➕",
      file: "./templates/04-xac-nhan-phat-sinh.html",
      enabled: true
    },

    {
      id: "05",
      code: "BBNTBG",
      name: "Biên bản nghiệm thu và bàn giao",
      title: "BIÊN BẢN NGHIỆM THU VÀ BÀN GIAO",
      description: "Nghiệm thu và bàn giao khung thép thang máy",
      category: "Nghiệm thu",
      icon: "✅",
      file: "./templates/05-nghiem-thu-ban-giao.html",
      enabled: true
    },

    {
      id: "06",
      code: "ĐNTT",
      name: "Đề nghị thanh toán",
      title: "ĐỀ NGHỊ THANH TOÁN",
      description: "Đề nghị thanh toán giá trị thi công lắp khung thép thang máy",
      category: "Thanh toán",
      icon: "💰",
      file: "./templates/06-de-nghi-thanh-toan.html",
      enabled: true
    },

    {
      id: "07",
      code: "ĐCCN",
      name: "Đối chiếu công nợ",
      title: "BIÊN BẢN ĐỐI CHIẾU VÀ XÁC NHẬN CÔNG NỢ",
      description: "Đối chiếu và xác nhận công nợ giữa hai bên",
      category: "Công nợ",
      icon: "🧾",
      file: "./templates/07-doi-chieu-cong-no.html",
      enabled: true
    },

    {
      id: "27",
      code: "ĐCCN-TC",
      name: "Biên bản đối chiếu công nợ tiền công",
      title: "BIÊN BẢN ĐỐI CHIẾU VÀ XÁC NHẬN CÔNG NỢ TIỀN CÔNG",
      description: "Tổng hợp tiền công và các khoản đã thanh toán theo từng công trình của người lao động; hai bên xác nhận và ký.",
      category: "Nhân sự",
      icon: "🧾",
      file: "./templates/27-doi-chieu-cong-no-tien-cong.html",
      enabled: true
    },

    {
      id: "08",
      code: "HĐLĐ",
      name: "Hợp đồng lao động",
      title: "HỢP ĐỒNG LAO ĐỘNG",
      description: "Hợp đồng lao động",
      category: "Nhân sự",
      icon: "👤",
      file: "./templates/08-hop-dong-lao-dong.html",
      enabled: true
    },

    {
      id: "09",
      code: "BBTLHĐ",
      name: "Biên bản thanh lý hợp đồng",
      title: "BIÊN BẢN THANH LÝ HỢP ĐỒNG",
      description: "Thanh lý hợp đồng thi công lắp đặt khung thép thang máy",
      category: "Hợp đồng",
      icon: "📑",
      file: "./templates/09-thanh-ly-hop-dong.html",
      enabled: true
    },

    {
      id: "10",
      code: "PĐHKĐH",
      name: "Phiếu đặt hàng khung định hình",
      title: "PHIẾU ĐẶT HÀNG KHUNG ĐỊNH HÌNH",
      description: "Phiếu đặt hàng khung thép thang máy, tự tạo dòng chiều cao tầng theo số tầng nhập tay.",
      category: "Thi công",
      icon: "📐",
      file: "./templates/10-phieu-dat-hang-khung-dinh-hinh.html",
      enabled: true
    },

    {
      id: "11",
      code: "PĐHTM",
      name: "Phiếu đặt hàng thang máy",
      title: "PHIẾU ĐẶT HÀNG THANG MÁY",
      description: "Phiếu đặt hàng thang máy, nhập thông tin công trình, thông số kỹ thuật, ghi chú và ngày giao hàng.",
      category: "Thi công",
      icon: "🛗",
      file: "./templates/11-phieu-dat-hang-thang-may.html",
      enabled: true
    },

    {
      id: "20",
      code: "PĐHTM-GROVA",
      name: "Phiếu đặt hàng thang máy GROVA",
      title: "PHIẾU ĐẶT HÀNG THANG MÁY GROVA",
      description: "Phiếu đặt hàng thang máy GROVA; nhập thông tin công trình, thông số kỹ thuật, lựa chọn vật liệu hoàn thiện, chiều cao tầng, ghi chú và tiến độ giao hàng; kèm phụ lục hình ảnh mẫu, in/xuất PDF A4 ngang.",
      category: "Thi công",
      icon: "🛗",
      file: "./templates/20-phieu-dat-hang-thang-may-grova.html",
      enabled: true
    },

    {
      id: "28",
      code: "HD-KT-GROVA",
      name: "Hợp đồng cung cấp khung thép thang máy GROVA",
      title: "HỢP ĐỒNG CUNG CẤP, GIA CÔNG VÀ LẮP ĐẶT KHUNG THÉP THANG MÁY",
      description: "Hợp đồng giữa GROVA HOLDINGS và khách hàng; thông tin công trình, cấu hình kỹ thuật, giá trị, thanh toán, nghiệm thu, bảo hành; lưu nháp và in/xuất PDF A4.",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/28-hop-dong-cung-cap-khung-thep-grova.html",
      enabled: true
    },

    {
      id: "29",
      code: "HD-KINH-GROVA",
      name: "Hợp đồng cung cấp kính thang máy GROVA",
      title: "HỢP ĐỒNG CUNG CẤP KÍNH THANG MÁY",
      description: "Hợp đồng cung cấp kính thang máy; quản lý chủng loại, chiều dày, màu sắc, kích thước, khối lượng, giá trị, thanh toán và giao nhận; lưu nháp và in/xuất PDF A4.",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/29-hop-dong-cung-cap-kinh-thang-may-grova.html",
      enabled: true
    },

    {
      id: "12",
      code: "BG-KT",
      name: "Báo giá khung thép thang máy",
      title: "BÁO GIÁ KHUNG THÉP THANG MÁY",
      description: "Báo giá khung thép thang máy, tự tính tổng, lưu nháp và in/xuất PDF.",
      category: "Báo giá",
      icon: "🧾",
      file: "./templates/12-bao-gia-khung-thep.html",
      enabled: true
    },

    {
      id: "13",
      code: "BG-TM",
      name: "Báo giá thang máy GROVA",
      title: "BÁO GIÁ THANG MÁY GROVA",
      description: "Báo giá thang máy GROVA; có lựa chọn nhập tay cho thiết bị, tùy chọn kỹ thuật và bản in/PDF hiển thị giá trị đã chọn gọn gàng.",
      category: "Báo giá",
      icon: "🛗",
      file: "./templates/13-bao-gia-thang-may-grova.html",
      enabled: true
    },

    {
      id: "14",
      code: "BG-DA",
      name: "Báo giá thang máy Đức Anh",
      title: "BÁO GIÁ THANG MÁY ĐỨC ANH",
      description: "Báo giá thang máy Đức Anh Việt Nam; cấu hình thiết bị, lựa chọn vật liệu, tự tính giá trị và VAT, lưu nháp, in/xuất PDF.",
      category: "Báo giá",
      icon: "🛗",
      file: "./templates/14-bao-gia-thang-may-duc-anh.html",
      enabled: true
    },

    {
      id: "15",
      code: "HDKT-DA",
      name: "Hợp đồng kinh tế thang máy Đức Anh",
      title: "HỢP ĐỒNG KINH TẾ THANG MÁY ĐỨC ANH",
      description: "Hợp đồng kinh tế thang máy Đức Anh; thông tin công trình, điều khoản, giá trị, thanh toán và phụ lục đặc tính kỹ thuật; lưu nháp và xuất PDF.",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/15-hop-dong-kinh-te-thang-may-duc-anh.html",
      enabled: true
    },

    {
      id: "18",
      code: "HDKT-GROVA",
      name: "Hợp đồng kinh tế thang máy GROVA",
      title: "HỢP ĐỒNG KINH TẾ THANG MÁY GROVA",
      description: "Hợp đồng kinh tế thang máy GROVA HOLDINGS; thông tin công trình, điều khoản, giá trị, thanh toán và phụ lục đặc tính kỹ thuật; lưu nháp và xuất PDF.",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/16-hop-dong-kinh-te-thang-may-grova.html",
      enabled: true
    },

    {
      id: "16",
      code: "BBHTP",
      name: "Biên bản làm việc tại hiện trường với thầu phụ",
      title: "BIÊN BẢN LÀM VIỆC TẠI HIỆN TRƯỜNG",
      description: "Biên bản kiểm tra tình trạng khung thang máy, ghi nhận kết luận và ký trực tiếp trên điện thoại.",
      category: "Thi công",
      icon: "📝",
      file: "./templates/16-bien-ban-hien-truong-thau-phu.html",
      enabled: true
    },

    {
      id: "17",
      code: "BBVP",
      name: "Biên bản vi phạm và xử lý vi phạm",
      title: "BIÊN BẢN VI PHẠM VÀ XỬ LÝ VI PHẠM",
      description: "Ghi nhận vi phạm tại công trình, chọn công trình và nhân sự từ danh mục, ký online và xuất PDF A4.",
      category: "Thi công",
      icon: "⚠️",
      file: "./templates/17-bien-ban-vi-pham.html",
      enabled: true
    },

    {
      id: "21",
      code: "BG-LNCT",
      name: "Biểu Giá Lợi Nhuận Công Trình",
      title: "BIỂU GIÁ LỢI NHUẬN CÔNG TRÌNH",
      description: "Tính giá vốn, giá bán đề xuất và lợi nhuận theo từng thang máy trong công trình.",
      category: "Kế toán",
      icon: "📊",
      file: "./templates/21-bieu-gia-loi-nhuan-cong-trinh.html",
      enabled: true
    },

    {
      id: "25",
      code: "TB-GH-TM",
      name: "Thông báo giao hàng thang máy GROVA",
      title: "THÔNG BÁO GIAO HÀNG THANG MÁY",
      description: "Thông báo lịch giao thiết bị, danh mục hàng hóa và điều kiện phối hợp nhận hàng tại công trình.",
      category: "Thi công",
      icon: "🚚",
      file: "./templates/25-thong-bao-giao-hang-thang-may-grova.html",
      enabled: true
    },

    {
      id: "26",
      code: "ĐNTT-TM",
      name: "Giấy đề nghị thanh toán thang máy GROVA",
      title: "GIẤY ĐỀ NGHỊ THANH TOÁN THANG MÁY",
      description: "Đề nghị khách hàng thanh toán theo điều khoản hợp đồng thang máy GROVA; không tự động đối chiếu công nợ.",
      category: "Thanh toán",
      icon: "💳",
      file: "./templates/26-de-nghi-thanh-toan-thang-may-grova.html",
      enabled: true
    },

    {
      id: "22",
      code: "BBNT-TM",
      name: "Biên bản nghiệm thu và bàn giao thang máy",
      title: "BIÊN BẢN NGHIỆM THU VÀ BÀN GIAO THANG MÁY",
      description: "Nghiệm thu thiết bị, kiểm định, hồ sơ, hướng dẫn vận hành, bàn giao và ghi nhận mốc bảo hành theo hợp đồng thang máy GROVA.",
      category: "Nghiệm thu",
      icon: "🛗",
      file: "./templates/22-bien-ban-nghiem-thu-ban-giao-thang-may.html",
      enabled: true
    },

    {
      id: "23",
      code: "BBTLHĐ-TM",
      name: "Biên bản thanh lý hợp đồng thang máy",
      title: "BIÊN BẢN THANH LÝ HỢP ĐỒNG THANG MÁY",
      description: "Quyết toán giá trị hợp đồng, phát sinh, VAT, thanh toán, công nợ và nghĩa vụ bảo hành/bảo trì còn hiệu lực.",
      category: "Hợp đồng",
      icon: "📑",
      file: "./templates/23-bien-ban-thanh-ly-hop-dong-thang-may.html",
      enabled: true
    },

    {
      id: "24",
      code: "TTCD-TM",
      name: "Thỏa thuận chấm dứt hợp đồng thang máy trước thời hạn",
      title: "THỎA THUẬN CHẤM DỨT HỢP ĐỒNG THANG MÁY TRƯỚC THỜI HẠN",
      description: "Ghi nhận căn cứ chấm dứt, khối lượng đã thực hiện, thiết bị đã đặt mua, chi phí có chứng từ, đối trừ và hoàn trả.",
      category: "Hợp đồng",
      icon: "📄",
      file: "./templates/24-thoa-thuan-cham-dut-hop-dong-thang-may.html",
      enabled: true
    },

    {
      id: "19",
      code: "PT-GROVA",
      name: "Phiếu thu GROVA",
      title: "PHIẾU THU",
      description: "Phiếu thu tiền mặt hoặc chuyển khoản; tự đọc số tiền bằng chữ và in/xuất PDF A4.",
      category: "Kế toán",
      icon: "🧾",
      file: "./templates/19-phieu-thu-grova.html",
      enabled: true
    },

  ],

  /* =======================================================
     DEFAULT STATISTICS
  ======================================================= */

  stats: {
    documents: 0,
    projects: 0,
    customers: 0,
    employees: 0
  },

  /* =======================================================
     RECENT DOCUMENTS
  ======================================================= */

  recentDocuments: []

};
