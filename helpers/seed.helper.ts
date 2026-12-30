import bcrypt from "bcryptjs";
import City from "../models/city.model";
import AccountCompany from "../models/account-company.model";
import AccountUser from "../models/account-user.model";
import Job from "../models/job.model";
import CV from "../models/cv.model";

export async function runSeed({ reset = false }: { reset?: boolean } = {}) {
  if (reset) {
    await Promise.all([
      City.deleteMany({}),
      AccountCompany.deleteMany({}),
      AccountUser.deleteMany({}),
      Job.deleteMany({}),
      CV.deleteMany({})
    ]);
  }

  // 1. Thành phố (khớp đúng tên trong thanh tìm kiếm & menu của project-2-fe)
  const cityNames = ["Hà Nội", "Đà Nẵng", "Hồ Chí Minh", "Hải Phòng", "Cần Thơ"];
  const cities = await City.create(cityNames.map((name) => ({ name })));
  const cityMap: Record<string, string> = Object.fromEntries(
    cities.map((c) => [c.name || "", c.id])
  );

  // Mật khẩu chung cho tài khoản demo: Admin@123 (đạt đủ quy tắc validate >= 8 ký tự, hoa, thường, số, ký tự đặc biệt)
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash("Admin@123", salt);

  // 2. Tài khoản doanh nghiệp (khớp Top Công Ty IT trên HeaderMenu)
  const companiesData = [
    {
      companyName: "FPT Software",
      email: "hr@fptsoftware.vn",
      password: hashedPassword,
      city: cityMap["Hà Nội"],
      address: "Tòa nhà FPT, 17 Duy Tân, Cầu Giấy, Hà Nội",
      companyModel: "Outsourcing & Product",
      companyEmployees: "1000+ nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Không có OT",
      description:
        "<p><strong>FPT Software</strong> là công ty công nghệ hàng đầu Việt Nam chuyên cung cấp dịch vụ chuyển đổi số, phát triển phần mềm, AI và Cloud cho các tập đoàn toàn cầu.</p><ul><li>Môi trường làm việc quốc tế, cơ hội onsite Nhật Bản, Mỹ, Châu Âu</li><li>Thưởng tháng 13, thưởng hiệu suất và gói bảo hiểm FPT Care</li></ul>",
      logo: "/assets/images/demo-cong-ty-1.png",
      phone: "02473007300"
    },
    {
      companyName: "Techcombank",
      email: "hr@techcombank.vn",
      password: hashedPassword,
      city: cityMap["Hà Nội"],
      address: "6 Quang Trung, Hoàn Kiếm, Hà Nội",
      companyModel: "Product / Fintech",
      companyEmployees: "1000+ nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Linh hoạt theo dự án",
      description:
        "<p><strong>Techcombank Digital</strong> tiên phong chuyển đổi số ngành tài chính ngân hàng với nền tảng cloud-native, microservices và big data phục vụ hàng chục triệu khách hàng.</p>",
      logo: "/assets/images/demo-cong-ty-2.jpg",
      phone: "02439446368"
    },
    {
      companyName: "MB Bank",
      email: "hr@mbbank.vn",
      password: hashedPassword,
      city: cityMap["Hà Nội"],
      address: "18 Lê Văn Lương, Cầu Giấy, Hà Nội",
      companyModel: "Product / Digital Banking",
      companyEmployees: "1000+ nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Không có OT",
      description:
        "<p><strong>MB Bank</strong> xây dựng hệ sinh thái ngân hàng số hàng đầu Việt Nam với hơn 25 triệu người dùng, chú trọng đầu tư mạnh vào đội ngũ kỹ sư phần mềm, dữ liệu và an ninh mạng.</p>",
      logo: "/assets/images/demo-cong-ty-1.png",
      phone: "02462661088"
    },
    {
      companyName: "ABC.LTD",
      email: "hr@abcltd.vn",
      password: hashedPassword,
      city: cityMap["Đà Nẵng"],
      address: "Tòa nhà ICT, Công viên Phần mềm, Hải Châu, Đà Nẵng",
      companyModel: "Product & SaaS",
      companyEmployees: "150 - 300 nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Không có OT",
      description:
        "<p><strong>ABC.LTD</strong> phát triển các sản phẩm SaaS và thương mại điện tử cho thị trường Đông Nam Á và Châu Âu, đề cao văn hóa kỹ thuật tinh gọn và làm việc hybrid linh hoạt.</p>",
      logo: "/assets/images/demo-cong-ty-2.jpg",
      phone: "02363889900"
    },
    {
      companyName: "VNG Corporation",
      email: "hr@vng.vn",
      password: hashedPassword,
      city: cityMap["Hồ Chí Minh"],
      address: "VNG Campus, Khu Chế xuất Tân Thuận, Quận 7, Hồ Chí Minh",
      companyModel: "Product / Internet",
      companyEmployees: "1000+ nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Không có OT",
      description:
        "<p><strong>VNG Corporation</strong> là kỳ lân công nghệ tiên phong tại Việt Nam trong các lĩnh vực Zalo, ZaloPay, Cloud và Game với hàng trăm triệu người dùng khu vực.</p>",
      logo: "/assets/images/demo-cong-ty-1.png",
      phone: "02839623888"
    },
    {
      companyName: "Viettel Digital",
      email: "hr@viettel.vn",
      password: hashedPassword,
      city: cityMap["Hồ Chí Minh"],
      address: "285 Cách Mạng Tháng Tám, Quận 10, Hồ Chí Minh",
      companyModel: "Product / Fintech",
      companyEmployees: "500 - 1000 nhân viên",
      workingTime: "Thứ 2 - Thứ 6",
      workOvertime: "Hỗ trợ trả lương OT",
      description:
        "<p><strong>Viettel Digital</strong> phát triển hệ sinh thái tài chính số Viettel Money, hạ tầng thanh toán quy mô lớn và các giải pháp dữ liệu thông minh.</p>",
      logo: "/assets/images/demo-cong-ty-2.jpg",
      phone: "02862555888"
    }
  ];

  const companies = await AccountCompany.create(companiesData);
  const companyMap: Record<string, string> = Object.fromEntries(
    companies.map((c) => [c.companyName || "", c.id])
  );

  // 3. Danh sách việc làm IT (12 tin, phủ đủ 5 kỹ năng menu + 3 thành phố + đủ cấp bậc & hình thức)
  const defaultImages = [
    "/assets/images/demo-banner-1.jpg",
    "/assets/images/demo-banner-2.jpg",
    "/assets/images/demo-banner-3.jpg"
  ];

  const jobsData = [
    {
      companyId: companyMap["FPT Software"],
      title: "Senior Frontend Developer (ReactJS / NextJS)",
      salaryMin: 1800,
      salaryMax: 3000,
      position: "senior",
      workingForm: "flexible",
      technologies: ["ReactJS", "Javascript", "HTML5", "CSS3", "TypeScript"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển giao diện web hiệu năng cao với ReactJS, Next.js và TypeScript.</li><li>Phối hợp chặt chẽ với team UI/UX và Backend để tối ưu trải nghiệm người dùng.</li><li>Review code và mentor các thành viên Junior trong nhóm.</li></ul><h3>Yêu cầu</h3><ul><li>Từ 3 năm kinh nghiệm làm việc thực tế với ReactJS và Javascript ES6+.</li><li>Thành thạo HTML5, CSS3, Tailwind CSS và RESTful API.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["FPT Software"],
      title: "Fresher Backend Developer (NodeJS / Express)",
      salaryMin: 600,
      salaryMax: 1000,
      position: "fresher",
      workingForm: "office",
      technologies: ["NodeJS", "Javascript", "MongoDB"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Xây dựng API với NodeJS, Express và MongoDB cho các dự án chuyển đổi số.</li><li>Được đào tạo bài bản về kiến trúc hệ thống, Git workflow và kiểm thử.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["Techcombank"],
      title: "Fullstack Javascript Engineer (ReactJS & NodeJS)",
      salaryMin: 1500,
      salaryMax: 2600,
      position: "middle",
      workingForm: "flexible",
      technologies: ["ReactJS", "NodeJS", "Javascript", "TypeScript"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Thiết kế và phát triển các ứng dụng nội bộ và cổng dịch vụ khách hàng số.</li><li>Tối ưu bảo mật, hiệu năng truy vấn cơ sở dữ liệu và độ tin cậy API.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["Techcombank"],
      title: "Engineering Manager - Digital Banking Platform",
      salaryMin: 3500,
      salaryMax: 5500,
      position: "manager",
      workingForm: "office",
      technologies: ["NodeJS", "Java", "Cloud", "Microservices"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Dẫn dắt 2-3 squad kỹ sư phần mềm xây dựng nền tảng ngân hàng số quy mô lớn.</li><li>Định hướng kiến trúc kỹ thuật và quy trình CI/CD.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["MB Bank"],
      title: "Middle Frontend Engineer (HTML5 / CSS3 / ReactJS)",
      salaryMin: 1200,
      salaryMax: 2200,
      position: "middle",
      workingForm: "office",
      technologies: ["HTML5", "CSS3", "Javascript", "ReactJS"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển các phân hệ giao diện cho hệ sinh thái App & Web ngân hàng MB.</li><li>Xây dựng thư viện UI Component tái sử dụng chuẩn Design System.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["MB Bank"],
      title: "Junior Backend Developer (NodeJS / TypeScript)",
      salaryMin: 900,
      salaryMax: 1500,
      position: "junior",
      workingForm: "office",
      technologies: ["NodeJS", "TypeScript", "MongoDB"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển microservices phục vụ thanh toán và quản lý tài khoản khách hàng.</li><li>Viết unit test, tài liệu API OpenAPI/Swagger.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["ABC.LTD"],
      title: "Frontend Developer (ReactJS / Tailwind) - Remote",
      salaryMin: 1000,
      salaryMax: 1800,
      position: "junior",
      workingForm: "remote",
      technologies: ["ReactJS", "HTML5", "CSS3", "Javascript"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển sản phẩm SaaS thương mại điện tử đa quốc gia, làm việc hoàn toàn từ xa.</li><li>Tối ưu SEO, Core Web Vitals và trải nghiệm responsive trên mobile.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["ABC.LTD"],
      title: "Backend NodeJS Developer - Đà Nẵng",
      salaryMin: 1200,
      salaryMax: 2000,
      position: "middle",
      workingForm: "flexible",
      technologies: ["NodeJS", "Javascript", "PostgreSQL", "Docker"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Xây dựng hệ thống xử lý đơn hàng real-time và tích hợp webhook bên thứ ba.</li><li>Triển khai dịch vụ trên Docker và AWS.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["VNG Corporation"],
      title: "Senior NodeJS Backend Engineer (ZaloPay)",
      salaryMin: 2200,
      salaryMax: 3800,
      position: "senior",
      workingForm: "flexible",
      technologies: ["NodeJS", "TypeScript", "Redis", "Kafka"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển hệ thống thanh toán chịu tải hàng chục nghìn giao dịch/giây.</li><li>Tham gia thiết kế hệ thống phân tán độ sẵn sàng cao.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["VNG Corporation"],
      title: "Frontend Web Intern (HTML5 / CSS3 / Javascript)",
      salaryMin: 300,
      salaryMax: 500,
      position: "intern",
      workingForm: "office",
      technologies: ["HTML5", "CSS3", "Javascript", "ReactJS"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Thực tập sinh Frontend được mentor 1-1 bởi các Senior Engineer tại VNG Campus.</li><li>Tham gia cắt giao diện chuẩn pixel-perfect và tích hợp API thực tế.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["Viettel Digital"],
      title: "Fullstack Developer (NodeJS / ReactJS) - HCM",
      salaryMin: 1400,
      salaryMax: 2400,
      position: "middle",
      workingForm: "office",
      technologies: ["ReactJS", "NodeJS", "Javascript", "CSS3"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Phát triển cổng đối tác doanh nghiệp cho hệ sinh thái Viettel Money.</li><li>Đảm bảo hiệu năng hệ thống và trải nghiệm mượt mà cho hàng nghìn merchant.</li></ul>",
      images: defaultImages
    },
    {
      companyId: companyMap["Viettel Digital"],
      title: "UI/Frontend Developer (HTML5 / CSS3 / NextJS)",
      salaryMin: 1000,
      salaryMax: 1700,
      position: "junior",
      workingForm: "remote",
      technologies: ["HTML5", "CSS3", "ReactJS", "NextJS"],
      description:
        "<h3>Mô tả công việc</h3><ul><li>Thiết kế giao diện landing page, dashboard quản trị và web app với Next.js + Tailwind CSS.</li></ul>",
      images: defaultImages
    }
  ];

  const jobs = await Job.create(jobsData);

  // 4. Tài khoản ứng viên mẫu
  await AccountUser.create([
    {
      fullName: "Quang Ninh",
      email: "ungvien@gmail.com",
      password: hashedPassword,
      avatar: "/assets/images/demo-cong-ty-1.png",
      phone: "0987654321"
    },
    {
      fullName: "Trần Minh Anh",
      email: "minhanh.dev@gmail.com",
      password: hashedPassword,
      avatar: "/assets/images/demo-cong-ty-2.jpg",
      phone: "0912345678"
    }
  ]);

  // 5. CV ứng tuyển mẫu
  await CV.create([
    {
      jobId: jobs[0].id,
      fullName: "Quang Ninh",
      email: "ungvien@gmail.com",
      phone: "0987654321",
      fileCV: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      viewed: true,
      status: "approved"
    },
    {
      jobId: jobs[2].id,
      fullName: "Quang Ninh",
      email: "ungvien@gmail.com",
      phone: "0987654321",
      fileCV: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      viewed: false,
      status: "initial"
    },
    {
      jobId: jobs[1].id,
      fullName: "Trần Minh Anh",
      email: "minhanh.dev@gmail.com",
      phone: "0912345678",
      fileCV: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      viewed: true,
      status: "initial"
    },
    {
      jobId: jobs[8].id,
      fullName: "Trần Minh Anh",
      email: "minhanh.dev@gmail.com",
      phone: "0912345678",
      fileCV: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      viewed: true,
      status: "rejected"
    }
  ]);

  console.log(
    `[Seed project-2-be] Đã nạp: ${cities.length} thành phố, ${companies.length} công ty, ${jobs.length} việc làm, 2 ứng viên (ungvien@gmail.com / Admin@123), 4 CV mẫu.`
  );
}

export async function seedIfEmpty() {
  const [cityCount, companyCount, jobCount] = await Promise.all([
    City.countDocuments({}),
    AccountCompany.countDocuments({}),
    Job.countDocuments({})
  ]);

  if (cityCount === 0 && companyCount === 0 && jobCount === 0) {
    console.log("[Seed project-2-be] Database trống, bắt đầu tự động nạp dữ liệu mẫu...");
    await runSeed({ reset: false });
  }
}
