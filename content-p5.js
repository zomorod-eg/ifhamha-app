/* درس نماذج دين خامس ابتدائي — بيتضاف على المحتوى الأساسي */
(function(){
  if (typeof CONTENT === 'undefined' || !CONTENT.grades) return;
  if (CONTENT.grades.some(function(g){ return g.id === 'p5'; })) return;
  var p5 = {
    id: 'p5',
    stage: 'ابتدائي',
    title: 'خمسة ابتدائي',
    subtitle: 'الصف الخامس الابتدائي',
    icon: 'cap',
    subjects: [
      {
        id: 'din',
        title: 'تربية دينية',
        subtitle: 'التربية الدينية الإسلامية — الترم الأول',
        icon: '🕌',
        lessons: [
          {
            id: 'din-p5-term1-models',
            title: 'نماذج استرشادية — تربية دينية إسلامية',
            meta: '١٠ نماذج — 23 صفحة',
            description: 'عشرة نماذج استرشادية للصف الخامس الابتدائي — الترم الأول، الأسئلة في الأول والإجابات النموذجية في الآخر بنفس الترقيم.',
            video: '',
            embed: 'https://youtu.be/G8jGUeKjhws',
            poster: 'assets/posters/din-p5-term1-models.jpg',
            pdf: {
              title: 'ملف النماذج',
              label: 'تحميل الملف (PDF)',
              url: 'https://github.com/zomorod-eg/ifhamha-sah/releases/download/files-v76/namazeg-tarbiya-diniya-p5-term1.pdf'
            },
            images: []
          }
        ]
      }
    ]
  };
  var i = CONTENT.grades.findIndex(function(g){ return g.id === 'p4'; });
  if (i < 0) CONTENT.grades.push(p5); else CONTENT.grades.splice(i, 0, p5);
})();
