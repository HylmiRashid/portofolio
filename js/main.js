const projects = [
  {
    id: 'hotspot-s2c',
    category: 'it',
    image: 'projek1.jpg',
    title: 'Tampilan Hotspot Mikrotik',
    summary: 'Tampilan halaman hotspot MikroTik berbasis JavaScript untuk lomba S2C.',
    description: 'Ini adalah tampilan hotspot untuk mikrotik yang saya gunakan untuk lomba S2C tahun 2025. Tampilan ini akan muncul saat user mengakses hotspot mikrotik dan akan menampilkan halaman login hotspot mikrotik yang telah saya buat. Saya membuat tampilan ini dengan menggunakan HTML, CSS, dan JavaScript. Saya juga menambahkan fitur-fitur tambahan seperti animasi, waktu terupdate, dan musik.'
  },
  {
    id: 'tebak-kata',
    category: 'it',
    image: 'projek2.jpg',
    title: 'Tebak Kata Multiplayer',
    summary: 'Game tebak kata untuk dua pemain yang bermain secara bergantian.',
    description: 'Game tebak kata yang dapat dimainkan oleh dua orang, yang dimana kedua player bergantian menebak kata yang benar. Masing-masing Player diberikan 4 kesempatan untuk menebak kata yang benar. Setiap huruf pada kotak akan ditandai dengan 3 wara yang memiliki arti masing-masing, yaitu hijau (berarti huruf tersebut dan peletakan huruf tersebut sudah benar), kuning(berarti huruf tersebut termasuk dalam kata yang harus ditebak namun posisi hurufnya masih salah), dan abu-abu (berarti huruf tersebut tidak terdapat dalam kata yang ditebak)',
    link: 'https://tebakalahylmi.vercel.app/',
    linkLabel: 'Mainkan game'
  },
  {
    id: 'stack-visualization',
    category: 'it',
    image: 'projek3.jpg',
    title: 'Stack Visualization',
    summary: 'Website interaktif untuk memvisualisasikan cara kerja dan operasi stack.',
    description: 'Website ini merupakan website yang dibuat oleh saya dan tim saya. Kegunaan dari website ini adalah untuk memvisualisasikan cara kerja dan operasi stack dalam struktur data. Website ini dibuat dengan menggunakan HTML, CSS, dan JavaScript. Website ini juga dilengkapi dengan fitur-fitur tambahan seperti animasi stack, jenis-jenis operasi stack, dan juga history dari operasi stack yang telah dilakukan',
    link: 'https://stack-mocha-three.vercel.app',
    linkLabel: 'Lihat website'
  },
  {
    id: 'revamp-sippm',
    category: 'it',
    image: 'projek4.jpg',
    title: 'Revamp (Perombakan) Website SIPPM',
    summary: 'Pembaruan tampilan, logika, dan fitur website administrasi SIPPM Pradita.',
    description: 'SIPPM Pradita adalah website yang dikelola oleh LPPM Pradita yang digunakan para dosen Pradita untuk mengelola administrasi kegiatan penelitian dan Pengabdian Kepada Masyarakat (PKM). Merombak dan memperbarui tampilan serta struktur logika website SIPPM, menambahkan fitur-fitur baru yang lebih kompleks dan pembuatan API supaya data pada SIPPM bisa ditampilkan di website LPPM',
    link: 'https://sippm.pradita.ac.id',
    linkLabel: 'Lihat website'
  },
  {
    id: 'find-the-thing',
    category: 'it',
    image: 'projek5.jpg',
    title: 'Find The Thing Answer System',
    summary: 'Website untuk mengumpulkan jawaban dan menghitung skor permainan Find The Thing.',
    description: 'Find The Thing Answer System adalah web yang dirancang untuk memasukan jawaban dari games Find The Thing serta perhitungan skor dari games find the thing yang dimana game ini merupakan salah satu game pada PKKMB Prodi Informatika Universitas Pradita',
    link: 'https://find-the-thing-web-ti.vercel.app/',
    linkLabel: 'Lihat website'
  },
  {
    id: 'proposal-pancasila',
    category: 'pancasila',
    image: 'proposal.jpg',
    title: 'Proposal Pancasila',
    summary: 'Proposal pengkajian konflik pembangunan GBI Perpul Karawaci.',
    description: `Proposal ini berisi latar belakang dari konflik pembangunan GBI Perpul Karawaci, tujuan pengkajian, rumusan masalah, manfaat pengkajian, landasan materi dan juga metode pelaksanaan dari pengkajian konflik pembangunan GBI Perpul Karawaci. Informasi yang kami dapatkan berasal dari tokoh agama dan tanggapan mahasiswa terhadap konflik pembangunan GBI Perpul Karawaci. Di dalam pembuatan proposal saya berkontibusi dalam perancangan awal proposal (sebelum diperbaiki oleh teman saya) dan saya juga berkontribusi memasukan proposal ke dalam blog.`,
    link: 'https://docs.google.com/document/d/1wBamyIJzXrlShOMiavCJApSNmNw1ip5XBQRCkogcZfA/edit?usp=sharing',
    linkLabel: 'Lihat proposal'
  },
  {
    id: 'podcast-toleransi',
    category: 'pancasila',
    image: 'podcast.jpg',
    title: 'Podcast Merajut Toleransi',
    summary: 'Diskusi tentang konflik pembangunan GBI Perpul Karawaci bersama tokoh agama dan mahasiswa.',
    description: `Podcast ini berisi tanggapan dari tokoh agama dan mahasiswa Pradita University terhadap konflik pembangunan GBI Perpul Karawaci, yang dimana informasi yang didapatkan berasal dari interview tokoh agama yaitu Dr. Djoys Rantung M.Th., mahasiswa Pradita University dan juga kuisioner yang kemudian kami simpulkan ketiga sumber informasi tersebut di dalam podcast diskusi kami. Kontribusi saya dalam pembuatan podcast ini adalah mewawancarai tokoh agama yaitu Dr. Djoys Rantung M.Th. dan salah satu mahasiswa Pradita University yaitu Childa Fatrizia Nur Sopalatu, serta saya juga berkontribusi mengupload video podcast ke YouTube dan memasukan video podcast ke dalam blog.`,
    link: 'https://youtu.be/hIcgGKFJo10?si=ORB-8rZHhIdsbN8P',
    linkLabel: 'Tonton podcast'
  },
  {
    id: 'videografis-toleransi',
    category: 'pancasila',
    image: 'videografis.jpg',
    title: 'Videografis',
    summary: 'Videografis merajut toleransi untuk membangun empati dan menghargai toleransi dalam kehidupan bermasyarakat.',
    description: `videografis ini menekankan bahwa konflik GBI Perpul Karawaci berakar pada krisis empati dan prasangka masyarakat yang sering kali mengalahkan aturan perizinan. Sesuai dengan sila kedua Pancasila, videografis ini mengajak kita untuk berhenti mendominasi hak orang lain dan mulai mempraktikkan toleransi nyata dengan menghargai martabat setiap manusia tanpa memandang agamanya. Kontribusi saya dalam pembuatan Videografis adalah sebagai pengisi suara dari Videografis tersebut dan saya juga berkontribusi memasukan videografis ke blog.`,
    link: 'https://youtu.be/xIyP4EtmoZE?si=gXikx0kvHYuOoYWb',
    linkLabel: 'Tonton videografis'
  },
  {
    id: 'kuisioner-toleransi',
    category: 'pancasila',
    image: 'kuisioner.jpg',
    title: 'Kuisioner',
    summary: 'Kuisioner skala Likert tentang personalitas dan konflik pembangunan GBI Perpul Karawaci.',
    description: 'Kuisioner ini berisi pernyataan-pernyataan terkait personalitas dan konflik pembangunan GBI Perpul Karawaci. Kuisioner ini menggunakan skala likert untuk mengetahui setuju atau tidaknya mahasiswa Pradita University terhadap pernyataan-pernyataan tersebut. Kontribusi saya dalam pembuatan kuisioner adalah memasukan pernyataan-pernyataan yang sebelumnya telah dibuat oleh teman saya ke dalam kuisioner, menyebarkan form kuisioner ke grup-grup WhatsApp Mahasiswa Pradita University dan saya juga berkontribusi memasukan link kuisioner ke dalam blog.',
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSeLWDQo7c3LsHGSkYXt5WiLQSJ3yFkO_HbHR1qQ3JR01pL0kQ/viewform?usp=sharing&ouid=117140806205682756233',
    linkLabel: 'Isi kuisioner'
  },
  {
    id: 'laporan-analisis',
    category: 'pancasila',
    image: 'laporan.jpg',
    title: 'Laporan Analisis',
    summary: 'Analisis konflik GBI Perpul Karawaci melalui perspektif sila kedua Pancasila.',
    description: 'Laporan ini menganalisis konflik pembangunan GBI Perpul Karawaci melalui sila kedua Pancasila, dengan menyimpulkan bahwa akar permasalahan bukan sekadar urusan administrasi, melainkan adanya krisis empati, rendahnya literasi toleransi, serta pengaruh negatif algoritma media sosial dan fanatisme kelompok laporan ini mengajak masyarakat dan mahasiswa untuk tidak hanya menjadikan toleransi sebagai slogan atau teori, tetapi mempraktikkannya melalui tindakan nyata dan dialog yang sehat guna memanusiakan sesama di tengah kemajemukan Indonesia. Kontribusi saya dalam pembuatan Laporan Analisis adalah memasukan projek-projek pancasila sebelumnya seperti proposal, podcast, videografis dan kuisioner ke NotebookLM lalu saya melakukan prompting untuk pembuatan laporan analisis tersebut dan saya juga memasukan laporan analisis ke dalam blog.',
    link: 'https://pancasilakelompok.blogspot.com/2026/05/laporan-analisis.html',
    linkLabel: 'Baca laporan'
  },
  {
    id: 'proposal-kewarganegaraan',
    category: 'kewarganegaraan',
    image: 'kewarganegaraan1.jpg',
    title: 'Proposal Kewarganegaraan',
    summary: 'Proposal pengkajian konflik pendirian rumah ibadah GBI Gerendeng Pulo yang berisi perencanaan pengkajian konflik peendirian rumah Ibadah.',
    description: 'Proposal Kewarganegaraan berisi tentang latar belakang dari konflik pendirian rumah ibadah GBI Gerendeng Pulo, rumusan masalah dan tujuan kelompok saya dalam mengkaji konflik ini, selain itu proposal ini juga berisi cara pengumpulan data serta perancangan untuk tahap selanjutnya dalam projek kewarganegaraan. Di dalam proposal ini saya berkontribusi dalam penyusunan proposal awal sebelum diperbaiki secara bersama-sama',
    link: 'https://kewarganegaraannklmpk3.blogspot.com/2026/09/proposal-kewarganegaraan-kelompok-3.html',
    linkLabel: 'Baca proposal'
  },
  {
    id: 'podcast-kewarganegaraan',
    category: 'kewarganegaraan',
    image: 'kewarganegaraan2.jpg',
    title: 'Podcast Kewarganegaraan',
    summary: 'Podcast ini berisi persepsi tokoh agama dari GBI Gerendeng Pulo yaitu Pendeta Melky dan tokoh hukum yaitu Bu Cicilia Ri Sapta Wahyu Widyawati, S.H., M.Kn. terhadap konflik pendirian rumah ibadah GBI Gerendeng Pulo',
    description: 'Sebagai interviewer dalam proyek podcast ini, saya memandu wawancara dan diskusi mendalam mengenai polemik perizinan tempat ibadah GBI Gerendeng Pulo. Podcast ini membedah persepsi tokoh agama dan hukum terkait perbedaan antara penggunaan ruko untuk kegiatan beribadah dan pembangunan gedung gereja baru menurut SKB 2 Menteri, sekaligus menegaskan jaminan Pasal 29 UUD 1945 serta kewajiban Pemda dalam memfasilitasi lokasi ibadah sementara.',
    link: 'https://youtu.be/X_RomNJGOLc?si=7jw8Ar2ucu5HmWho',
    linkLabel: 'Tonton podcast'
  },
  {
    id: 'videografis-kewarganegaraan',
    category: 'kewarganegaraan',
    image: 'kewarganegaraan3.jpg',
    title: 'Videografis Kewarganegaraan',
    summary: 'Karya videografis ini mengangkat dinamika hukum dan sosial terkait peristiwa penolakan ibadah jemaat gereja di sebuah ruko komersial di Karawaci',
    description: 'Karya videografis ini mengangkat dinamika hukum dan sosial terkait peristiwa penolakan ibadah jemaat gereja di sebuah ruko komersial di Karawaci. Melalui pendekatan naratif edukatif, proyek ini merangkum kronologi kejadian, pertentangan klaim perizinan antara warga dan pihak gereja, serta pengamanan oleh aparat kepolisian. Karya ini membedah aturan teknis pendirian tempat ibadah sekaligus mengedukasi audiens mengenai fungsi fasilitasi Pemerintah Daerah dan FKUB dalam menjaga toleransi antarumat beragama. Di dalam Videografis ini saya berperan sebagai Pengisi Suara',
    link: 'https://youtu.be/kGznEd5aLOc?si=X8LVTS8jBjqSFMzL',
    linkLabel: 'Tonton videografis'
  },
  {
    id: 'laporan-kewarganegaraan',
    category: 'kewarganegaraan',
    image: 'kewarganegaraan4.jpg',
    title: 'Laporan Kewarganegaraan',
    summary: 'Laporan studi kasus ini mengintegrasikan data riset multimoda mencakup wawancara mendalam podcast bersama praktisi hukum dan pengurus gereja, dokumentasi videografis, serta studi regulasi',
    description: 'Laporan studi kasus ini mengintegrasikan data riset multimoda mencakup wawancara mendalam podcast bersama praktisi hukum dan pengurus gereja, dokumentasi videografis, serta studi regulasi. Kajian ini menelaah secara kritis dinamika perizinan ruko ibadah sementara, mengidentifikasi indikasi maladministrasi pelayanan publik oleh pemerintah daerah, serta menyoroti pentingnya perlindungan konstitusional bagi kelompok minoritas dari tekanan mobilisasi massa (mobocracy).',
    link: 'https://kewarganegaraannklmpk3.blogspot.com/2026/12/laporan-kewarganegaraan_01167349898.html?m=1',
    linkLabel: 'Baca laporan'
  }
];

const citizenshipBlogUrl = 'https://kewarganegaraannklmpk3.blogspot.com/?m=1';

const certificates = [
  {
    id: 'smart-student-2024',
    image: 'sertifikat1.jpg',
    title: 'Juara 1 Smart Student Competition 2024',
    category: 'Tingkat Sekolah · 2024',
    description: 'Meraih Juara 1 pada Lomba Konfigurasi Jaringan Komputer melalui Router Tenda dalam kegiatan Smart Student Competition (S2C). Smart Student Competition adalah kompetisi sejurusan di SMKS Binong Permai yang diikuti oleh semua siswa SMKS Binong Permai yang memperlombakan keahlian pada setiap jurusannya. Kompetisi ini diselenggarakan oleh SMKS Binong Permai pada 22–26 Januari 2024. Di dalam lomba konfigurasi jaringan Router Tenda ini saya membuat sebuah jaringan hotspot melalui router tenda agar hotspot tersebut dapat diakses dengan orang lain'
  },
  {
    id: 'eduversal-math-2024',
    image: 'sertifikat2.jpg',
    title: 'Finalis Eduversal Math Competition 2024',
    category: 'Tingkat Nasional · 2024',
    description: 'Sertifikat ini diberikan atas pencapaian saya yang berhasil memasuki partai final dalam Eduversal Math Competition (EMC). Eduversal Math Competition (EMC) adalah adalah kompetisi matematika tahunan berskala nasional di Indonesia untuk siswa kelas 4 SD hingga 12 SMA yang diselenggarakan oleh Eduversal Foundation. Kompetisi ini menggunakan sistem pemeringkatan per kelas, sudah terkurasi oleh Pusat Prestasi Nasional (Puspresnas), dan berlangsung sejak tahun 2019. Eduversal Math Competition 2024 ini diselenggarakan pada 26 Oktober 2024.'
  },
  {
    id: 'smart-student-2025',
    image: 'sertifikat3.jpg',
    title: 'Juara 3 Smart Student Competition 2025',
    category: 'Tingkat Sekolah · 2025',
    description: 'Meraih Juara 3 dalam Lomba Konfigurasi Jaringan Mikrotik pada Smart Student Competition (S2C) yang diselenggarakan di SMKS Binong Permai. Lomba ini diselenggarakan pada 24 januari 2025.Smart Student Competition adalah kompetisi sejurusan di SMKS Binong Permai yang diikuti oleh semua siswa SMKS Binong Permai yang memperlombakan keahlian pada setiap jurusannya. Di dalam lomba ini saya membuat jaringan hotspot melalui mikrotik, membuat tampilan daro hotspot tersebut dan memblok sebuah IP website supaya tidak dapat diakses dengan jaringan tersebut.'
  },
  {
    id: 'hacktiv8-ai-2026',
    image: 'sertifikat4.jpg',
    title: 'Pelatihan AI Productivity and AI API Integration for Developers',
    category: 'Tingkat Nasional · 2026',
    description: 'Menyelesaikan program Maju Bareng AI bersama Hacktiv8 Indonesia dengan materi AI Productivity and AI API Integration for Developers. Pelatihan berlangsung pada 5–14 Oktober 2026. Pelatihan AI Productivity and AI API Integration for Developers dari Hacktiv8 adalah kelas pelatihan yang melatih developer menggunakan AI tools untuk mempercepat alur kerja pengembangan sekaligus mengintegrasikan API AI seperti Gemini AI API ke dalam aplikasi'
  }
];

// ── SCROLL ANIMATION ──
const sections = document.querySelectorAll('.section');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  sections.forEach(section => observer.observe(section));
} else {
  sections.forEach(section => section.classList.add('visible'));
}

// ── AVATAR UPLOAD ──
const avatarInput = document.getElementById('avatarInput');
if (avatarInput) {
  avatarInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(loadEvent) {
      document.getElementById('avatarImg').src = loadEvent.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ── PROJECT FILTER AND CARDS ──
const projectGrid = document.getElementById('projectGrid');
const projectEmpty = document.getElementById('projectEmpty');

function renderProjects(category) {
  if (!projectGrid) return;
  projectGrid.replaceChildren();

  const filteredProjects = projects.filter(project => project.category === category);
  filteredProjects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const preview = document.createElement('div');
    preview.className = 'project-preview';
    const image = document.createElement('img');
    image.src = project.image;
    image.alt = project.title;
    image.loading = 'lazy';
    addProjectImageFallback(image);
    preview.appendChild(image);

    const body = document.createElement('div');
    body.className = 'project-body';
    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;
    const summary = document.createElement('p');
    summary.className = 'project-desc';
    summary.textContent = project.summary;
    const detailLink = document.createElement('a');
    detailLink.className = 'project-detail-link';
    detailLink.href = `project-detail.html?id=${encodeURIComponent(project.id)}`;
    detailLink.textContent = 'Baca selengkapnya';

    body.append(title, summary, detailLink);
    if (project.category === 'kewarganegaraan') {
      const blogLink = document.createElement('a');
      blogLink.className = 'project-detail-link project-blog-link';
      blogLink.href = citizenshipBlogUrl;
      blogLink.target = '_blank';
      blogLink.rel = 'noopener noreferrer';
      blogLink.textContent = 'Lihat blog';
      body.appendChild(blogLink);
    }

    card.append(preview, body);
    projectGrid.appendChild(card);
  });

  if (projectEmpty) projectEmpty.hidden = filteredProjects.length > 0;
}

function addProjectImageFallback(image) {
  image.addEventListener('error', () => {
    const placeholder = document.createElement('div');
    placeholder.className = image.classList.contains('detail-image')
      ? 'detail-image-placeholder'
      : 'project-image-placeholder';
    placeholder.textContent = 'Foto belum tersedia';
    image.replaceWith(placeholder);
  }, { once: true });
}

document.querySelectorAll('.project-filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.project-filter').forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    renderProjects(button.dataset.category);
  });
});
if (projectGrid) renderProjects('it');

// ── PROJECT DETAIL PAGE ──
const detailContainer = document.getElementById('projectDetail');
if (detailContainer) {
  const projectId = new URLSearchParams(window.location.search).get('id');
  const project = projects.find(item => item.id === projectId);

  if (project) {
    document.title = `${project.title} | Portofolio`;
    const image = document.createElement('img');
    image.className = 'detail-image';
    image.src = project.image;
    image.alt = project.title;

    const category = document.createElement('p');
    category.className = 'detail-category';
    const categoryLabels = {
      it: 'Project IT',
      pancasila: 'Project Pancasila',
      kewarganegaraan: 'Project Kewarganegaraan'
    };
    category.textContent = categoryLabels[project.category];

    const title = document.createElement('h1');
    title.className = 'detail-title';
    title.textContent = project.title;
    const description = document.createElement('p');
    description.className = 'detail-description';
    description.textContent = project.description;
    addProjectImageFallback(image);

    detailContainer.append(image, category, title, description);
    if (project.link) {
      const link = document.createElement('a');
      link.className = 'detail-external-link';
      link.href = project.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = project.linkLabel;
      detailContainer.appendChild(link);
    }
    if (project.category === 'kewarganegaraan') {
      const blogLink = document.createElement('a');
      blogLink.className = 'detail-external-link project-blog-link';
      blogLink.href = citizenshipBlogUrl;
      blogLink.target = '_blank';
      blogLink.rel = 'noopener noreferrer';
      blogLink.textContent = 'Lihat blog Kewarganegaraan';
      detailContainer.appendChild(blogLink);
    }
  } else {
    const title = document.createElement('h1');
    title.className = 'detail-title';
    title.textContent = 'Projek tidak ditemukan';
    const message = document.createElement('p');
    message.className = 'detail-description';
    message.textContent = 'Projek yang kamu cari tidak tersedia.';
    detailContainer.append(title, message);
  }
}

// ── CERTIFICATE DETAIL PAGE ──
const certificateDetailContainer = document.getElementById('certificateDetail');
if (certificateDetailContainer) {
  const certificateId = new URLSearchParams(window.location.search).get('id');
  const certificate = certificates.find(item => item.id === certificateId);

  if (certificate) {
    document.title = `${certificate.title} | Portofolio`;

    const image = document.createElement('img');
    image.className = 'detail-image';
    image.src = certificate.image;
    image.alt = certificate.title;

    const imageLink = document.createElement('a');
    imageLink.className = 'detail-image-link';
    imageLink.href = certificate.image;
    imageLink.target = '_blank';
    imageLink.rel = 'noopener';
    imageLink.append(image);

    const category = document.createElement('p');
    category.className = 'detail-category';
    category.textContent = certificate.category;

    const title = document.createElement('h1');
    title.className = 'detail-title';
    title.textContent = certificate.title;

    const description = document.createElement('p');
    description.className = 'detail-description';
    description.textContent = certificate.description;

    addProjectImageFallback(image);
    certificateDetailContainer.append(imageLink, category, title, description);
  } else {
    const title = document.createElement('h1');
    title.className = 'detail-title';
    title.textContent = 'Sertifikat tidak ditemukan';
    const message = document.createElement('p');
    message.className = 'detail-description';
    message.textContent = 'Sertifikat yang kamu cari tidak tersedia.';
    certificateDetailContainer.append(title, message);
  }
}

// ── MODAL PREVIEW ──
function openModal(src) {
  document.getElementById('modalImg').src = src;
  document.getElementById('previewModal').classList.add('open');
}

function closeModal() {
  document.getElementById('previewModal').classList.remove('open');
  document.getElementById('modalImg').src = '';
}

const previewModal = document.getElementById('previewModal');
if (previewModal) {
  previewModal.addEventListener('click', function(event) {
    if (event.target === this) closeModal();
  });
}
