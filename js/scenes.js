(() => {
const baseScenes = [
  {
    title: "Abu di atas Aethelgard",
    eyebrow: "TAHUN TERAKHIR PERANG",
    caption: "BENTENG AETHELGARD · FRONT BARAT",
    color: "linear-gradient(180deg,#24242b 0%,#474047 46%,#9a6956 78%,#252329 100%)",
    lines: [
      ["NARASI", "Langit di atas Benteng Aethelgard tidak lagi memiliki warna biru. Ia tertutup rapat oleh abu dan asap perang yang tak kunjung reda."],
      ["NARASI", "Di balik tembok batu yang menjulang, dentuman jauh dan suara sirene darurat sudah menjadi nyanyian harian bagi warga yang tersisa."],
      ["NARASI", "Di luar sana, pasukan ras fantasi—para Elf dengan panah sihir mereka, klan Dwarf bersenjata mesin tempur, serta makhluk-makhluk bersayap raksasa—terus mendesak maju. Umat manusia kalah telak."],
    ],
  },
  {
    title: "Proyek The Savior",
    eyebrow: "JANJI DI TENGAH KEKALAHAN",
    caption: "PUSAT KOTA · SEKTOR DALAM",
    image: "assets/illustrations/fasilitas-the-savior.png",
    lines: [
      ["NARASI", "Namun, di tengah keputusasaan itu, sebuah bangunan baja raksasa berdiri kokoh di pusat kota."],
      ["NARASI", "Orang-orang menyebutnya fasilitas Project The Savior."],
      ["NARASI", "Di tempat itulah para pemimpin manusia berjanji akan menciptakan keajaiban untuk membalikkan keadaan."],
    ],
  },
  {
    title: "Malam pengambilan",
    eyebrow: "RUMAH KELUARGA LEONHART",
    caption: "DISTRIK UTARA · MALAM HARI",
    color: "linear-gradient(180deg,#171b25 0%,#30303a 52%,#564148 100%)",
    imagesByLine: [
      "assets/illustrations/malam-pengambilan.png",
      "assets/illustrations/arthur-melindungi-lucien.png",
      "assets/illustrations/arthur-melindungi-lucien.png",
      "assets/illustrations/komandan-di-ambang-pintu.png",
      "assets/illustrations/komandan-di-ambang-pintu.png",
      "assets/illustrations/clara-memeluk-lucien.png",
      "assets/illustrations/clara-memeluk-lucien.png",
      "assets/illustrations/clara-melindungi-lucien.png",
      "assets/illustrations/komandan-di-ambang-pintu.png",
      "assets/illustrations/clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Pada suatu malam yang dingin, pintu rumah keluarga Leonhart terbuka dengan paksa."],
      ["ARTHUR", "“Kalian tidak bisa membawanya!!!”"],
      ["NARASI", "Suara Arthur van Leonhart menggema di ruang tamu yang sempit. Ia berdiri tegak di depan istrinya, Clara, yang memeluk tubuh kecil putra mereka, Lucien, erat-erat."],
      ["NARASI", "Di hadapan mereka berdiri beberapa prajurit berzirah putih dengan lambang dewan tertinggi. Sang komandan hanya menatap daftar di tangannya dengan wajah datar."],
      ["KOMANDAN", "“Berdasarkan dekrit darurat, setiap anak dengan potensi mana tinggi wajib diserahkan kepada proyek. Menghalangi tugas negara sama artinya dengan mengkhianati umat manusia.”"],
      ["CLARA", "“DIA MASIH KECIL!!!”"],
      ["NARASI", "Air mata Clara jatuh di bahu Lucien yang bergetar ketakutan."],
      ["CLARA", "“Kalian bukan sedang menyelamatkan manusia, kalian sedang menghancurkan kami!”"],
      ["NARASI", "Komandan itu tidak berdebat lebih lama. Ia memberi isyarat singkat kepada para prajuritnya. Keheningan yang mencekam segera menyelimuti rumah itu dalam sekejap."],
      ["NARASI", "Para tentara mulai menarik Lucien menjauh dari Clara. Beberapa prajurit menahan Clara, sementara yang lain mengepung Arthur."],
    ],
  },
  {
    title: "Pilihan Arthur",
    eyebrow: "RUMAH KELUARGA LEONHART",
    caption: "SATU KEPUTUSAN · DUA NASIB",
    color: "linear-gradient(180deg,#171b25 0%,#30303a 52%,#564148 100%)",
    lines: [["PILIHAN", "Apa yang akan Arthur lakukan?", "choice"]],
  },
  {
    title: "Dibawa ke dalam gelap",
    eyebrow: "JALAN MENUJU FASILITAS",
    caption: "AETHELGARD · LORONG DALAM",
    color: "linear-gradient(180deg,#171a21 0%,#26262d 45%,#494047 100%)",
    lines: [
      ["NARASI", "Lucien kecil bahkan tidak sempat bersuara. Para tentara membawanya keluar, menjauh dari rumah dan kedua orang tuanya."],
      ["NARASI", "Di sepanjang lorong kota yang gelap, ia mendengar gema tangisan anak-anak lain yang juga dibawa menuju bangunan itu."],
    ],
  },
  {
    title: "Subjek terakhir",
    eyebrow: "PROJECT THE SAVIOR · BERTAHUN-TAHUN KEMUDIAN",
    caption: "FASILITAS BAWAH TANAH · LABORATORIUM",
    color: "linear-gradient(180deg,#172129 0%,#35414a 55%,#829091 100%)",
    lines: [
      ["NARASI", "Waktu di dalam laboratorium tidak memiliki arti. Tidak ada siang atau malam, hanya cahaya lampu putih yang menyilaukan dan suara mesin yang berdengung tanpa henti."],
      ["NARASI", "Musim demi musim berganti. Dari ratusan subjek yang dibawa masuk bersama Lucien, satu per satu gagal bertahan. Ruangan-ruangan yang semula penuh dengan suara langkah dan bisikan ketakutan perlahan berubah sunyi."],
      ["NARASI", "Pada akhirnya, hanya tersisa satu nama di layar monitor utama."],
      ["MONITOR", "LUCIEN VAN LEONHART", "center"],
      ["ILMUWAN", "“Tubuh manusia biasa terlalu rapuh untuk menandingi sihir ras lain. Jika kita ingin dia bertahan hidup setelah perang ini berakhir, dia tidak boleh terlihat seperti kita.”"],
      ["NARASI", "Mereka mengubah segalanya. Struktur tubuhnya dimodifikasi habis-habisan hingga melampaui batas manusia. Sebagai sentuhan terakhir, para ilmuwan sengaja memberinya ciri fisik ras yang paling ditakuti di garis depan—sepasang tanduk hitam melengkung—agar identitas aslinya tersembunyi dengan sempurna."],
      ["NARASI", "Jika manusia kalah, ia akan hidup menyamar di antara musuh.", "center"],
    ],
  },
  {
    title: "Harga seorang penyelamat",
    eyebrow: "PROLOG · AKHIR",
    caption: "KAPSUL KACA · KESADARAN MEMUDAR",
    color: "linear-gradient(180deg,#111923 0%,#252d38 54%,#786f75 100%)",
    lines: [
      ["NARASI", "Di dalam kapsul kaca, kesadaran Lucien mulai memudar. Ingatannya tentang wajah ayah dan ibunya, tentang suara tawa di rumah, tentang nama keluarganya sendiri—semuanya perlahan terkikis, digantikan oleh kekosongan yang tenang."],
      ["NARASI", "Hal terakhir yang tertangkap oleh telinganya sebelum kegelapan menelannya sepenuhnya adalah sebuah bisikan pelan dari balik kaca:", "center"],
      ["SUARA DI BALIK KACA", "“Jadilah penyelamat kami... hancurkan mereka semua.”", "final"],
    ],
  },
  {
    title: "Dua Ratus Tahun Kemudian",
    eyebrow: "RERUNTUHAN DUNIA MANUSIA",
    caption: "KAPSUL TERBUKA · AWAL HIDUP BARU",
    color: "linear-gradient(180deg,#121b22 0%,#27323a 48%,#5d676a 100%)",
    lines: [
      ["NARASI", "Dua ratus tahun berlalu.", "center"],
      ["NARASI", "Angin berembus pelan membawa aroma tanah basah dan dedaunan liar di atas reruntuhan kota manusia yang telah punah.", "center"],
      ["NARASI", "Di dalam sisa-sisa fasilitas baja yang runtuh, sebuah kapsul kaca yang retak akhirnya terbuka.", "center"],
      ["NARASI", "Seorang pemuda dengan sepasang tanduk hitam melangkah keluar tanpa ingatan sedikit pun tentang siapa dirinya.", "center"],
      ["NARASI", "Karena penampilannya menyerupai ras iblis, ia ditemukan, dirawat, dan tumbuh bersama mereka di Bumi yang kini sepenuhnya dikuasai makhluk fantasi.", "center"],
      ["NARASI", "— AKHIR PROLOG —", "center"],
    ],
  },
];

const branchScenes = {
  help: {
    title: "Arthur Melindungi Clara",
    eyebrow: "PILIHAN ARTHUR · MENOLONG CLARA",
    caption: "SEBUAH KELUARGA TERPISAH",
    imagesByLine: [
      "assets/illustrations/arthur-melindungi-lucien.png",
      "assets/illustrations/clara-memeluk-lucien.png",
      "assets/illustrations/clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Arthur menerjang ke arah Clara, berusaha menariknya dari cengkeraman para prajurit. Pukulan menghantamnya sebelum ia sempat mendekat."],
      ["NARASI", "Arthur terus mencoba bangkit, tetapi para tentara memukulinya hingga akhirnya ia jatuh pingsan di lantai."],
      ["NARASI", "Clara masih ditahan, namun ia dan Arthur dibiarkan hidup. Arthur terbaring pingsan; sang komandan memberi perintah agar Lucien dibawa ke fasilitas."],
    ],
  },
  attack: {
    title: "Perlawanan Arthur",
    eyebrow: "PILIHAN ARTHUR · MELAWAN PARA TENTARA",
    caption: "DEKRIT DARURAT · HUKUMAN MATI",
    imagesByLine: [
      "assets/illustrations/arthur-melindungi-lucien.png",
      "assets/illustrations/komandan-di-ambang-pintu.png",
      "assets/illustrations/clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Arthur menerjang para prajurit. Dalam kekacauan itu, ia menumbangkan dua orang dan merebut senjata mereka."],
      ["NARASI", "Saat Arthur berlari menuju Clara untuk melindunginya, sang komandan mengangkat tangan memberi aba-aba."],
      ["KOMANDAN", "“Tembak! Mereka pengkhianat. Hukum mati!”"],
      ["NARASI", "Suara tembakan memecah ruangan. Arthur dan Clara tumbang, dihukum mati atas perlawanan mereka. Sang komandan memerintahkan pasukannya membawa Lucien ke fasilitas."],
    ],
  },
};

const chapter1Scenes = [
  {
    title: "Akademi Perdamaian",
    eyebrow: "DUA ABAD SETELAH KEJATUHAN MANUSIA",
    caption: "AKADEMI SIHIR · HARI PERTAMA",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [
      ["NARASI", "Dua abad setelah kejatuhan umat manusia, dunia tidak lagi dipenuhi asap perang."],
      ["NARASI", "Elf, Dwarf, Beastkin, dan Demon mendirikan sebuah Akademi Sihir bersama untuk menjaga perdamaian."],
      ["NARASI", "Para siswa dilatih dalam pertarungan, pengetahuan, dan sihir sebelum dikirim menjelajahi wilayah Bumi yang belum tersentuh."],
      ["NARASI", "Lucien memulai hidupnya seorang diri di asrama akademi."],
      ["NARASI", "Kecerdasannya melampaui rata-rata, tetapi darahnya bukan darah iblis murni. Kekuatan sihirnya jauh lebih kecil daripada siswa Demon lainnya."],
      ["NARASI", "Tubuhnya memiliki kemampuan kecil untuk beradaptasi dengan lingkungan dan mempelajari beragam kemampuan, tetapi ia tetap tak mudah melampaui mereka yang terlahir dengan bakat khusus."],
      ["NARASI", "Tak butuh waktu lama sampai ejekan mengikuti namanya: iblis terlemah di akademi."],
      ["NARASI", "Di tengah kerumunan yang menertawakannya, tiga siswa melangkah mendekat."],
      ["NARASI", "Akihiro berasal dari ras iblis, Reina dari ras putri es, dan Luna dari ras elf."],
      ["AKIHIRO", "“Kekuatan mana bukan satu-satunya cara bertahan. Jangan biarkan mereka menentukan nilaimu.”"],
      ["REINA", "“Kalau mereka cuma melihat kelemahanmu, biarkan kami melihat sisanya.”"],
      ["LUNA", "“Kami sedang mencari rekan untuk tim ekspedisi. Kau mau bergabung dengan kami?”"],
      ["NARASI", "Akihiro, Reina, dan Luna menunggu jawaban Lucien."],
    ],
  },
  {
    title: "Tawaran Rekan",
    eyebrow: "PILIHAN LUCIEN",
    caption: "IKATAN PERTAMA",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [["PILIHAN", "Bagaimana Lucien menanggapi tawaran mereka?", "choice"]],
  },
];

const chapter1Routes = {
  accept: {
    title: "Sebuah Tim Baru",
    eyebrow: "LUCIEN MENERIMA TAWARAN",
    caption: "AWAL PERSAHABATAN",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [
      ["LUCIEN", "“Kalau kalian sungguh tidak keberatan, aku bersedia mencoba.”"],
      ["NARASI", "Akihiro tersenyum lebar. Reina mengangguk kecil, sementara Luna menyambut Lucien dengan lega."],
      ["NARASI", "Untuk pertama kalinya, Lucien memiliki rekan yang memilih berdiri di sisinya. Ikatan mereka mulai tumbuh."],
      ["NARASI", "— AKHIR PRATINJAU BAB 1 —", "center"],
    ],
  },
  distance: {
    title: "Jarak yang Terjaga",
    eyebrow: "LUCIEN MEMILIH SENDIRI",
    caption: "TAWARAN YANG TETAP TERBUKA",
    color: "linear-gradient(180deg,#18212a 0%,#303942 48%,#62686a 100%)",
    lines: [
      ["LUCIEN", "“Terima kasih. Untuk sekarang, aku lebih nyaman mengandalkan diriku sendiri.”"],
      ["NARASI", "Akihiro tak memaksanya. Reina menerima keputusan itu, dan Luna berkata bahwa tawaran mereka tetap terbuka."],
      ["NARASI", "Lucien kembali melangkah seorang diri. Hari itu, ia belum tahu apakah jarak tersebut akan melindunginya atau justru membuatnya kesepian."],
      ["NARASI", "— AKHIR PRATINJAU BAB 1 —", "center"],
    ],
  },
};

window.AshenSceneData = { baseScenes, branchScenes, chapter1Scenes, chapter1Routes };
})();

