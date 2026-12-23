/* كل دعوات وصال من هنا. لإضافة دعوة: انسخي كتلة دعوة كاملة وغيّري النصوص والسعر والغلاف والرابط.
   كل نص مكتوب مرتين: [عربي, English].  cover: اسم الغلاف من COVERS بالأسفل.  src: صفحة الدعوة للمعاينة.  music: اختياري. */
const CURRENCY = ['ج.م', 'EGP'];
const COLLECTIONS = [
  { id: 'weddings', label: 'Wedding invitations', filter: ['دعوات الزفاف', 'Weddings'], title: ['دعوات الزفاف', 'Weddings'], text: ['لحظات العمر بأبهى حلّة رقمية', 'A lifetime’s moment, beautifully told'], items: [
    { code: 'W-01', cover: 'ahd', price: 300, name: ['دعوة ليلى وآدم', 'Leila & Adam'], style: ['كلاسيك إيديتوريال', 'Classic editorial'],
      text: ['ظرف أزرق هادئ وورد عنّابي، وبطاقة عاجية تنفتح على حكاية كاملة.', 'A quiet blue envelope with burgundy blooms, opening onto a full love story.'],
      src: 'weddings/leila-adam/index.html', music: 'weddings/leila-adam/assets/music.mp3' },
    { code: 'W-02', cover: 'noor', price: 300, name: ['دعوة نور وأسامة', 'Noor & Osama'], style: ['كلاسيك', 'Classic'],
      text: ['ظرف كلاسيكي بتفاصيل الدانتيل، ودعوة متحركة مع الموسيقى.', 'A classic lace envelope with an animated invitation and music.'],
      src: 'weddings/noor-osama/index.html' },
  ]},
  { id: 'birthdays', label: 'Birthday invitations', filter: ['أعياد الميلاد', 'Birthdays'], title: ['أعياد الميلاد', 'Birthdays'], text: ['بعض الأيام تستحق أن تُحفظ بطريقة مختلفة', 'Some days deserve to be kept differently'], items: [
    { code: 'B-01', cover: 'zan', price: 300, name: ['تهنئة العشرين', 'Happy 20th'], style: ['وردي كلاسيكي', 'Vintage blush'],
      text: ['ظرف وردي بختم زنبقة، وألبوم صور ورسالة من القلب.', 'A blush envelope with a lily seal, a photo scrapbook and a heartfelt letter.'],
      src: 'birthdays/birthday-20/index.html' },
    { code: 'B-02', cover: 'bur', price: 300, name: ['دعوة ليلي', 'Lily’s little bloom'], style: ['حديقة الربيع', 'Spring garden'],
      text: ['حفلة شاي في الحديقة بالورد والزنبق، مع عدّ تنازلي وتأكيد حضور.', 'A garden tea party in roses and lilies, with a countdown and RSVP.'],
      src: 'birthdays/little-bloom/index.html' },
  ]},

];
const COVERS = {
 noor: `<img class="cover-photo" src="weddings/noor-osama/still.webp" alt="">`,
 ahd: `<img class="cover-photo" src="weddings/leila-adam/assets/envelope.webp" alt="">`,
 zan: `<img class="cover-photo" src="birthdays/birthday-20/assets/envelope-closed.webp" alt="">`,
 bur: `<img class="cover-photo" src="birthdays/little-bloom/assets/envelope-open.webp" alt="">`,
};
