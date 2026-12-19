/* =========================================================
   افهمها صح مع كيمو — ملف المحتوى الوحيد
   عايز تضيف صف/مادة/درس؟ عدّل هنا بس. الخطوات في README.md

   أيقونة الصف/المادة: اسم من دول (cap, flask, book, atom, pen, globe)
   أو أي إيموجي زي "🎓". لو الاسم مش معروف، بيتعرض زي ما هو.
   ========================================================= */

const CONTENT = {
  app: {
    name: "افهمها صح مع كيمو",
    short: "افهمها صح",
    tagline: "مراجعات وشرح مبسّط، درس ورا درس",
    version: "1.0.0",
    about:
      "تطبيق مراجعات وشرح للطلبة: كل صف فيه مواده، وكل مادة فيها دروسها، وكل درس فيه فيديو الشرح وملف تقدر تحمّله وصور من الدرس. بيتحدّث كل فترة بملفات وفيديوهات جديدة.",
    libraryUrl: "https://zomorod-eg.github.io/ifhamha-sah/"
  },

  grades: [
    {
      id: "p6",
      stage: "ابتدائي",
      title: "ستة ابتدائي",
      subtitle: "الصف السادس الابتدائي",
      icon: "cap",
      subjects: [
        {
          id: "math",
          title: "رياضيات",
          subtitle: "الرياضيات — الترم الأول",
          icon: "➗",
          lessons: [
            {
              id: "math-p6-term1-revision",
              title: "المراجعة النهائية والامتحان الشامل",
              meta: "مذاكرة وامتحان — 13 صفحة",
              description: "مراجعة نهائية على الوحدات ١–٧ + امتحان شامل بنموذج إجابة.",
              video: "",
              poster: "assets/posters/math-p6-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v67/math-p6-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit7",
              title: "الوحدة السابعة: مقاييس النزعة المركزية والانتشار",
              meta: "مذاكرة وامتحان — 13 صفحة",
              description: "مقاييس النزعة المركزية والانتشار — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit7.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v62/math-p6-term1-unit7.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit6",
              title: "الوحدة السادسة: توزيع البيانات",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "توزيع البيانات — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit6.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v61/math-p6-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit5",
              title: "الوحدة الخامسة: المتغيرات التابعة والمستقلة",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "المتغيرات التابعة والمستقلة — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit5.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v66/math-p6-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit4",
              title: "الوحدة الرابعة: المعادلات والمتباينات",
              meta: "مذاكرة وامتحان — 12 صفحات",
              description: "المعادلات والمتباينات — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v64/math-p6-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit3",
              title: "الوحدة الثالثة: المقادير الجبرية",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "المقادير الجبرية — مذاكرة كاملة وامتحان على الوحدة بالإجابات، مع تصحيح المثال المطبوع بغلط في ص٥٢ من كتاب الوزارة.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v60/math-p6-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit1",
              title: "الوحدة ١: قابلية القسمة والعوامل والمضاعفات",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "قابلية القسمة والعوامل والمضاعفات — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v63/math-p6-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "math-p6-term1-unit2",
              title: "الوحدة الثانية: الأعداد النسبية",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "الأعداد النسبية — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-p6-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v65/math-p6-term1-unit2.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "science",
          title: "علوم",
          subtitle: "العلوم — الترم الأول",
          icon: "flask",
          lessons: [
            {
              id: "science-p6-term1-revision",
              title: "مراجعة شاملة",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "مراجعة شاملة على الفصول العشرة + امتحان شامل بنموذج إجابة.",
              video: "",
              poster: "assets/posters/science-p6-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit10",
              title: "الفصل ١٠: المحاليل المائية والفلزات",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "المحاليل المائية والفلزات — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit10.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit10.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit9",
              title: "الفصل ٩: خصائص المحاليل",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "خصائص المحاليل — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit9.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit9.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit8",
              title: "الفصل ٨: السلاسل الغذائية في مصر",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "السلاسل الغذائية في مصر — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit8.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit8.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit7",
              title: "الفصل ٧: السلسلة الغذائية",
              meta: "مذاكرة وامتحان — 10 صفحات",
              description: "السلسلة الغذائية — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit7.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit7.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit6",
              title: "الفصل ٦: انتقال الماء في النبات",
              meta: "مذاكرة وامتحان — 10 صفحات",
              description: "انتقال الماء في النبات — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit6.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit5",
              title: "الفصل ٥: البناء الضوئي",
              meta: "مذاكرة وامتحان — 9 صفحات",
              description: "البناء الضوئي — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit5.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit4",
              title: "الفصل ٤: الدورة الدموية والإخراج",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "الدورة الدموية والإخراج — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit4.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit3",
              title: "الفصل ٣: الهضم",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "الهضم — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit3.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit1",
              title: "الفصل ١: الهواء واحتراق الأشياء",
              meta: "مذاكرة وامتحان — 8 صفحات",
              description: "الهواء واحتراق الأشياء — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit1.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "science-p6-term1-unit2",
              title: "الفصل ٢: التنفس",
              meta: "مذاكرة وامتحان — 8 صفحات",
              description: "التنفس — مذاكرة كاملة وامتحان على الفصل بالإجابات.",
              video: "",
              poster: "assets/posters/science-p6-term1-unit2.jpg",
              pdf: {
                title: "ملف الفصل",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/science-p6-term1-unit2.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "social",
          title: "دراسات",
          subtitle: "الدراسات الاجتماعية — الترم الأول",
          icon: "🌍",
          lessons: [
            {
              id: "social-p6-term1-revision",
              title: "المراجعة النهائية والامتحان الشامل",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "مراجعة نهائية شاملة على الترم الأول — امتحان ٧٨ سؤال منقول من المراجعة العامة في آخر كتاب الوزارة، بالإجابات.",
              video: "",
              poster: "assets/posters/social-p6-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/social-p6-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "social-p6-term1-unit3",
              title: "الوحدة الثالثة: وطننا العربي والتنمية الاقتصادية",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "وطننا العربي والتنمية الاقتصادية — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-p6-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/social-p6-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "social-p6-term1-unit2",
              title: "الوحدة الثانية: الدولة الإسلامية من النشأة إلى العالمية",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "الدولة الإسلامية من النشأة إلى العالمية — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-p6-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/social-p6-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "social-p6-term1-unit1",
              title: "الوحدة الأولى: وطننا العربي (خصائص وتحديات)",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "وطننا العربي — خصائص وتحديات: مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-p6-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/social-p6-term1-unit1.pdf"
              },
              images: []
            }
          ]
        }
,
        {
          id: "english",
          title: "إنجليزي",
          subtitle: "إنجليزي — الترم الأول",
          icon: "book",
          lessons: [
            {
              id: "english-p6-term1-revision",
              title: "المراجعة النهائية والامتحان الشامل",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "مراجعة نهائية على الوحدات ١–٦ + امتحان شامل بنموذج إجابة.",
              video: "",
              poster: "assets/posters/english-p6-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit6",
              title: "الوحدة ٦: موفّرو المياه (The Water Savers)",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "موفّرو المياه — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit6.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit5",
              title: "الوحدة ٥: مصنوع في مصر (Made in Egypt)",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "مصنوع في مصر — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit5.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit4",
              title: "الوحدة ٤: الموارد اللي حوالينا (Resources Around Us)",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "الموارد اللي حوالينا — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit3",
              title: "الوحدة ٣: بُناة المجتمع (Community Builders)",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "بُناة المجتمع — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit2",
              title: "الوحدة ٢: طبيعتنا (Our Nature)",
              meta: "مذاكرة وامتحان — 10 صفحات",
              description: "طبيعتنا — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "english-p6-term1-unit1",
              title: "الوحدة ١: أماكن مذهلة في مصر (Amazing places in Egypt)",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "أماكن مذهلة في مصر — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/english-p6-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/english-p6-term1-unit1.pdf"
              },
              images: []
            }
          ]
        }
,
        {
          id: "arabic",
          title: "عربي",
          subtitle: "عربي — الترم الأول",
          icon: "pen",
          lessons: [
            {
              id: "arabic-p6-term1-revision",
              title: "مراجعة نهائية",
              meta: "مذاكرة وامتحان — 9 صفحة",
              description: "ملخصات ٩ نصوص و٣ قصائد والقصة والمسرحية والقواعد المجمّعة + امتحان شامل ٣٥ سؤال بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-p6-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/arabic-p6-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "arabic-p6-term1-unit3",
              title: "الوحدة الثالثة: العلم والخيال والمستقبل",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "العلم والخيال والمستقبل — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-p6-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/arabic-p6-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "arabic-p6-term1-unit2",
              title: "الوحدة الثانية: أنا مسؤول",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "أنا مسؤول — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-p6-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/arabic-p6-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "arabic-p6-term1-unit1",
              title: "الوحدة الأولى: أطور ذاتي",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "أطور ذاتي — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-p6-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v39/arabic-p6-term1-unit1.pdf"
              },
              images: []
            }
          ]
        }
      ,
        {
          id: "din",
          title: "تربية دينية",
          subtitle: "التربية الدينية الإسلامية — الترم الأول",
          icon: "🕌",
          lessons: [
            {
              id: "din-p6-term1-models",
              title: "نماذج استرشادية — تربية دينية إسلامية",
              meta: "١٠ نماذج — 23 صفحة",
              description: "عشرة نماذج استرشادية للصف السادس الابتدائي — الترم الأول، الأسئلة في الأول والإجابات النموذجية في الآخر بنفس الترقيم.",
              video: "",
              embed: "https://youtu.be/J7im5IDMc0U",
              poster: "assets/posters/din-p6-term1-models.jpg",
              pdf: {
                title: "ملف النماذج",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v75/namazeg-tarbiya-diniya-p6-term1.pdf"
              },
              images: []
            }
          ]
        }]
    },
    {
      id: "p5",
      stage: "ابتدائي",
      title: "خمسة ابتدائي",
      subtitle: "الصف الخامس الابتدائي",
      icon: "cap",
      subjects: [
        {
          id: "din",
          title: "تربية دينية",
          subtitle: "التربية الدينية الإسلامية — الترم الأول",
          icon: "🕌",
          lessons: [
            {
              id: "din-p5-term1-models",
              title: "نماذج استرشادية — تربية دينية إسلامية",
              meta: "١٠ نماذج — 23 صفحة",
              description: "عشرة نماذج استرشادية للصف الخامس الابتدائي — الترم الأول، الأسئلة في الأول والإجابات النموذجية في الآخر بنفس الترقيم.",
              video: "",
              embed: "https://youtu.be/G8jGUeKjhws",
              poster: "assets/posters/din-p5-term1-models.jpg",
              pdf: {
                title: "ملف النماذج",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v76/namazeg-tarbiya-diniya-p5-term1.pdf"
              },
              images: []
            }
          ]
        }
      ]
    },
    {
      id: "p4",
      stage: "ابتدائي",
      title: "رابعة ابتدائي",
      subtitle: "الصف الرابع الابتدائي",
      icon: "cap",
      subjects: [
        {
          id: "math",
          title: "رياضيات",
          subtitle: "الرياضيات — الترم الأول",
          icon: "➗",
          lessons: [
            {
              id: "math-g4-term1-dec-revision",
              title: "مراجعة ديسمبر والمراجعة النهائية",
              meta: "مراجعة وامتحانات — 58 صفحة",
              description: "مراجعة رياضيات رابعة ابتدائي — الترم الأول: المراجعة العامة، التقييمات الأسبوعية لشهر ديسمبر، الامتحانات العامة، والإجابات النموذجية.",
              video: "",
              poster: "",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v71/math-g4-term1-dec-revision.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "arabic",
          title: "عربي",
          subtitle: "اللغة العربية — الترم الأول",
          icon: "pen",
          lessons: [
            {
              id: "arabic-g4-term1-models",
              title: "النماذج الاسترشادية",
              meta: "10 نماذج + الإجابة — 38 صفحة",
              description: "عربي رابعة ابتدائي — الترم الأول: عشرة نماذج امتحانات، ملحق نصوص الاستماع، ونموذج الإجابة.",
              video: "",
              poster: "",
              pdf: {
                title: "ملف النماذج",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v72/arabic-g4-term1-models.pdf"
              },
              images: []
            }
          ]
        }
      ]
    },
    {
      id: "g7",
      stage: "إعدادي",
      title: "أولى إعدادي",
      subtitle: "الصف الأول الإعدادي",
      icon: "cap",
      subjects: [
        {
          id: "science",
          title: "علوم",
          subtitle: "العلوم — الترم الأول",
          icon: "flask",
          lessons: [
            {
              id: "science-g7-lang-term1-practical",
              title: "العملي — Science Practical (لغات)",
              meta: "العملي — 5 صفحات",
              description: "التجارب العملية علوم لأولى إعدادي — قسم اللغات (Languages Section): هوفمان، القضيب الإبونيت، الإلكتروسكوب، كائنات وحيدة الخلية، وتمرين توصيل. الصفحات زي ما هي من المدرسة.",
              video: "",
              poster: "",
              pdf: {
                title: "ملف العملي (لغات)",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v73/science-g7-lang-term1-practical.pdf"
              },
              images: []
            },
            {
              id: "science-g7-ar-term1-practical",
              title: "العملي — العلوم (عام/دمج)",
              meta: "العملي — 3 صفحات",
              description: "التجارب العملية علوم لأولى إعدادي — نسخة عام/دمج: هوفمان، القضيب الإبونيت، الإلكتروسكوب، الكائنات وحيدة الخلية، وتمرين توصيل بالأسماء. الصفحات زي ما هي من المدرسة.",
              video: "",
              poster: "",
              pdf: {
                title: "ملف العملي (عام/دمج)",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v74/science-g7-ar-term1-practical.pdf"
              },
              images: []
            },
            {
              id: "science-g7-term1-unit1",
              title: "الوحدة ١: تركيب الذرة",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "تركيب الذرة، الجدول الدوري، المادة وخواصها، والروابط الكيميائية — مذاكرة مركزة وامتحان شامل.",
              video: "",
              poster: "assets/posters/science-g7-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v18/science-g7-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "science-g7-term1-unit2",
              title: "الوحدة ٢: مجالات القوى",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "القوى الكهربية والمغناطيسية والجاذبية — مذاكرة مركزة وامتحان شامل.",
              video: "",
              poster: "assets/posters/science-g7-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v18/science-g7-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "science-g7-term1-unit3",
              title: "الوحدة ٣: الخلايا والحياة",
              meta: "مذاكرة وامتحان — 18 صفحة",
              description: "الخلايا والحياة وعمليات الكائنات الحية — مذاكرة مركزة وامتحان شامل.",
              video: "",
              poster: "assets/posters/science-g7-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v18/science-g7-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "science-g7-term1-unit4",
              title: "الوحدة ٤: الأرض والنظام الشمسي",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "الأرض والنظام الشمسي والقمر والمد والجزر — مذاكرة مركزة وامتحان شامل.",
              video: "",
              poster: "assets/posters/science-g7-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v18/science-g7-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "paper-v1",
              title: "أصعب سؤال في المنهج",
              meta: "شرح بالفيديو + ملف مراجعة + صور من الشرح",
              description:
                "شرح مبسّط لأصعب سؤال في منهج العلوم أولى إعدادي، خطوة بخطوة. مع الفيديو فيه ملف فيه 100 سؤال للمراجعة، وصور من الشرح تقدر ترجع لها في أي وقت.",
              video: "https://zomorod-eg.github.io/ifhamha-sah/video/paper-v1.mp4",
              embed: "https://youtu.be/fSUpckkPXIs",
              poster: "https://zomorod-eg.github.io/ifhamha-sah/video/paper-v1-poster.jpg",
              pdf: {
                title: "ملف الـ100 سؤال",
                label: "تحميل ملف الـ100 سؤال (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v1/science-100-questions-g7-term1.pdf"
              },
              images: [
                { src: "assets/lesson/frame-3.jpg", alt: "السؤال كامل زي ما جاي في الامتحان" },
                { src: "assets/lesson/frame-25.jpg", alt: "أول خطوة في الحل" },
                { src: "assets/lesson/frame-50.jpg", alt: "تكملة خطوات الحل" },
                { src: "assets/lesson/frame-65.jpg", alt: "الحل النهائي" }
              ]
            },
            {
              id: "science-g7-term1-revision",
              title: "مراجعة نهائية",
              meta: "مراجعة — 8 صفحات",
              description: "مراجعة نهائية على الترم الأول — خلاصة الوحدات وجداول الفروق والمقارنات.",
              video: "",
              poster: "assets/posters/science-g7-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/science-g7-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "science-g7-term1-exams",
              title: "امتحانات شاملة",
              meta: "امتحانات — 17 صفحة",
              description: "3 امتحانات شاملة على منهج الترم كله — 60 درجة لكل امتحان بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/science-g7-term1-exams.jpg",
              pdf: {
                title: "ملف الامتحانات",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/science-g7-term1-exams.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "math",
          title: "رياضيات",
          subtitle: "الرياضيات — الترم الأول",
          icon: "➗",
          lessons: [
            {
              id: "math-g7-term1-unit1",
              title: "الوحدة ١: الأعداد والعمليات عليها",
              meta: "مذاكرة وامتحان — 24 صفحة",
              description:
                "الأعداد والعمليات عليها والتناسب — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g7-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v42/math-g7-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-unit2",
              title: "الوحدة ٢: الجبر",
              meta: "مذاكرة وامتحان — 19 صفحة",
              description:
                "التعبيرات والحدود الجبرية والعمليات عليها — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g7-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v42/math-g7-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-unit3",
              title: "الوحدة ٣: الهندسة",
              meta: "مذاكرة وامتحان — 35 صفحة",
              description: "الهندسة — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g7-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/math-g7-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-unit4",
              title: "الوحدة ٤: الإحصاء",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "الإحصاء — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g7-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v69/math-g7-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-revision",
              title: "مراجعة نهائية",
              meta: "مراجعة وامتحانات — 13 صفحة",
              description: "مراجعة نهائية على الترم الأول: جداول القوانين والفروق وامتحانين شاملين بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/math-g7-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v70/math-g7-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-exams",
              title: "امتحانات شاملة",
              meta: "امتحانات — 21 صفحة",
              description: "3 امتحانات شاملة على الوحدات الأربعة — 60 درجة لكل امتحان ونموذج الإجابة في صفحة جديدة.",
              video: "",
              poster: "assets/posters/math-g7-term1-exams.jpg",
              pdf: {
                title: "ملف الامتحانات",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/math-g7-term1-exams.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-daqahlia-with-answers",
              title: "نماذج الدقهلية الاسترشادية — بالإجابات",
              meta: "نماذج استرشادية — 45 صفحة",
              description: "نماذج رياضيات أولى إعدادي الاسترشادية (الدقهلية) — الترم الأول، مع الإجابات كاملة، ومنسّقة للطباعة.",
              video: "",
              poster: "assets/posters/daqahlia-math-g7-term1-with-answers.jpg",
              pdf: {
                title: "ملف النماذج",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v40/daqahlia-math-g7-term1-with-answers.pdf"
              },
              images: []
            },
            {
              id: "math-g7-term1-daqahlia-without-answers",
              title: "نماذج الدقهلية الاسترشادية — بدون إجابات",
              meta: "نماذج استرشادية — 38 صفحة",
              description: "نفس النماذج الاسترشادية (الدقهلية) لرياضيات أولى إعدادي — الترم الأول، من غير إجابات، عشان تحل وتصحّح بعدها.",
              video: "",
              poster: "assets/posters/daqahlia-math-g7-term1-without-answers.jpg",
              pdf: {
                title: "ملف النماذج",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v40/daqahlia-math-g7-term1-without-answers.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "social",
          title: "دراسات اجتماعية",
          subtitle: "الدراسات الاجتماعية — الترم الأول",
          icon: "🌍",
          lessons: [
            {
              id: "social-g7-term1-unit1",
              title: "الوحدة ١: الملامح الطبيعية وحضاراتها القديمة لإفريقيا",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description:
                "الملامح الطبيعية وحضاراتها القديمة لإفريقيا — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g7-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v27/social-g7-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "social-g7-term1-unit2",
              title: "الوحدة ٢: الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا — ٣ دروس وامتحان ٥٠ درجة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g7-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/social-g7-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "social-g7-term1-unit3",
              title: "الوحدة ٣: النظم البيئية في قارة إفريقيا",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "النظم البيئية في قارة إفريقيا — مذاكرة مركزة وامتحان ٥٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g7-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/social-g7-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "social-g7-term1-unit4",
              title: "الوحدة ٤: علاقة مصر بإفريقيا خلال العصور الوسطى",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "علاقة مصر بإفريقيا خلال العصور الوسطى — مذاكرة مركزة وامتحان ٥٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g7-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/social-g7-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "social-g7-term1-revision",
              title: "مراجعة نهائية + امتحان شامل",
              meta: "مراجعة وامتحان — 11 صفحة",
              description: "مراجعة الترم الأول كله في الدراسات: أهم التعريفات وتواريخ لازم تحفظها وجداول الوحدات الأربع، وبعدها امتحان شامل ٦٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g7-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v30/social-g7-term1-revision.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "arabic",
          title: "عربي",
          subtitle: "اللغة العربية — الترم الأول",
          icon: "pen",
          lessons: [
            {
              id: "arabic-g7-term1-unit1",
              title: "الوحدة ١: أنا مصري",
              meta: "مذاكرة وامتحان — 13 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g7-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v36/arabic-g7-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "arabic-g7-term1-unit2",
              title: "الوحدة ٢: أصنع مستقبلي",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g7-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v36/arabic-g7-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "arabic-g7-term1-unit3",
              title: "الوحدة ٣: مواقف إنسانية",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g7-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v36/arabic-g7-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "arabic-g7-term1-revision",
              title: "مراجعة الترم الأول",
              meta: "مذاكرة وامتحان — 10 صفحات",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g7-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v36/arabic-g7-term1-revision.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "english",
          title: "إنجليزي",
          subtitle: "اللغة الإنجليزية — الترم الأول",
          icon: "book",
          lessons: [
            {
              id: "english-g7-term1-unit1",
              title: "الوحدة ١: Life in a Digital World",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "عالم رقمي: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-unit2",
              title: "الوحدة ٢: Learning to Learn",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "اتعلم إزاي تتعلم: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-unit3",
              title: "الوحدة ٣: Role Models",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "قدوة حسنة: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-unit4",
              title: "الوحدة ٤: Smart Choices",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "اختيارات ذكية: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-unit5",
              title: "الوحدة ٥: Future Dreams",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "أحلام المستقبل: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit5.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-unit6",
              title: "الوحدة ٦: Global Citizens",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "مواطنون عالميون: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g7-term1-unit6.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "english-g7-term1-revision",
              title: "المراجعة النهائية على الوحدات ١–٦",
              meta: "مذاكرة كاملة — 14 صفحات",
              description: "الوحدات الستة في مراجعة واحدة: القواعد، بنك كلمات، وامتحان كامل بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/english-g7-term1-revision.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v38/english-g7-term1-revision.pdf"
              },
              images: []
            }
          ]
        }
      ]
    },
    {
      id: "g8",
      stage: "إعدادي",
      title: "تانية إعدادي",
      subtitle: "الصف الثاني الإعدادي",
      icon: "cap",
      subjects: [
        {
          id: "english",
          title: "إنجليزي",
          subtitle: "اللغة الإنجليزية — الترم الأول",
          icon: "book",
          lessons: [
            {
              id: "english-g8-term1-unit1",
              title: "الوحدة ١: Gen Alpha",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "مذاكرة كاملة من كتاب الوزارة: قراءة وكتابة وقواعد ومفردات الوحدة، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-unit2",
              title: "الوحدة ٢: My Digital Footprint",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "البصمة الرقمية: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-unit3",
              title: "الوحدة ٣: Facing Challenges",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "مواجهة التحديات: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-unit4",
              title: "الوحدة ٤: Art and Expression",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "الفن والتعبير: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-unit5",
              title: "الوحدة ٥: Around the World",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "حول العالم: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit5.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-unit6",
              title: "الوحدة ٦: Young Innovators",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "المبتكرون الصغار: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g8-term1-unit6.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "english-g8-term1-revision",
              title: "المراجعة النهائية على الوحدات ١–٦",
              meta: "مذاكرة كاملة — 14 صفحات",
              description: "الوحدات الستة في مراجعة واحدة: القواعد، بنك كلمات، وامتحان كامل بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/english-g8-term1-revision.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v37/english-g8-term1-revision.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "science",
          title: "علوم",
          subtitle: "العلوم — الترم الأول",
          icon: "flask",
          lessons: [
            {
              id: "science-g8-term1-unit1",
              title: "الوحدة ١: المادة والطاقة",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description:
                "حالات المادة والطاقة وتحولاتها — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g8-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v13/science-g8-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "science-g8-term1-unit2",
              title: "الوحدة ٢: المادة والتفاعلات الكيميائية",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description:
                "التفاعلات الكيميائية وأنواعها — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g8-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v14/science-g8-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "science-g8-term1-unit3",
              title: "الوحدة ٣: تدفق الطاقة في البناء الضوئي والتنفس الخلوي",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description:
                "البناء الضوئي والتنفس الخلوي وتدفق الطاقة — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g8-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v13/science-g8-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "science-g8-term1-unit4",
              title: "الوحدة ٤: العمليات الجيولوجية",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description:
                "تغير سطح الأرض والعمليات الجيولوجية — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g8-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v13/science-g8-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "science-g8-term1-revision",
              title: "مراجعة نهائية",
              meta: "مراجعة — 10 صفحات",
              description: "خلاصة وحدات الترم الأربع في العلوم مع جداول الفروق — مراجعة نهائية على الترم الأول.",
              video: "",
              poster: "assets/posters/science-g8-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v22/science-g8-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "science-g8-term1-exams",
              title: "امتحانات شاملة",
              meta: "امتحانات — 16 صفحة",
              description: "3 امتحانات شاملة على منهج الترم كله بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/science-g8-term1-exams.jpg",
              pdf: {
                title: "ملف الامتحانات",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v22/science-g8-term1-exams.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "math",
          title: "رياضيات",
          subtitle: "الرياضيات — الترم الأول",
          icon: "➗",
          lessons: [
            {
              id: "math-g8-term1-unit1",
              title: "الوحدة ١: الأعداد والعمليات عليها",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description:
                "الأعداد والعمليات عليها — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g8-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v54/math-g8-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "math-g8-term1-unit2",
              title: "الوحدة ٢: الجبر والتحليل",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description:
                "الجبر والتحليل — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g8-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v55/math-g8-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "math-g8-term1-unit3",
              title: "الوحدة ٣: الهندسة",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description:
                "الهندسة — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g8-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v56/math-g8-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "math-g8-term1-unit4",
              title: "الوحدة ٤: الإحصاء",
              meta: "مذاكرة وامتحان — 18 صفحة",
              description: "الإحصاء — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g8-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v57/math-g8-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "math-g8-term1-revision",
              title: "مراجعة نهائية",
              meta: "مراجعة — 8 صفحات",
              description: "مراجعة نهائية على الترم الأول — كل وحدة في صفحتين مع أمثلة محلولة سريعة.",
              video: "",
              poster: "assets/posters/math-g8-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v58/math-g8-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "math-g8-term1-exams",
              title: "امتحانات شاملة",
              meta: "امتحانات — 12 صفحة",
              description: "3 امتحانات شاملة على منهج الترم كله — 60 درجة لكل امتحان ونموذج الإجابة في صفحة لوحده.",
              video: "",
              poster: "assets/posters/math-g8-term1-exams.jpg",
              pdf: {
                title: "ملف الامتحانات",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v59/math-g8-term1-exams.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "social",
          title: "دراسات اجتماعية",
          subtitle: "الدراسات الاجتماعية — الترم الأول",
          icon: "🌍",
          lessons: [
            {
              id: "social-g8-term1-unit1",
              title: "الوحدة ١: الملاحم الطبيعية لقارتي آسيا وأوروبا",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "الملاحم الطبيعية لقارتي آسيا وأوروبا — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g8-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v28/social-g8-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-unit2",
              title: "الوحدة ٢: الحضارات القديمة في قارة آسيا وعلاقتها بمصر",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "الحضارات القديمة في قارة آسيا وعلاقتها بمصر — مذاكرة مركزة وامتحان ٣٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/social-g8-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-unit3",
              title: "الوحدة ٣: النُّظُم البيئية في قارتي آسيا وأوروبا",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "النُّظُم البيئية في قارتي آسيا وأوروبا — مذاكرة مركزة وامتحان ٣٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/social-g8-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-unit4",
              title: "الوحدة ٤: الحضارات القديمة في قارة أوروبا — اليونان وروما",
              meta: "مذاكرة وامتحان — 21 صفحة",
              description: "الحضارات القديمة في قارة أوروبا (اليونان وروما) — مذاكرة مركزة وامتحان ٥٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/social-g8-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-revision",
              title: "مراجعة شاملة على الترم الأول",
              meta: "مراجعة وامتحان — 13 صفحة",
              description: "ملخص سريع للوحدات الأربع: أهم التعريفات والتواريخ والأرقام وجدول فروق وأخطاء بتتكرر، وبعدها امتحان شامل ٦٠ درجة على نمط الوزارة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v30/social-g8-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-exams-1",
              title: "امتحان شامل ١",
              meta: "امتحان شامل — 3 صفحات",
              description: "امتحان شامل على الوحدات الأربع — 60 درجة وساعة ونصف، بنموذج الإجابة في صفحة جديدة.",
              video: "",
              poster: "assets/posters/social-g8-term1-exams-1.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g8-term1-exams-1.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-exams-2",
              title: "امتحان شامل ٢",
              meta: "امتحان شامل — 3 صفحات",
              description: "الامتحان الشامل الثاني على الوحدات الأربع — 60 درجة وساعة ونصف، بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-exams-2.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g8-term1-exams-2.pdf"
              },
              images: []
            },
            {
              id: "social-g8-term1-exams-3",
              title: "امتحان شامل ٣",
              meta: "امتحان شامل — 3 صفحات",
              description: "الامتحان الشامل الثالث على الوحدات الأربع — 60 درجة وساعة ونصف، بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g8-term1-exams-3.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g8-term1-exams-3.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "arabic",
          title: "عربي",
          subtitle: "اللغة العربية — الترم الأول",
          icon: "pen",
          lessons: [
            {
              id: "arabic-g8-term1-unit1",
              title: "الوحدة ١: انتمائي قوّتي",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g8-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v35/arabic-g8-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "arabic-g8-term1-unit2",
              title: "الوحدة ٢: بيئتي مسؤوليتي",
              meta: "مذاكرة وامتحان — 12 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g8-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v35/arabic-g8-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "arabic-g8-term1-unit3",
              title: "الوحدة ٣: علم وقيم",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g8-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v35/arabic-g8-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "arabic-g8-term1-revision",
              title: "مراجعة الترم الأول",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g8-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v35/arabic-g8-term1-revision.pdf"
              },
              images: []
            }
          ]
        }
      ]
    },
    {
      id: "g9",
      stage: "إعدادي",
      title: "ثالثة إعدادي",
      subtitle: "الصف الثالث الإعدادي",
      icon: "cap",
      subjects: [
        {
          id: "science",
          title: "علوم",
          subtitle: "العلوم — الترم الأول",
          icon: "flask",
          lessons: [
            {
              id: "science-100-mcq-g9-term1",
              title: "١٠٠ سؤال — الترم الأول",
              meta: "100 سؤال اختيار من متعدد + مفتاح الإجابات",
              description:
                "100 سؤال اختيار من متعدد على منهج العلوم لتالتة إعدادي، الترم الأول، وكل سؤال له أربع اختيارات وإجابة واحدة صح. مفتاح الإجابات في آخر الملف.",
              video: "",
              poster: "assets/posters/science-100-mcq-g9-term1.jpg",
              pdf: {
                title: "ملف الـ100 سؤال",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v12/science-100-mcq-g9-term1.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-unit1",
              title: "الوحدة ١: التفاعلات الكيميائية وآثارها البيئية",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description:
                "أنواع التفاعلات الكيميائية وآثارها البيئية — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g9-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v19/science-g9-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-unit2",
              title: "الوحدة ٢: الكهربية والمغناطيسية",
              meta: "مذاكرة وامتحان — 14 صفحة",
              description:
                "التيار الكهربي والمغناطيسية وتطبيقاتها — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g9-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v17/science-g9-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-unit3",
              title: "الوحدة ٣: تنوع الصفات في الكائنات الحية",
              meta: "مذاكرة وامتحان — 13 صفحة",
              description:
                "الوراثة وتنوع الصفات في الكائنات — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g9-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v17/science-g9-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-unit4",
              title: "الوحدة ٤: تاريخ كوكب الأرض",
              meta: "مذاكرة وامتحان — 11 صفحة",
              description:
                "السجل الحفري وتاريخ كوكب الأرض — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/science-g9-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v17/science-g9-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-revision",
              title: "مراجعة نهائية وامتحانات شاملة",
              meta: "مراجعة وامتحانات — 13 صفحة",
              description: "خلاصة الوحدات الأربع وجداول الفروق وامتحانين شاملين (60 درجة) بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/science-g9-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v19/science-g9-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "science-g9-term1-exams",
              title: "امتحانات شاملة على نمط الوزارة",
              meta: "امتحانات — 18 صفحة",
              description: "امتحانات شاملة على نمط الوزارة على منهج الترم كله بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/science-g9-term1-exams.jpg",
              pdf: {
                title: "ملف الامتحانات",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v21/science-g9-term1-exams.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "math",
          title: "رياضيات",
          subtitle: "الرياضيات — الترم الأول",
          icon: "➗",
          lessons: [
            {
              id: "math-g9-term1-unit1",
              title: "الوحدة ١: القوى والمعادلات الأسية",
              meta: "مذاكرة وامتحان — 11 صفحات",
              description:
                "القوى والأسس وقوة القوة والأس السالب والمعادلات الأسية — مذاكرة مركزة وامتحان الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g9-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v51/math-g9-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-unit2",
              title: "الوحدة ٢: الدالة التربيعية والكسور الجبرية",
              meta: "مذاكرة وامتحان — 23 صفحة",
              description:
                "الدالة التربيعية ورأس المنحنى والكسور الجبرية — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g9-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v44/math-g9-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-unit3",
              title: "الوحدة ٣: الهندسة",
              meta: "مذاكرة وامتحان — 19 صفحة",
              description: "الهندسة — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g9-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v51/math-g9-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-unit4",
              title: "الوحدة ٤: الإحصاء",
              meta: "مذاكرة وامتحان — 10 صفحات",
              description: "الإحصاء — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/math-g9-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v51/math-g9-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-revision",
              title: "مراجعة نهائية وامتحانات شاملة",
              meta: "مراجعة وامتحانات — 15 صفحة",
              description: "خلاصة وحدات الترم الأربع في الرياضيات مع امتحانات شاملة بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/math-g9-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v51/math-g9-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-exams-1",
              title: "امتحان شامل ١",
              meta: "امتحان شامل — 5 صفحات",
              description: "امتحان شامل على منهج الترم كله — 60 درجة وساعة ونصف، 5 أسئلة ونموذج الإجابة في صفحة جديدة.",
              video: "",
              poster: "assets/posters/math-g9-term1-exams-1.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v53/math-g9-term1-exams-1.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-exams-2",
              title: "امتحان شامل ٢",
              meta: "امتحان شامل — 5 صفحات",
              description: "الامتحان الشامل الثاني — 60 درجة وساعة ونصف على منهج الترم كله، بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/math-g9-term1-exams-2.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v53/math-g9-term1-exams-2.pdf"
              },
              images: []
            },
            {
              id: "math-g9-term1-exams-3",
              title: "امتحان شامل ٣",
              meta: "امتحان شامل — 5 صفحات",
              description: "الامتحان الشامل الثالث — 60 درجة وساعة ونصف على منهج الترم كله، بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/math-g9-term1-exams-3.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v53/math-g9-term1-exams-3.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "social",
          title: "دراسات اجتماعية",
          subtitle: "الدراسات الاجتماعية — الترم الأول",
          icon: "🌍",
          lessons: [
            {
              id: "social-g9-term1-unit1",
              title: "الوحدة ١: قارات العالم الجديد والكشوف الجغرافية",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "قارات العالم الجديد والكشوف الجغرافية — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g9-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v20/social-g9-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-unit2",
              title: "الوحدة ٢: محمد علي وخلفاؤه",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "محمد علي وخلفاؤه — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g9-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v24/social-g9-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-unit3",
              title: "الوحدة ٣: النظم البيئية في قارات العالم الجديد",
              meta: "مذاكرة وامتحان — 15 صفحة",
              description: "النظم البيئية في قارات العالم الجديد — مذاكرة مركزة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/social-g9-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v29/social-g9-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-unit4",
              title: "الوحدة ٤: الحركة الوطنية في مواجهة الاحتلال البريطاني",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "الثورة العرابية وكفاح الحركة الوطنية (مصطفى كامل ومحمد فريد) ودنشواي — مذاكرة مركزة وامتحان ٦٠ درجة بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g9-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v30/social-g9-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-revision",
              title: "المراجعة النهائية على الترم كله",
              meta: "مراجعة وامتحانات — 16 صفحة",
              description: "الوحدات الأربع كلها: التعريفات والأرقام والتواريخ والفروق وأهم نقاط الامتحان، وبعدها ٣ امتحانات شاملة بنماذج الإجابة.",
              video: "",
              poster: "assets/posters/social-g9-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v31/social-g9-term1-revision.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-exams-1",
              title: "امتحان شامل ١",
              meta: "امتحان شامل — 6 صفحات",
              description: "امتحان شامل على الترم كله — 60 درجة، 3 صفحات امتحان و3 صفحات نموذج إجابة.",
              video: "",
              poster: "assets/posters/social-g9-term1-exams-1.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g9-term1-exams-1.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-exams-2",
              title: "امتحان شامل ٢",
              meta: "امتحان شامل — 6 صفحات",
              description: "امتحان شامل على الترم كله — 60 درجة، 3 صفحات امتحان و3 صفحات نموذج إجابة.",
              video: "",
              poster: "assets/posters/social-g9-term1-exams-2.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g9-term1-exams-2.pdf"
              },
              images: []
            },
            {
              id: "social-g9-term1-exams-3",
              title: "امتحان شامل ٣",
              meta: "امتحان شامل — 6 صفحات",
              description: "امتحان شامل على الترم كله — 60 درجة، 3 صفحات امتحان و3 صفحات نموذج إجابة.",
              video: "",
              poster: "assets/posters/social-g9-term1-exams-3.jpg",
              pdf: {
                title: "ملف الامتحان",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v32/social-g9-term1-exams-3.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "english",
          title: "إنجليزي",
          subtitle: "اللغة الإنجليزية — الترم الأول",
          icon: "book",
          lessons: [
            {
              id: "english-g9-term1-unit1",
              title: "الوحدة ١: الهوية الشخصية (Personal Identity)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "مذاكرة كاملة من كتاب الوزارة: قراءة وكتابة وقواعد ومفردات الوحدة، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-unit2",
              title: "الوحدة ٢: التواصل مع العيلة والأصحاب (Communication)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "التواصل مع العيلة والأصحاب: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-unit3",
              title: "الوحدة ٣: الذكاء الاصطناعي (Artificial Intelligence)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "الذكاء الاصطناعي: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-unit4",
              title: "الوحدة ٤: وقت الشاشات (Screen Time)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "وقت الشاشات: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit4.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit4.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-unit5",
              title: "الوحدة ٥: التفكير التصميمي (Design Thinking)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "التفكير التصميمي: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit5.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit5.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-unit6",
              title: "الوحدة ٦: ليه بنحب القصص (Why Do We Like Stories)",
              meta: "مذاكرة كاملة — 10 صفحات",
              description: "القصص والحكايات: قراءة وكتابة وقواعد ومفردات، بنماذج إجابة كاملة.",
              video: "",
              poster: "assets/posters/english-g9-term1-unit6.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-unit6.pdf"
              },
              images: []
            },
            {
              id: "english-g9-term1-revision",
              title: "المراجعة النهائية على الوحدات ١–٦ (Final Revision)",
              meta: "مراجعة وامتحان — 15 صفحة",
              description: "الوحدات الستة في مراجعة واحدة: القواعد كلها، بنك كلمات، وامتحان كامل بنموذج الإجابة.",
              video: "",
              poster: "assets/posters/english-g9-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v33/english-g9-term1-revision.pdf"
              },
              images: []
            }
          ]
        },
        {
          id: "arabic",
          title: "عربي",
          subtitle: "اللغة العربية — الترم الأول",
          icon: "pen",
          lessons: [
            {
              id: "arabic-g9-term1-unit1",
              title: "الوحدة ١: قيم تحمي شبابنا",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "اسم الفاعل واسم المفعول والألف اللينة والنصوص — مذاكرة كاملة وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g9-term1-unit1.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v34/arabic-g9-term1-unit1.pdf"
              },
              images: []
            },
            {
              id: "arabic-g9-term1-unit2",
              title: "الوحدة ٢: نحو تفكير سليم",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g9-term1-unit2.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v34/arabic-g9-term1-unit2.pdf"
              },
              images: []
            },
            {
              id: "arabic-g9-term1-unit3",
              title: "الوحدة ٣: أنا والمستقبل",
              meta: "مذاكرة وامتحان — 16 صفحة",
              description: "مذاكرة كاملة من كتاب الوزارة — قواعد ونصوص وقراءة، وامتحان على الوحدة بالإجابات.",
              video: "",
              poster: "assets/posters/arabic-g9-term1-unit3.jpg",
              pdf: {
                title: "ملف الوحدة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v34/arabic-g9-term1-unit3.pdf"
              },
              images: []
            },
            {
              id: "arabic-g9-term1-revision",
              title: "مراجعة الترم الأول",
              meta: "مراجعة وامتحان — 13 صفحة",
              description: "ملخصات الوحدات ١–٣ والمشتقات الستة والإملاء، وبعدها امتحان تجريبي بمفتاح الإجابة.",
              video: "",
              poster: "assets/posters/arabic-g9-term1-revision.jpg?v=2",
              pdf: {
                title: "ملف المراجعة",
                label: "تحميل الملف (PDF)",
                url: "https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v34/arabic-g9-term1-revision.pdf"
              },
              images: []
            }
          ]
        }
      ]
    }
  ]
};
