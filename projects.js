/* Edit this file to add projects. Keep repository URLs and metrics blank until verified. */
window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "kidsmooddetection",
      title: { en: "KidsMoodDetection", ar: "KidsMoodDetection" },
      category: { en: "Deep Learning · Computer Vision", ar: "التعلم العميق · الرؤية الحاسوبية" },
      description: {
        en: "A graduation project exploring how deep learning can classify emotional expressions in children's drawings. The final classification focused on Happy and Sad; an earlier four-class experiment is reported separately.",
        ar: "مشروع تخرج يستكشف استخدام التعلم العميق لتصنيف التعبيرات العاطفية في رسومات الأطفال. ركز التصنيف النهائي على فئتي سعيد وحزين، وتُعرض تجربة الفئات الأربع السابقة بشكل منفصل."
      },
      details: {
        en: ["Final Happy/Sad classification: approximately 90% reported accuracy.", "Earlier four-class experiment: approximately 60% reported accuracy; separate experiment, not the final result.", "Dataset: Turkish children's drawings dataset.", "Team project with 10 female students; project defense grade: A+.", "Personal contribution: model evaluation, results analysis, and reviewing/exporting experimental results."],
        ar: ["التصنيف النهائي (سعيد/حزين): دقة مُعلنة تقارب 90%.", "تجربة سابقة بأربع فئات: دقة مُعلنة تقارب 60%؛ وهي تجربة مستقلة وليست النتيجة النهائية.", "مجموعة البيانات: رسومات أطفال تركية.", "مشروع جماعي لفريق من 10 طالبات؛ تقييم مناقشة المشروع: A+.", "المساهمة الشخصية: تقييم النماذج وتحليل النتائج ومراجعة وتصدير النتائج التجريبية."]
      },
      technologies: ["Python", "Google Colab", "ResNet50", "MobileNet", "YOLOv8", "Deep Learning"],
      image: "assets/projects/kidsmooddetection.webp",
      imageAlt: { en: "Illustrative project preview for KidsMoodDetection", ar: "معاينة توضيحية لمشروع KidsMoodDetection" },
      repo: "",
      external: "",
      featured: true
    },
    {
      id: "allergen-safe-recommendation-system",
      title: { en: "Allergen-Safe Recommendation System", ar: "نظام توصية يراعي مسببات الحساسية" },
      category: { en: "Artificial Intelligence · Machine Learning", ar: "الذكاء الاصطناعي · تعلم الآلة" },
      description: {
        en: "An intelligent recommendation concept designed to explore food choices while taking allergen-related restrictions into consideration.",
        ar: "فكرة نظام توصية ذكي يستكشف خيارات الطعام مع مراعاة القيود المتعلقة بمسببات الحساسية."
      },
      details: { en: ["Explores personalized food recommendations with allergen-related restrictions in mind."], ar: ["يستكشف توصيات غذائية مخصصة مع أخذ القيود المرتبطة بمسببات الحساسية في الاعتبار."] },
      technologies: ["Python", "Artificial Neural Networks", "Machine Learning"],
      image: "assets/projects/allergen-recommendation.webp",
      imageAlt: { en: "Illustrative project preview for the allergen-safe recommendation system", ar: "معاينة توضيحية لنظام التوصية المراعي لمسببات الحساسية"},
      repo: "", external: "", featured: true
    },
    {
      id: "titanic-survival-prediction",
      title: { en: "Titanic Survival Prediction", ar: "توقع النجاة في تايتانيك" },
      category: { en: "Machine Learning · Data Analysis", ar: "تعلم الآلة · تحليل البيانات" },
      description: {
        en: "A predictive machine learning project using the Titanic dataset to explore passenger survival patterns.",
        ar: "مشروع تعلم آلة تنبؤي يستخدم مجموعة بيانات تايتانيك لاستكشاف أنماط نجاة الركاب."
      },
      details: { en: ["Explores passenger survival patterns through predictive modelling and data analysis."], ar: ["يستكشف أنماط نجاة الركاب من خلال النمذجة التنبؤية وتحليل البيانات."] },
      technologies: ["Python", "Data Analysis", "Artificial Neural Networks"],
      image: "assets/projects/titanic.webp",
      imageAlt: { en: "Illustrative project preview for Titanic Survival Prediction", ar: "معاينة توضيحية لمشروع توقع النجاة في تايتانيك"},
      repo: "", external: "", featured: true
    },
    {
      id: "python-habit-tracker",
      title: { en: "Python Habit Tracker", ar: "متتبع العادات ببايثون" },
      category: { en: "Software Development", ar: "تطوير البرمجيات" },
      description: {
        en: "A Python application designed to help organize and track daily habits.",
        ar: "تطبيق ببايثون صُمم للمساعدة في تنظيم العادات اليومية وتتبعها."
      },
      details: { en: ["A personal software project focused on daily habit organization and tracking."], ar: ["مشروع برمجي شخصي يركز على تنظيم العادات اليومية وتتبعها."] },
      technologies: ["Python"], image: "assets/projects/habit-tracker.webp",
      imageAlt: { en: "Illustrative project preview for Python Habit Tracker", ar: "معاينة توضيحية لمتتبع العادات ببايثون"},
      repo: "", external: "", featured: false
    },
    {
      id: "java-calculator",
      title: { en: "Java Calculator", ar: "آلة حاسبة بجافا" },
      category: { en: "Software Development", ar: "تطوير البرمجيات" },
      description: {
        en: "A calculator application developed to practise programming fundamentals and application logic.",
        ar: "تطبيق آلة حاسبة طُور للتدرب على أساسيات البرمجة ومنطق التطبيقات."
      },
      details: { en: ["A Java practice project for programming fundamentals and application logic."], ar: ["مشروع تدريبي بجافا للتطبيق العملي على أساسيات البرمجة ومنطق التطبيقات."] },
      technologies: ["Java"], image: "assets/projects/java-calculator.webp",
      imageAlt: { en: "Illustrative project preview for Java Calculator", ar: "معاينة توضيحية لآلة حاسبة بجافا"},
      repo: "", external: "", featured: false
    },
    {
      id: "fitness-chatbot",
      title: { en: "Fitness Chatbot", ar: "مساعد لياقة محادثي" },
      category: { en: "AI · Chatbot Development", ar: "الذكاء الاصطناعي · تطوير روبوت محادثة" },
      description: {
        en: "A chatbot project focused on fitness-related interactions and conversational experiences.",
        ar: "مشروع روبوت محادثة يركز على التفاعلات والحوارات المتعلقة باللياقة البدنية."
      },
      details: { en: ["Project focus: fitness-related chatbot interactions. Technologies were not specified in the provided profile."], ar: ["محور المشروع: تفاعلات روبوت محادثة مرتبطة باللياقة. لم تُحدد التقنيات في الملف المرفق."] },
      technologies: [], image: "assets/projects/fitness-chatbot.webp",
      imageAlt: { en: "Illustrative project preview for Fitness Chatbot", ar: "معاينة توضيحية لمساعد اللياقة المحادثي"},
      repo: "", external: "", featured: false
    }
  ],
  certificates: [
    { group: { en: "IBM", ar: "IBM" }, items: [
      { en: "IBM Granite Professional Certifications", ar: "شهادات IBM Granite الاحترافية" },
      { en: "Granite Code Generation and Optimization", ar: "توليد الشيفرة وتحسينها باستخدام Granite" },
      { en: "Data Classification and Summarization", ar: "تصنيف البيانات وتلخيصها" },
      { en: "Granite Models", ar: "نماذج Granite" },
      { en: "Generative AI for Software Development", ar: "الذكاء الاصطناعي التوليدي لتطوير البرمجيات" },
      { en: "IBM AI Fundamentals Guided Learning", ar: "التعلم الموجّه لأساسيات الذكاء الاصطناعي من IBM" },
      { en: "AI Fundamentals Capstone", ar: "مشروع ختامي لأساسيات الذكاء الاصطناعي" },
      { en: "AI Concepts and Advanced Applications", ar: "مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدمة" }
    ]},
    { group: { en: "Additional learning", ar: "دورات وتعلم إضافي" }, items: [
      { en: "Python Language Fundamentals", ar: "أساسيات لغة Python" },
      { en: "Fundamentals of Artificial Intelligence", ar: "أساسيات الذكاء الاصطناعي" },
      { en: "Big Data", ar: "البيانات الضخمة" },
      { en: "Job Search Skills for Remote Work", ar: "مهارات البحث عن عمل عن بُعد" },
      { en: "Digital Video Production", ar: "إنتاج الفيديو الرقمي" },
      { en: "Microsoft Outlook", ar: "Microsoft Outlook" },
      { en: "Microsoft Office courses", ar: "دورات Microsoft Office" }
    ]}
  ]
};
