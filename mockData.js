// Hand-written core mock courses (used as high-quality anchor listings)
const INITIAL_COURSES = [
  {
    id: "COSE213",
    name: "Data Structures",
    professor: "Prof. Sarah Johnson",
    college: "정보대학 (College of Informatics)",
    department: "컴퓨터학과 (Computer Science & Engineering)",
    language: "English",
    type: "Major Required",
    semesters: ["1st Semester", "2nd Semester"],
    rating: 4.6,
    reviewsCount: 3,
    foreignStudentInfo: {
      englishRatio: 95,
      koreanDifficulty: "Easy",
      recommendRatio: 92
    },
    courseFeatures: {
      homework: "Heavy",
      presentation: "No",
      examType: "Written Exams & Coding Projects",
      attendance: "Electronic Check"
    },
    reviews: [
      {
        id: "rev1",
        author: "ExchangeStudent99",
        rating: 5,
        semester: "2025 2nd Semester",
        text: "Excellent course! Prof. Johnson is a native speaker, so the English delivery is flawless. The homework coding assignments are quite challenging but you learn a lot. Highly recommended for exchange students who want to build a solid coding foundation.",
        date: "2025-12-15",
        likes: 12,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Heavy",
        presentation: "No",
        examType: "Written Exams & Coding Projects",
        attendance: "Electronic Check"
      },
      {
        id: "rev2",
        author: "KU_Global_Tiger",
        rating: 4,
        semester: "2025 2nd Semester",
        text: "The exams are standard but cover a lot of theory. Slides are very detailed. Prof. Johnson is helpful during office hours. Make sure to start the projects early as they take time.",
        date: "2025-12-10",
        likes: 5,
        likedBy: [],
        englishRatio: 90,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Heavy",
        presentation: "No",
        examType: "Written Exams & Coding Projects",
        attendance: "Electronic Check"
      },
      {
        id: "rev3",
        author: "Anonymous",
        rating: 5,
        semester: "2025 1st Semester",
        text: "The best CS course I've taken at KU. Very clear syllabus, and no Korean language skill is needed at all. Group chats on KakaoTalk are active and friendly.",
        date: "2025-06-20",
        likes: 8,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Heavy",
        presentation: "No",
        examType: "Written Exams & Coding Projects",
        attendance: "Electronic Check"
      }
    ]
  },
  {
    id: "BUSS205",
    name: "Principles of Management",
    professor: "Prof. Jun-ho Choi",
    college: "경영대학 (Business School)",
    department: "경영학과 (Business Administration)",
    language: "English",
    type: "Major Required",
    semesters: ["1st Semester", "2nd Semester", "Summer School"],
    rating: 3.8,
    reviewsCount: 2,
    foreignStudentInfo: {
      englishRatio: 80,
      koreanDifficulty: "Moderate",
      recommendRatio: 75
    },
    courseFeatures: {
      homework: "Medium",
      presentation: "Yes",
      examType: "Term Projects & Presentations",
      attendance: "Roll Call"
    },
    reviews: [
      {
        id: "rev4",
        author: "BizTigress",
        rating: 4,
        semester: "2025 2nd Semester",
        text: "A lot of group work! The professor explains case studies in English, but sometimes adds explanations in Korean. If you get a mixed team, you'll get along fine. Good practice for presentations.",
        date: "2025-12-14",
        likes: 4,
        likedBy: [],
        englishRatio: 80,
        koreanDifficulty: "Moderate",
        recommend: true,
        homework: "Medium",
        presentation: "Yes",
        examType: "Term Projects & Presentations",
        attendance: "Roll Call"
      },
      {
        id: "rev5",
        author: "Anonymous",
        rating: 3,
        semester: "2025 1st Semester",
        text: "The lecture slides are in English, but the class discussion can veer into Korean when domestic students ask questions. The workload is heavy on case presentations.",
        date: "2025-06-18",
        likes: 6,
        likedBy: [],
        englishRatio: 80,
        koreanDifficulty: "Moderate",
        recommend: false,
        homework: "Medium",
        presentation: "Yes",
        examType: "Term Projects & Presentations",
        attendance: "Roll Call"
      }
    ]
  },
  {
    id: "ECON101",
    name: "Introduction to Economics",
    professor: "Prof. David Lee",
    college: "정경대학 (College of Political Science & Economics)",
    department: "경제학과 (Economics)",
    language: "English",
    type: "General Education",
    semesters: ["1st Semester", "2nd Semester", "Winter School"],
    rating: 4.2,
    reviewsCount: 2,
    foreignStudentInfo: {
      englishRatio: 90,
      koreanDifficulty: "Easy",
      recommendRatio: 85
    },
    courseFeatures: {
      homework: "Light",
      presentation: "No",
      examType: "Multiple Choice Exams",
      attendance: "Electronic Check"
    },
    reviews: [
      {
        id: "rev6",
        author: "EconLover",
        rating: 4,
        semester: "2025 2nd Semester",
        text: "Very straightforward class. Midterm and Final are entirely multiple choice based on the textbook. Prof. Lee speaks clear English. Highly recommended for general credit.",
        date: "2025-12-11",
        likes: 9,
        likedBy: [],
        englishRatio: 90,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Light",
        presentation: "No",
        examType: "Multiple Choice Exams",
        attendance: "Electronic Check"
      },
      {
        id: "rev7",
        author: "AnonymExchange",
        rating: 4.5,
        semester: "2025 Winter School",
        text: "Fast-paced during winter school, but extremely fair grading. He posts lectures online too, which is very helpful.",
        date: "2026-01-15",
        likes: 3,
        likedBy: [],
        englishRatio: 90,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Light",
        presentation: "No",
        examType: "Multiple Choice Exams",
        attendance: "Electronic Check"
      }
    ]
  },
  {
    id: "LING201",
    name: "Introduction to Linguistics",
    professor: "Prof. Min-ji Park",
    college: "문과대학 (College of Liberal Arts)",
    department: "언어학과 (Linguistics)",
    language: "Korean",
    type: "Major Elective",
    semesters: ["1st Semester"],
    rating: 3.2,
    reviewsCount: 2,
    foreignStudentInfo: {
      englishRatio: 30,
      koreanDifficulty: "Hard",
      recommendRatio: 40
    },
    courseFeatures: {
      homework: "Medium",
      presentation: "No",
      examType: "Essay Exams",
      attendance: "Roll Call"
    },
    reviews: [
      {
        id: "rev8",
        author: "LinguistNomad",
        rating: 3,
        semester: "2025 1st Semester",
        text: "The course is taught mostly in Korean. The professor is nice but the terms in Korean linguistics are very academic and hard to understand for non-native speakers. Exams require writing short essays in Korean.",
        date: "2025-06-22",
        likes: 10,
        likedBy: [],
        englishRatio: 30,
        koreanDifficulty: "Hard",
        recommend: false,
        homework: "Medium",
        presentation: "No",
        examType: "Essay Exams",
        attendance: "Roll Call"
      },
      {
        id: "rev9",
        author: "GlobalTiger88",
        rating: 3.5,
        semester: "2025 1st Semester",
        text: "I survived because of the friendly Korean classmates who shared their notes. If you are not Topik Level 5 or higher, this will be highly stressful.",
        date: "2025-06-25",
        likes: 7,
        likedBy: [],
        englishRatio: 30,
        koreanDifficulty: "Hard",
        recommend: false,
        homework: "Medium",
        presentation: "No",
        examType: "Essay Exams",
        attendance: "Roll Call"
      }
    ]
  },
  {
    id: "COSE102",
    name: "Introduction to Computer Science",
    professor: "Prof. Sarah Johnson",
    college: "정보대학 (College of Informatics)",
    department: "컴퓨터학과 (Computer Science & Engineering)",
    language: "English",
    type: "Major Required",
    semesters: ["1st Semester", "Summer School"],
    rating: 4.8,
    reviewsCount: 2,
    foreignStudentInfo: {
      englishRatio: 100,
      koreanDifficulty: "Easy",
      recommendRatio: 98
    },
    courseFeatures: {
      homework: "Light",
      presentation: "No",
      examType: "Written Exams & Short Projects",
      attendance: "Electronic Check"
    },
    reviews: [
      {
        id: "rev10",
        author: "CodingBeginner",
        rating: 5,
        semester: "2025 1st Semester",
        text: "Perfect introductory class. Prof. Johnson is enthusiastic and explains concepts step-by-step. Extremely welcoming environment for international students.",
        date: "2025-06-15",
        likes: 4,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Light",
        presentation: "No",
        examType: "Written Exams & Short Projects",
        attendance: "Electronic Check"
      },
      {
        id: "rev11",
        author: "Anonymous",
        rating: 4.5,
        semester: "2025 1st Semester",
        text: "Good intro to Python. Lab sessions are helpful. Easy A if you follow all weekly exercises.",
        date: "2025-06-17",
        likes: 2,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Light",
        presentation: "No",
        examType: "Written Exams & Short Projects",
        attendance: "Electronic Check"
      }
    ]
  },
  {
    id: "BUSS311",
    name: "International Business",
    professor: "Prof. Hans Schmidt",
    college: "경영대학 (Business School)",
    department: "경영학과 (Business Administration)",
    language: "English",
    type: "Major Elective",
    semesters: ["2nd Semester"],
    rating: 4.4,
    reviewsCount: 2,
    foreignStudentInfo: {
      englishRatio: 100,
      koreanDifficulty: "Easy",
      recommendRatio: 90
    },
    courseFeatures: {
      homework: "Medium",
      presentation: "Yes",
      examType: "Case Studies & Group Projects",
      attendance: "Electronic Check"
    },
    reviews: [
      {
        id: "rev12",
        author: "EuroStudent",
        rating: 5,
        semester: "2025 2nd Semester",
        text: "Prof. Schmidt is very open and runs the class like a European seminar. Discussions are engaging. The group work is interesting as we get to select multinational companies to analyze.",
        date: "2025-12-16",
        likes: 8,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Medium",
        presentation: "Yes",
        examType: "Case Studies & Group Projects",
        attendance: "Electronic Check"
      },
      {
        id: "rev13",
        author: "Anonymous",
        rating: 3.8,
        semester: "2025 2nd Semester",
        text: "The content is great. Presentations are graded strictly, but the feedback is valuable. Safe choice for English-only speakers.",
        date: "2025-12-18",
        likes: 3,
        likedBy: [],
        englishRatio: 100,
        koreanDifficulty: "Easy",
        recommend: true,
        homework: "Medium",
        presentation: "Yes",
        examType: "Case Studies & Group Projects",
        attendance: "Electronic Check"
      }
    ]
  }
];

const COLLEGES_AND_DEPARTMENTS = {
  "경영대학 (Business School)": [
    "경영학과 (Business Administration)"
  ],
  "문과대학 (College of Liberal Arts)": [
    "국어국문학과 (Korean Language & Literature)",
    "철학과 (Philosophy)",
    "한국사학과 (Korean History)",
    "사학과 (History)",
    "사회학과 (Sociology)",
    "한문학과 (Sino-Korean Literature)",
    "영어영문학과 (English Language & Literature)",
    "독어독문학과 (German Language & Literature)",
    "불어불문학과 (French Language & Literature)",
    "중어중문학과 (Chinese Language & Literature)",
    "노어노문학과 (Russian Language & Literature)",
    "일어일문학과 (Japanese Language & Literature)",
    "서어서문학과 (Spanish Language & Literature)",
    "언어학과 (Linguistics)"
  ],
  "생명과학대학 (College of Life Sciences & Biotechnology)": [
    "생명과학부 (School of Life Sciences)",
    "생명공학부 (School of Biotechnology)",
    "식품공학과 (Department of Food Science & Technology)",
    "환경생태공학부 (School of Environmental Science & Ecological Engineering)",
    "식품자원경제학과 (Department of Food & Resource Economics)"
  ],
  "정경대학 (College of Political Science & Economics)": [
    "정치외교학과 (Political Science & International Relations)",
    "경제학과 (Economics)",
    "통계학과 (Statistics)",
    "행정학과 (Public Administration)"
  ],
  "이과대학 (College of Science)": [
    "수학과 (Mathematics)",
    "물리학과 (Physics)",
    "화학과 (Chemistry)",
    "지구환경과학과 (Earth & Environmental Sciences)"
  ],
  "공과대학 (College of Engineering)": [
    "화공생명공학과 (Chemical & Biological Engineering)",
    "건축사회환경공학부 (School of Civil, Environmental & Architectural Engineering)",
    "건축학과 (Department of Architecture)",
    "기계공학부 (School of Mechanical Engineering)",
    "전기전자공학부 (School of Electrical Engineering)",
    "신소재공학부 (School of Materials Science & Engineering)",
    "산업경영공학부 (School of Industrial & Management Engineering)",
    "반도체공학과 (Department of Semiconductor Engineering)",
    "융합에너지공학과 (Department of Nano-Biosystem & Chemical Engineering)",
    "차세대통신학과 (Department of Next-generation Communications)"
  ],
  "의과대학 (College of Medicine)": [
    "의학과 (Medicine)"
  ],
  "사범대학 (College of Education)": [
    "교육학과 (Education)",
    "체육교육과 (Physical Education)",
    "가정교육과 (Home Economics Education)",
    "수학교육과 (Mathematics Education)",
    "국어교육과 (Korean Language Education)",
    "영어교육과 (English Education)",
    "지리교육과 (Geography Education)",
    "역사교육과 (History Education)"
  ],
  "간호대학 (College of Nursing)": [
    "간호학과 (Nursing)"
  ],
  "정보대학 (College of Informatics)": [
    "컴퓨터학과 (Computer Science & Engineering)"
  ],
  "디자인조형학부 (School of Art & Design)": [
    "디자인조형학부 (Art & Design)"
  ],
  "국제대학 (Division of International Studies)": [
    "국제학과 (International Studies)"
  ],
  "미디어대학 (School of Media & Communication)": [
    "미디어학부 (Media & Communication)"
  ],
  "보건과학대학 (College of Health Science)": [
    "바이오의공학부 (School of Biomedical Engineering)",
    "바이오시스템의과학부 (School of Biosystem & Biomedical Science)",
    "보건환경융합과학부 (School of Health & Environmental Science)",
    "보건정책관리학부 (Department of Health Policy & Management)"
  ],
  "자유전공학부 (School of Interdisciplinary Studies)": [
    "자유전공학부 (Interdisciplinary Studies)"
  ],
  "스마트보안학부 (School of Smart Security)": [
    "스마트보안학부 (Smart Security)"
  ],
  "스마트모빌리티학부 (School of Smart Mobility)": [
    "스마트모빌리티학부 (Smart Mobility)"
  ],
  "학부대학 (School of General Education)": [
    "학부대학 (General Education)"
  ]
};

// ==========================================
// DYNAMIC MOCK COURSE GENERATOR (AUTO-SEEDS AT LEAST 6 COURSES PER DEPT)
// ==========================================
function getDeptPrefix(deptName) {
  const match = deptName.match(/\(([^)]+)\)/);
  if (!match) return "KUrse";
  const eng = match[1];
  
  const overrides = {
    "Business Administration": "BUSS",
    "Computer Science & Engineering": "COSE",
    "Economics": "ECON",
    "Linguistics": "LING",
    "Mathematics": "MATH",
    "Physics": "PHYS",
    "Chemistry": "CHEM",
    "Medicine": "MEDI",
    "Nursing": "NURS",
    "Education": "EDUC",
    "Art & Design": "DESN",
    "International Studies": "INTL",
    "Media & Communication": "JMCO",
    "Sociology": "SOCI",
    "Philosophy": "PHIL",
    "History": "HIST",
    "Public Administration": "PAAD"
  };
  
  if (overrides[eng]) return overrides[eng];
  
  // Fallback 1: Uppercase letters
  let uppers = eng.replace(/[^A-Z]/g, "");
  if (uppers.length >= 3) return uppers.substring(0, 4);
  
  // Fallback 2: First letters of words
  let words = eng.split(/\s+/);
  let prefix = words.map(w => w[0]).join("").toUpperCase();
  if (prefix.length >= 3) return prefix.substring(0, 4);
  
  return eng.substring(0, 4).toUpperCase();
}

function generateMockDatabase() {
  const generatedCourses = [...INITIAL_COURSES];
  
  const profs = [
    "Prof. Alexander Wright", "Prof. Elizabeth Vance", "Prof. Sophia Laurent", 
    "Prof. Chloe Bennett", "Prof. Marcus Aurelius", "Prof. Liam O'Connor",
    "Prof. Min-soo Park", "Prof. Ji-young Kim", "Prof. Tae-hyun Lee",
    "Prof. Hye-won Yoon", "Prof. Ji-ah Jung", "Prof. Daniel Smith"
  ];
  
  const reviewTemplates = [
    "The lecture material is extremely well structured and the professor is very responsive to questions. Recommended for anyone looking for a solid overview.",
    "Highly engaging discussions! The workload is manageable, and the exams are very fair. Great choice for international students.",
    "Very clear explanations and structured slides. Homework assignments were practical and helped consolidate the concepts.",
    "The course is great, but be prepared for regular assignments. The grading is fair and the professor is very supportive during office hours."
  ];

  const homeworkOpts = ["Light", "Medium", "Heavy"];
  const presentationOpts = ["Yes", "No"];
  const examOpts = ["Written Exams", "Coding Projects", "Reports & Essays", "Multiple Choice Exams", "Term Projects & Presentations"];
  const attendanceOpts = ["Electronic Check", "Roll Call", "Random Quizzes", "No Check"];
  const courseTypes = ["Major Required", "Major Elective", "General Education"];
  
  for (const college in COLLEGES_AND_DEPARTMENTS) {
    const depts = COLLEGES_AND_DEPARTMENTS[college];
    
    depts.forEach(dept => {
      // Find existing courses matching this department
      const existing = generatedCourses.filter(c => c.department === dept);
      const needed = 6 - existing.length;
      
      if (needed > 0) {
        const prefix = getDeptPrefix(dept);
        const match = dept.match(/\(([^)]+)\)/);
        const deptEngName = match ? match[1] : "Studies";
        
        // Course name templates
        const nameTemplates = [
          `Introduction to ${deptEngName}`,
          `Principles of ${deptEngName}`,
          `Research Methods in ${deptEngName}`,
          `Advanced ${deptEngName}`,
          `Special Topics in ${deptEngName}`,
          `Seminar on ${deptEngName}`
        ];
        
        for (let i = existing.length; i < 6; i++) {
          const courseNum = 100 + i * 50 + Math.floor(Math.random() * 9);
          const courseId = `${prefix}${courseNum}`;
          
          // Randomize language (English default 80%, Korean 20%)
          const language = Math.random() > 0.2 ? "English" : "Korean";
          
          // Stats based on language
          const englishRatio = language === "English" ? Math.floor(80 + Math.random() * 21) : Math.floor(10 + Math.random() * 30);
          const koreanDifficulty = language === "English" ? "Easy" : (Math.random() > 0.5 ? "Moderate" : "Hard");
          const recommendRatio = Math.floor(70 + Math.random() * 29);
          const rating = parseFloat((3.8 + Math.random() * 1.1).toFixed(1));
          
          const homework = homeworkOpts[Math.floor(Math.random() * homeworkOpts.length)];
          const presentation = presentationOpts[Math.floor(Math.random() * presentationOpts.length)];
          const examType = examOpts[Math.floor(Math.random() * examOpts.length)];
          const attendance = attendanceOpts[Math.floor(Math.random() * attendanceOpts.length)];
          const type = courseTypes[i % 3]; // Rotate classification types
          
          const professor = profs[Math.floor(Math.random() * profs.length)];
          
          // Generate 1-2 random reviews
          const reviewsCount = Math.floor(1 + Math.random() * 2);
          const reviews = [];
          for (let r = 0; r < reviewsCount; r++) {
            const author = `Tiger_${Math.floor(1000 + Math.random() * 9000)}`;
            const rRating = Math.floor(rating - 1 + Math.random() * 3);
            const boundedRating = Math.max(1, Math.min(5, rRating)); // clamp between 1 and 5
            const semester = `${2024 + Math.floor(Math.random() * 2)} ${Math.random() > 0.5 ? "1st" : "2nd"} Semester`;
            const date = `2025-0${1 + Math.floor(Math.random() * 9)}-${10 + Math.floor(Math.random() * 15)}`;
            const likes = Math.floor(Math.random() * 10);
            
            reviews.push({
              id: `rev_gen_${courseId}_${r}`,
              author: author,
              rating: boundedRating,
              semester: semester,
              text: reviewTemplates[Math.floor(Math.random() * reviewTemplates.length)],
              date: date,
              likes: likes,
              likedBy: [],
              englishRatio: englishRatio,
              koreanDifficulty: koreanDifficulty,
              recommend: recommendRatio > 75,
              homework: homework,
              presentation: presentation,
              examType: examType,
              attendance: attendance
            });
          }
          
          generatedCourses.push({
            id: courseId,
            name: nameTemplates[i],
            professor: professor,
            college: college,
            department: dept,
            language: language,
            type: type,
            semesters: ["1st Semester", "2nd Semester"],
            rating: rating,
            reviewsCount: reviews.length,
            foreignStudentInfo: {
              englishRatio: englishRatio,
              koreanDifficulty: koreanDifficulty,
              recommendRatio: recommendRatio
            },
            courseFeatures: {
              homework: homework,
              presentation: presentation,
              examType: examType,
              attendance: attendance
            },
            reviews: reviews
          });
        }
      }
    });
  }
  
  return generatedCourses;
}

// Export mock database and collections to window object
window.INITIAL_COURSES = generateMockDatabase();
window.COLLEGES_AND_DEPARTMENTS = COLLEGES_AND_DEPARTMENTS;
