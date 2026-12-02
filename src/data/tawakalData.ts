export interface QuranDalil {
  id: string;
  surah: string;
  ayah: string;
  arabic: string;
  transliteration: string;
  translation: string;
  explanation: string;
  type: 'Al-Qur’an' | 'Hadis';
}

export interface TraitItem {
  id: string;
  title: string;
  arabicConcept: string;
  summary: string;
  indicator: string;
}

export interface ScenarioExample {
  id: string;
  context: string;
  situation: string;
  wrongResponse: string;
  wrongNote: string;
  tawakalResponse: string;
  tawakalNote: string;
}

export interface WisdomBenefit {
  id: string;
  dimension: 'Spiritual' | 'Psikologis' | 'Sosial';
  title: string;
  description: string;
  dalilRef: string;
}

export interface HabitPractice {
  id: string;
  title: string;
  timeOfDay: string;
  arabicPhrase?: string;
  meaning?: string;
  actionStep: string;
}

export interface MaterialTopic {
  id: number;
  numberLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  readingTime: string;
  cardTone: 'sand' | 'aqua' | 'sage' | 'lavender';
  keyTakeaway: string;
  spokenIntro: string;
}

export interface QuizQuestion {
  id: number;
  topicId: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ForumPost {
  id: string;
  author: string;
  role: string;
  topicId: number;
  createdAt: string;
  content: string;
  likes: number;
  likedByUser?: boolean;
}

export const MATERIAL_TOPICS: MaterialTopic[] = [
  {
    id: 1,
    numberLabel: '01',
    title: 'Pengertian Tawakal',
    shortTitle: 'Pengertian Tawakal',
    subtitle: 'Memahami makna bahasa, istilah syariat, serta perbedaan tawakal dan pasrah.',
    readingTime: '4 menit baca',
    cardTone: 'sand',
    keyTakeaway:
      'Tawakal berarti menyerahkan hasil akhir segala urusan kepada Allah SWT setelah menempuh ikhtiar terbaik dan doa yang sungguh-sungguh.',
    spokenIntro:
      'Assalamualaikum sahabat! Mari kita pelajari materi pertama tentang Pengertian Tawakal. Secara bahasa, tawakal berarti menyerahkan urusan. Secara istilah, tawakal adalah menyandarkan hati sepenuhnya kepada Allah setelah berikhtiar maksimal, bukan pasrah tanpa usaha.'
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'Dasar Hukum Tawakal dalam Al-Qur’an',
    shortTitle: 'Dasar Hukum Al-Qur’an',
    subtitle: 'Menelaah ayat-ayat perintah tawakal dan hadis ikatlah untamu terlebih dahulu.',
    readingTime: '5 menit baca',
    cardTone: 'aqua',
    keyTakeaway:
      'Allah SWT memerintahkan orang beriman untuk bertawakal secara langsung dalam banyak ayat, di antaranya QS. Ali ‘Imran: 159 dan QS. At-Talaq: 3.',
    spokenIntro:
      'Di materi kedua ini, kita menelaah Dasar Hukum Tawakal dalam Al-Quran. Allah berfirman dalam surat Ali Imran ayat 159 bahwa apabila kita telah membulatkan tekad, maka bertawakallah kepada Allah. Sungguh Allah mencintai orang yang bertawakal.'
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'Hubungan Ikhtiar, Doa, dan Tawakal',
    shortTitle: 'Ikhtiar, Doa & Tawakal',
    subtitle: 'Simulasi interaktif keseimbangan usaha lahiriah, munajat batin, dan penyerahan diri.',
    readingTime: '6 menit eksplorasi',
    cardTone: 'aqua',
    keyTakeaway:
      'Ikhtiar tanpa doa melahirkan kesombongan, doa tanpa ikhtiar menjadi angan-angan, sedangkan perpaduan ketiganya melahirkan ketenangan sejati.',
    spokenIntro:
      'Selamat datang di materi ketiga, Hubungan Ikhtiar, Doa, dan Tawakal. Ketiganya saling melengkapi. Coba geser pengatur di simulasi ini untuk melihat bagaimana ikhtiar, doa, dan tawakal menjaga keseimbangan hati seorang mukmin.'
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Ciri-Ciri Orang yang Bertawakal',
    shortTitle: 'Ciri Orang Bertawakal',
    subtitle: 'Mengenali tanda keimanan dan keteguhan hati pada pribadi yang bersandar kepada Allah.',
    readingTime: '4 menit baca',
    cardTone: 'sand',
    keyTakeaway:
      'Pribadi bertawakal tetap optimis berusaha, bersyukur saat berhasil, bersabar saat diuji, dan tidak menyalahkan keadaan.',
    spokenIntro:
      'Pada materi keempat, kita mengenali Ciri-Ciri Orang yang Bertawakal. Orang yang bertawakal tetap tekun berusaha, hatinya tenang, bersyukur saat sukses, serta sabar dan tidak menyalahkan takdir ketika menghadapi ujian.'
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Contoh Perilaku Tawakal dalam Kehidupan Sehari-hari',
    shortTitle: 'Contoh Perilaku Sehari-hari',
    subtitle: 'Studi kasus sikap pelajar, kesehatan, rezeki, dan ketabahan menghadapi musibah.',
    readingTime: '5 menit studi kasus',
    cardTone: 'lavender',
    keyTakeaway:
      'Tawakal terwujud nyata saat belajar sungguh-sungguh sebelum ujian, berobat ketika sakit, serta bekerja jujur lalu menerima ketetapan Allah.',
    spokenIntro:
      'Mari kita simak materi kelima, Contoh Perilaku Tawakal dalam Kehidupan Sehari-hari. Misalnya pelajar yang belajar giat sebelum ujian lalu berdoa, berobat saat sakit, serta berusaha jujur sambil menerima ketetapan Allah.'
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'Manfaat dan Hikmah Bertawakal kepada Allah SWT',
    shortTitle: 'Manfaat dan Hikmah',
    subtitle: 'Dampak ketenangan jiwa, kecukupan rezeki, dan kemerdekaan hati dari rasa takut.',
    readingTime: '4 menit baca',
    cardTone: 'sage',
    keyTakeaway:
      'Allah menjamin kecukupan bagi hamba yang bertawakal, melapangkan dadanya dari kecemasan, dan meneguhkan langkahnya.',
    spokenIntro:
      'Materi keenam membahas Manfaat dan Hikmah Bertawakal kepada Allah. Siapa yang bertawakal akan dicukupkan keperluannya, hatinya terbebas dari kecemasan berlebihan, dan jiwanya tangguh menghadapi cobaan.'
  },
  {
    id: 7,
    numberLabel: '07',
    title: 'Cara Membiasakan Sikap Tawakal',
    shortTitle: 'Membiasakan Sikap Tawakal',
    subtitle: 'Langkah praktis harian, dzikir penguat hati, dan daftar pembiasaan diri.',
    readingTime: '5 menit praktik',
    cardTone: 'lavender',
    keyTakeaway:
      'Sikap tawakal dilatih setiap hari melalui niat ikhlas, doa sebelum beraktivitas, evaluasi usaha, dan husnudzan kepada Allah SWT.',
    spokenIntro:
      'Di materi ketujuh ini, mari praktikkan Cara Membiasakan Sikap Tawakal setiap hari. Awali langkah dengan membaca Bismillahi tawakkaltu alallah, luruskan niat, dan berbaik sangka kepada Allah.'
  }
];

export const PENGERTIAN_POINTS = {
  etymology: {
    term: 'Secara Bahasa (Etimologi)',
    root: 'تَوَكَّلَ – يَتَوَكَّلُ – تَوَكُّلًا',
    rootMeaning: 'Berasal dari kata wakala (وَكَلَ)',
    description:
      'Artinya menyerahkan, mempercayakan, atau mewakilkan suatu urusan kepada pihak lain yang dipercaya mampu mengurusnya.'
  },
  terminology: {
    term: 'Secara Istilah (Terminologi Syariat)',
    scholarQuote: 'Imam Al-Ghazali & Ulama Ahlussunnah',
    description:
      'Menyandarkan hati sepenuhnya hanya kepada Allah SWT dalam meraih kemaslahatan dan menolak kemudaratan, disertai keyakinan teguh bahwa hanya Allah yang menentukan hasil setelah melakukan ikhtiar yang disyariatkan.'
  },
  comparison: {
    tawakal: {
      label: 'Tawakal Sejati',
      badgeText: 'Sikap Terpuji',
      points: [
        'Menyiapkan rencana dan bekerja keras secara maksimal (ikhtiar).',
        'Memohon pertolongan dan keberkahan kepada Allah (doa).',
        'Hati tetap tenang dan menerima apa pun hasil terbaik dari Allah.',
        'Jika gagal, melakukan evaluasi diri tanpa putus asa.'
      ]
    },
    fatalism: {
      label: 'Pasrah Tanpa Usaha (Tawaakul)',
      badgeText: 'Pemahaman Keliru',
      points: [
        'Berdiam diri menunggu keajaiban tanpa belajar atau bekerja.',
        'Menjadikan takdir sebagai alasan pembenar atas kemalasan.',
        'Mudah gelisah atau menyalahkan takdir ketika harapan tidak terwujud.',
        'Mengabaikan sunnatullah (hukum sebab-akibat) yang Allah tetapkan.'
      ]
    }
  }
};

export const QURAN_DALIL_LIST: QuranDalil[] = [
  {
    id: 'ali-imran-159',
    type: 'Al-Qur’an',
    surah: 'QS. Ali ‘Imran',
    ayah: 'Ayat 159',
    arabic: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ',
    transliteration: "Fa idzā 'azamta fatawakkal 'alallāh, innallāha yuhibbul-mutawakkilīn.",
    translation:
      'Kemudian apabila engkau telah membulatkan tekad, maka bertawakallah kepada Allah. Sungguh, Allah mencintai orang yang bertawakal.',
    explanation:
      'Ayat ini menegaskan urutan beramal dalam Islam: musyawarah dan tekad bulat (‘azam) terlebih dahulu, barulah menyerahkan hasilnya kepada Allah. Keutamaannya sangat mulia karena Allah mencintai orang-orang yang bertawakal.'
  },
  {
    id: 'at-talaq-3',
    type: 'Al-Qur’an',
    surah: 'QS. At-Talaq',
    ayah: 'Ayat 3',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ',
    transliteration: 'Wa may yatawakkal ‘alallāhi fahuwa hasbuh, innallāha bālighu amrih.',
    translation:
      'Dan barang siapa bertawakal kepada Allah, niscaya Allah akan mencukupkan (keperluan)nya. Sesungguhnya Allah melaksanakan urusan-Nya.',
    explanation:
      'Jaminan langsung dari Allah SWT: siapa saja yang menggantungkan hatinya kepada Allah secara benar, Allah akan mencukupkan kebutuhan lahir dan batinnya serta membuka jalan keluar dari arah yang tidak disangka-sangka.'
  },
  {
    id: 'al-maidah-23',
    type: 'Al-Qur’an',
    surah: 'QS. Al-Ma’idah',
    ayah: 'Ayat 23',
    arabic: 'وَعَلَى اللَّهِ فَتَوَكَّلُوا إِن كُنتُم مُّؤْمِنِينَ',
    transliteration: "Wa 'alallāhi fatawakkalū in kuntum mu'minīn.",
    translation: 'Dan hanya kepada Allah hendaknya kamu bertawakal, jika kamu benar-benar orang yang beriman.',
    explanation:
      'Ayat ini mengaitkan tawakal sebagai konsekuensi langsung dari keimanan. Semakin kuat tauhid dan keimanan seseorang, semakin kokoh pula tawakalnya kepada Allah.'
  },
  {
    id: 'ibrahim-11',
    type: 'Al-Qur’an',
    surah: 'QS. Ibrahim',
    ayah: 'Ayat 11',
    arabic: 'وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ',
    transliteration: "Wa 'alallāhi falyatawakkalil-mu'minūn.",
    translation: 'Dan hanya kepada Allah sajalah hendaknya orang-orang mukmin bertawakal.',
    explanation:
      'Penegasan bahwa tempat bersandar yang mutlak hanyalah Allah SWT, bukan harta, jabatan, atau kekuatan manusia yang sifatnya terbatas.'
  },
  {
    id: 'hadis-unta',
    type: 'Hadis',
    surah: 'HR. At-Tirmidzi no. 2517',
    ayah: 'Sabda Rasulullah SAW',
    arabic: 'اِعْقِلْهَا وَتَوَكَّلْ',
    transliteration: "I'qilhā wa tawakkal.",
    translation: 'Ikatlah (untamu) terlebih dahulu, kemudian bertawakallah.',
    explanation:
      'Ketika seorang sahabat bertanya apakah ia perlu melepaskan untanya lalu bertawakal, Nabi Muhammad SAW meluruskan bahwa tawakal tidak meniadakan kehati-hatian dan usaha nyata.'
  }
];

export const TAWAKAL_TRAITS: TraitItem[] = [
  {
    id: 'trait-1',
    title: 'Tekun Berikhtiar Sebelum Menyerahkan Hasil',
    arabicConcept: 'Al-‘Azm & Al-Kasb',
    summary: 'Tidak berpangku tangan menunggu nasib, melainkan mempersiapkan strategi terbaik.',
    indicator: 'Membuat jadwal belajar, meneliti peluang, dan menuntaskan amanah dengan sungguh-sungguh.'
  },
  {
    id: 'trait-2',
    title: 'Hati Tenang dan Tidak Cemas Berlebihan',
    arabicConcept: 'Thuma’ninah',
    summary: 'Yakin bahwa Allah Maha Mengatur segala urusan dengan sebaik-baiknya kebijaksanaan.',
    indicator: 'Tetap dapat berpikir jernih saat menghadapi ujian sekolah atau ketidakpastian masa depan.'
  },
  {
    id: 'trait-3',
    title: 'Bersyukur Ketika Berhasil, Tidak Sombong',
    arabicConcept: 'Syukur',
    summary: 'Menyadari keberhasilan terjadi semata karena pertolongan dan izin Allah SWT.',
    indicator: 'Mengucapkan Alhamdulillah, tetap rendah hati, dan berbagi manfaat kepada sesama.'
  },
  {
    id: 'trait-4',
    title: 'Sabar dan Rida Saat Menghadapi Kegagalan',
    arabicConcept: 'Shabr & Ridha',
    summary: 'Menerima hasil yang belum sesuai harapan tanpa meratap atau menyalahkan takdir.',
    indicator: 'Mengucap Inna lillahi wa inna ilaihi raji’un, lalu mengevaluasi kekurangan usaha.'
  },
  {
    id: 'trait-5',
    title: 'Konsisten Berdoa dalam Lapang Maupun Sempit',
    arabicConcept: 'Ad-Du’a',
    summary: 'Menjadikan doa sebagai kebutuhan ruhani, bukan hanya ketika sedang terdesak.',
    indicator: 'Membiasakan doa sebelum memulai pelajaran, bekerja, atau keluar rumah.'
  },
  {
    id: 'trait-6',
    title: 'Berbaik Sangka kepada Allah (Husnudzan)',
    arabicConcept: 'Husnudzan Billah',
    summary: 'Percaya bahwa setiap ketetapan Allah menyimpan kebaikan dan pelajaran berharga.',
    indicator: 'Melihat penundaan atau penolakan sebagai perlindungan menuju peluang yang lebih baik.'
  }
];

export const DAILY_SCENARIOS: ScenarioExample[] = [
  {
    id: 'pelajar',
    context: 'Lingkungan Sekolah & Belajar',
    situation: 'Menghadapi ujian akhir semester atau seleksi masuk perguruan tinggi.',
    wrongResponse: 'Tidak belajar karena merasa semua nilai sudah tertulis di takdir, atau mencontek demi nilai tinggi.',
    wrongNote: 'Bukan tawakal — mengabaikan ikhtiar atau menempuh jalan curang bertentangan dengan amanah ilmu.',
    tawakalResponse: 'Menyusun jadwal belajar jauh hari, berlatih soal, berdoa sebelum ujian, lalu tenang menerima nilai apa pun hasilnya.',
    tawakalNote: 'Tawakal seimbang: usaha maksimal, kejujuran terjaga, dan hati bersandar kepada Allah.'
  },
  {
    id: 'kesehatan',
    context: 'Kesehatan & Kesembuhan',
    situation: 'Sedang jatuh sakit atau mengalami kelelahan fisik berkepanjangan.',
    wrongResponse: 'Menolak minum obat dan pemeriksaan dokter dengan alasan kesembuhan hanya datang dari Allah.',
    wrongNote: 'Keliru memahami takdir — Rasulullah SAW menganjurkan berobat karena Allah menurunkan penyakit beserta obatnya.',
    tawakalResponse: 'Memeriksakan diri ke tenaga medis, menjaga pola istirahat, dan memohon kesembuhan kepada Allah Asy-Syafi.',
    tawakalNote: 'Berobat adalah wujud ikhtiar syar’i, sementara kesembuhan hakiki diyakini berasal dari Allah.'
  },
  {
    id: 'rezeki',
    context: 'Usaha & Mencari Rezeki',
    situation: 'Mengelola usaha kecil keluarga atau proyek tugas kelompok yang sepi peminat.',
    wrongResponse: 'Menyerah pada hari pertama dan merasa Allah tidak adil saat penjualan menurun.',
    wrongNote: 'Putus asa melemahkan semangat juang dan menunjukkan kurangnya husnudzan kepada Allah.',
    tawakalResponse: 'Memperbaiki kualitas layanan, berdiskusi mencari solusi halal, bersedekah, dan menyerahkan hasil rezeki kepada Allah.',
    tawakalNote: 'Ikhtiar kreatif dipadukan dengan doa membuka pintu rezeki dan ketenangan jiwa.'
  },
  {
    id: 'musibah',
    context: 'Menghadapi Ujian & Musibah',
    situation: 'Kehilangan barang berharga atau mengalami kegagalan lomba yang sudah dipersiapkan.',
    wrongResponse: 'Marah berkepanjangan, menyalahkan teman satu tim, dan enggan mencoba lagi.',
    wrongNote: 'Emosi yang tidak terkendali merusak ukhuwah dan menutup pintu hikmah.',
    tawakalResponse: 'Mengucap istirja’, memeriksa faktor yang bisa diperbaiki, tetap menjaga kekompakan tim, dan bangkit kembali.',
    tawakalNote: 'Tawakal menjadi perisai mental agar tidak tumbang oleh kekecewaan.'
  }
];

export const HIKMAH_BENEFITS: WisdomBenefit[] = [
  {
    id: 'hikmah-1',
    dimension: 'Spiritual',
    title: 'Dicintai dan Dicukupkan oleh Allah SWT',
    description:
      'Hamba yang bertawakal mendapatkan kedudukan istimewa sebagai kekasih Allah serta jaminan kecukupan lahir dan batin.',
    dalilRef: 'QS. Ali ‘Imran: 159 & QS. At-Talaq: 3'
  },
  {
    id: 'hikmah-2',
    dimension: 'Spiritual',
    title: 'Terhindar dari Sifat Sombong dan Syirik Hati',
    description:
      'Menyadari bahwa kecerdasan, tenaga, dan keberhasilan berasal dari Allah menjaga hati tetap tawaduk.',
    dalilRef: 'Nilai Tauhid Rububiyah'
  },
  {
    id: 'hikmah-3',
    dimension: 'Psikologis',
    title: 'Ketenangan Jiwa & Terbebas dari Kecemasan',
    description:
      'Beban pikiran tentang hasil yang di luar kendali manusia diserahkan kepada Dzat Yang Maha Mengatur, sehingga hati menjadi lapang.',
    dalilRef: 'QS. Ar-Ra’d: 28'
  },
  {
    id: 'hikmah-4',
    dimension: 'Psikologis',
    title: 'Mental Tangguh dan Tidak Mudah Putus Asa',
    description:
      'Kegagalan dipandang sebagai pelajaran dan pengalihan menuju kebaikan lain, bukan akhir dari segalanya.',
    dalilRef: 'QS. Yusuf: 87'
  },
  {
    id: 'hikmah-5',
    dimension: 'Sosial',
    title: 'Mandiri dan Tidak Bergantung secara Berlebihan kepada Manusia',
    description:
      'Menjaga harga diri dan kehormatan karena harapan utama digantungkan kepada Allah, bukan pujian atau belas kasihan makhluk.',
    dalilRef: 'Akhlak Mukmin Mandiri'
  },
  {
    id: 'hikmah-6',
    dimension: 'Sosial',
    title: 'Menebarkan Energi Positif dan Semangat Kolaborasi',
    description:
      'Pribadi bertawakal tidak mudah menyalahkan teman saat kerja kelompok menemui kendala, melainkan fokus memperbaiki ikhtiar bersama.',
    dalilRef: 'Ukhuwah Islamiyah'
  }
];

export const HABIT_PRACTICES: HabitPractice[] = [
  {
    id: 'habit-1',
    title: 'Membaca Doa Tawakal Saat Keluar Rumah',
    timeOfDay: 'Pagi Hari',
    arabicPhrase: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    meaning: 'Dengan nama Allah, aku bertawakal kepada Allah, tiada daya dan kekuatan kecuali dengan pertolongan Allah.',
    actionStep: 'Ucapkan setiap kali melangkah keluar rumah menuju sekolah atau tempat aktivitas.'
  },
  {
    id: 'habit-2',
    title: 'Meluruskan Niat dan Target Ikhtiar Harian',
    timeOfDay: 'Sebelum Belajar / Bekerja',
    actionStep: 'Tulis 1–3 tugas prioritas hari ini, niatkan karena Allah, lalu kerjakan secara fokus tanpa menunda.'
  },
  {
    id: 'habit-3',
    title: 'Memperbanyak Istighfar & Shalawat di Sela Aktivitas',
    timeOfDay: 'Siang Hari',
    arabicPhrase: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    meaning: 'Cukuplah Allah menjadi penolong kami dan Allah adalah sebaik-baik pelindung.',
    actionStep: 'Baca ketika menghadapi tugas sulit atau kabar yang membuat hati tegang.'
  },
  {
    id: 'habit-4',
    title: 'Evaluasi Usaha Tanpa Menyesali Ketetapan Hasil',
    timeOfDay: 'Sore Hari',
    actionStep: 'Pisahkan antara "hal yang bisa kukendalikan (usaha)" dan "hal yang di luar kendaliku (hasil akhir)".'
  },
  {
    id: 'habit-5',
    title: 'Shalat Tepat Waktu dan Doa Setelah Shalat',
    timeOfDay: 'Lima Waktu',
    actionStep: 'Luangkan 2 menit setelah salam untuk berdoa khusus memohon petunjuk dan kelapangan hati.'
  },
  {
    id: 'habit-6',
    title: 'Muhasabah dan Husnudzan Sebelum Tidur',
    timeOfDay: 'Malam Hari',
    actionStep: 'Syukuri pencapaian kecil hari ini, maafkan kesalahan orang lain, dan serahkan esok hari kepada Allah SWT.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topicId: 1,
    question: 'Secara bahasa, kata tawakal berasal dari bahasa Arab "wakala" yang berarti...',
    options: [
      'Menyerahkan atau mewakilkan urusan',
      'Menunggu nasib tanpa bekerja',
      'Menolak segala bentuk bantuan orang lain',
      'Menghitung keuntungan duniawi'
    ],
    correctIndex: 0,
    explanation:
      'Kata wakala bermakna menyerahkan atau mewakilkan urusan kepada pihak yang dipercaya. Dalam Islam, tawakal adalah bersandar kepada Allah setelah berikhtiar.'
  },
  {
    id: 2,
    topicId: 1,
    question: 'Sikap diam saja tanpa belajar sebelum ujian dengan alasan "sudah bertawakal" disebut...',
    options: [
      'Tawakal tingkat tinggi',
      'Tawaakul (pasrah keliru/kemalasan)',
      'Qanaah sejati',
      'Zuhud modern'
    ],
    correctIndex: 1,
    explanation:
      'Pasrah tanpa ikhtiar disebut tawaakul yang keliru. Tawakal sejati selalu didahului oleh usaha maksimal sesuai syariat.'
  },
  {
    id: 3,
    topicId: 2,
    question: 'Potongan ayat "Fa idzā ‘azamta fatawakkal ‘alallāh..." terdapat dalam Al-Qur’an surat...',
    options: [
      'QS. Al-Baqarah ayat 183',
      'QS. Ali ‘Imran ayat 159',
      'QS. Al-Ma’un ayat 4',
      'QS. Al-‘Asr ayat 2'
    ],
    correctIndex: 1,
    explanation:
      'QS. Ali ‘Imran ayat 159 memerintahkan agar setelah membulatkan tekad (‘azam), seorang mukmin hendaknya bertawakal kepada Allah SWT.'
  },
  {
    id: 4,
    topicId: 2,
    question: 'Berdasarkan QS. At-Talaq ayat 3, janji Allah SWT bagi orang yang bertawakal adalah...',
    options: [
      'Bebas dari segala ujian hidup selamanya',
      'Allah akan mencukupkan segala keperluannya',
      'Tidak perlu lagi bermusyawarah dengan sesama',
      'Mendapatkan kekayaan tanpa bekerja'
    ],
    correctIndex: 1,
    explanation:
      'Firman Allah "Fahuwa hasbuh" bermakna Allah akan mencukupkan keperluan hamba yang bertawakal kepada-Nya.'
  },
  {
    id: 5,
    topicId: 2,
    question: 'Pesan hadis Nabi SAW "I‘qilhā wa tawakkal" (Ikatlah untamu lalu bertawakallah) mengajarkan prinsip...',
    options: [
      'Doa lebih utama sehingga usaha fisik boleh ditinggalkan',
      'Usaha kehati-hatian harus dilakukan terlebih dahulu sebelum berserah diri',
      'Tawakal hanya berlaku saat bepergian jauh',
      'Hewan ternak tidak termasuk urusan takdir'
    ],
    correctIndex: 1,
    explanation:
      'Hadis riwayat At-Tirmidzi ini menjadi landasan tegas bahwa ikhtiar nyata (mengikat unta) berjalan beriringan dengan tawakal.'
  },
  {
    id: 6,
    topicId: 3,
    question: 'Apa akibat yang sering muncul jika seseorang rajin berikhtiar namun tidak memiliki sikap tawakal?',
    options: [
      'Hati menjadi sangat tenang dan mudah bersyukur',
      'Mudah sombong saat berhasil dan stres berat saat gagal',
      'Selalu merasa cukup dalam segala kondisi',
      'Semakin rajin berdoa di sepertiga malam'
    ],
    correctIndex: 1,
    explanation:
      'Tanpa tawakal, seseorang menganggap keberhasilan semata hasil kehebatannya sendiri (sombong) dan mudah putus asa ketika hasil meleset dari rencana.'
  },
  {
    id: 7,
    topicId: 4,
    question: 'Manakah pernyataan yang paling tepat menggambarkan ciri orang yang bertawakal?',
    options: [
      'Menyalahkan teman kelompok jika nilai proyek kurang memuaskan',
      'Berusaha maksimal, berdoa, lalu rida menerima hasil sambil mengevaluasi diri',
      'Menghindari tantangan sulit agar tidak mengalami kegagalan',
      'Hanya berdoa ketika sedang mengalami kesulitan besar'
    ],
    correctIndex: 1,
    explanation:
      'Orang yang bertawakal memiliki ketenangan batin, tidak menyalahkan keadaan, rida atas ketetapan Allah, dan terus memperbaiki ikhtiarnya.'
  },
  {
    id: 8,
    topicId: 5,
    question: 'Contoh perilaku tawakal yang tepat bagi seorang pelajar saat menghadapi lomba karya ilmiah adalah...',
    options: [
      'Menyalin karya dari internet lalu berdoa agar juri tidak tahu',
      'Tidak berlatih presentasi karena yakin Allah akan menolong',
      'Menyiapkan riset sungguh-sungguh, berlatih presentasi, berdoa, dan menerima keputusan juri dengan lapang dada',
      'Mengundurkan diri sebelum lomba karena takut kalah'
    ],
    correctIndex: 2,
    explanation:
      'Persiapan riset dan latihan adalah ikhtiar, memohon kelancaran adalah doa, dan menerima keputusan juri dengan lapang dada adalah tawakal.'
  },
  {
    id: 9,
    topicId: 6,
    question: 'Salah satu hikmah psikologis dari membiasakan sikap tawakal adalah...',
    options: [
      'Menumbuhkan ketenangan jiwa dan meredakan kecemasan berlebihan',
      'Menghilangkan kewajiban membantu sesama manusia',
      'Membuat seseorang tidak perlu merencanakan masa depan',
      'Menjamin semua keinginan langsung terkabul seketika'
    ],
    correctIndex: 0,
    explanation:
      'Dengan menyerahkan hasil akhir kepada Allah Yang Maha Bijaksana, beban kecemasan batin berkurang dan jiwa menjadi lebih tenang (thuma’ninah).'
  },
  {
    id: 10,
    topicId: 7,
    question: 'Doa yang dianjurkan dibaca ketika keluar rumah sebagai pembiasaan sikap tawakal adalah...',
    options: [
      'Subhanallahil ‘azhim',
      'Bismillāhi tawakkaltu ‘alallāh, lā haula wa lā quwwata illā billāh',
      'Allahumma barik lana fima razaqtana',
      'Alhamdulillahi rabbil ‘alamin'
    ],
    correctIndex: 1,
    explanation:
      'Doa "Bismillahi tawakkaltu ‘alallah..." merupakan dzikir harian yang melatih kesadaran bahwa setiap langkah berada dalam penjagaan Allah SWT.'
  }
];

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Ahmad Fauzan',
    role: 'Anggota Kelompok 1',
    topicId: 3,
    createdAt: 'Hari ini · 08:15',
    content:
      'Setelah mencoba simulasi Ikhtiar, Doa, dan Tawakal, saya jadi paham mengapa kita tetap wajib belajar giat sebelum ujian. Ternyata tawakal bukan menggantikan usaha, melainkan melengkapi usaha agar hati tidak cemas.',
    likes: 12,
    likedByUser: false
  },
  {
    id: 'post-2',
    author: 'Siti Aisyah Rahma',
    role: 'Anggota Kelompok 1',
    topicId: 2,
    createdAt: 'Kemarin · 19:40',
    content:
      'Ayat favorit saya ada di QS. At-Talaq ayat 3: "Wa may yatawakkal ‘alallāhi fahuwa hasbuh." Rasanya menenangkan sekali mengetahui bahwa Allah menjamin kecukupan bagi hamba yang bersandar kepada-Nya.',
    likes: 18,
    likedByUser: true
  },
  {
    id: 'post-3',
    author: 'Ustadz Ridwan Hakim',
    role: 'Pembimbing PAI',
    topicId: 5,
    createdAt: '2 hari lalu · 14:10',
    content:
      'Refleksi untuk teman-teman: coba tuliskan satu contoh situasi minggu ini di mana kalian sudah berusaha maksimal, lalu bagaimana kalian melatih rasa rida terhadap hasilnya?',
    likes: 24,
    likedByUser: false
  }
];
