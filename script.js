console.log("Website Portofolio Fidela berhasil dimuat dengan baik!");

// Logika Layar Opening (Slide ke atas otomatis setelah 3 detik atau saat diklik)
const openingScreen = document.getElementById("openingScreen");

if (openingScreen) {
    const tutupOpening = () => {
        openingScreen.classList.add("slide-up");
        setTimeout(() => {
            openingScreen.style.display = "none";
        }, 900);
    };

    // Otomatis slide ke atas setelah 3 detik (3000 ms)
    window.addEventListener("load", () => {
        setTimeout(tutupOpening, 3000);
    });

    // Kalau layar opening diklik langsung masuk
    openingScreen.addEventListener("click", tutupOpening);
}

// Logika Tombol Musik Latar (Play / Pause)
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

if (bgMusic && musicToggle) {
    bgMusic.volume = 0.35; // Volume lembut biar nyaman di telinga

    musicToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play()
                .then(() => {
                    musicToggle.classList.add("playing");
                    musicToggle.setAttribute("aria-pressed", "true");
                    musicIcon.textContent = "❚❚";
                    musicLabel.textContent = "Jeda";
                })
                .catch((err) => {
                    console.warn("Gagal memutar audio. Pastikan file audio/bgm.mp3 tersedia:", err);
                });
        } else {
            bgMusic.pause();
            musicToggle.classList.remove("playing");
            musicToggle.setAttribute("aria-pressed", "false");
            musicIcon.textContent = "♫";
            musicLabel.textContent = "Musik";
        }
    });
}

// Data Rangkuman Lengkap 4 Materi PARTISI I & II
const materiPartisi = [
    {
        badge: "PARTISI I • Materi 01",
        title: "Mengenal HMSI, Makna Kaderisasi, dan Dinamika Organisasi",
        speaker: "by: Nabil Nur Fauzan & Syukri Mar-Am",
        summary: `HMSI (Himpunan Mahasiswa Sistem Informasi) lahir pada 23 Juli 2016 (dengan catatan linimasa/periode hingga 22 September). HMSI hadir sebagai ruang yang komunikatif dan akomodatif untuk menghubungkan sisi akademik dan non-akademik—mulai dari berbagi informasi lomba hingga mewadahi berbagai kegiatan mahasiswa. Tujuannya adalah bertakwa kepada Tuhan Yang Maha Esa sekaligus mengembangkan daya kemahasiswaan, mendorong mahasiswa Sistem Informasi FMIPA agar kreatif, inovatif, dan adaptif. Strukturnya ditopang oleh Badan Pengurus (Ketua, Wakil Ketua, Sekretaris, Bendahara), Departemen, Sekum, Kebijakan, dan Staf/Divisi.

Kaderisasi mahasiswa S1 Sistem Informasi bukan sekadar formalitas untuk menjadi bagian dari keluarga besar, melainkan proses bertumbuh, mencari arah dan orientasi, serta menjaga nilai bersama berlandaskan Pedoman FMIPA Untan, Pedoman HIMSI, dan Gerbang PARTISI. Alurnya berlangsung bertahap mulai dari orientasi, pembinaan, evaluasi, hingga pengukuhan, dengan menanamkan integritas, ketangguhan, dan sikap solutif—termasuk membiasakan urusan administrasi jurusan dan menyiapkan portofolio sejak awal.

Keseimbangan antara akademik dan organisasi juga dibahas melalui berbagai pengalaman seperti Ultimus CIS 2026, Staff Mika 2025/2026, Web Development SE, keikutsertaan dalam proyek/lomba, serta gambaran karier praktisi seperti Data Analyst dan Marketing & Communication Intern.`,
        reflection: "Proses, lomba, maupun karya yang kita jalani akan terlihat oleh lingkungan sekitar, dan kuliah serta organisasi dapat saling menguatkan ketika dijalani dengan sadar. Bagi saya, ini menjadi pengingat untuk aktif berproses sejak awal kuliah, merapikan dokumentasi karya/portofolio, serta menjaga keseimbangan antara tanggung jawab akademik dan kegiatan kemahasiswaan."
    },
    {
        badge: "PARTISI I • Materi 02",
        title: "Sistem Informasi dan Budaya Kampus",
        speaker: "by: Devi Gusmita, S.Kom., M.Kom.",
        summary: `Sistem Informasi tidak hanya berkutat pada teknologi atau penulisan kode program, melainkan berada di persimpangan antara Teknologi, Manajemen, dan Bisnis. Bidang ini memadukan manusia, data, teknologi, dan prosedur agar data dapat diolah menjadi informasi yang mendukung pengambilan keputusan. Di dalam rumpun ilmu informatika, Sistem Informasi menjembatani perangkat keras/mesin dengan organisasi dan manusia, dengan cakupan pembelajaran mulai dari fondasi teknologi, analisis dan perancangan sistem, manajemen serta tata kelola, bisnis digital, hingga data dan kecerdasan.

Selain aspek teknis, pemahaman dan penerapan budaya kampus menjadi bagian penting dari kedewasaan mahasiswa. Menyampaikan gagasan dengan etika, sopan santun, tanggung jawab sebagai akademisi, serta memperhatikan waktu komunikasi—seperti menghargai jam kerja—merupakan fondasi sikap yang perlu dijaga di lingkungan kampus.`,
        reflection: "Memahami posisi Sistem Informasi yang menjembatani teknologi, manajemen, dan bisnis membantu saya melihat peran keilmuan ini secara lebih menyeluruh. Di samping mengasah kemampuan teknis dan analisis sistem, menjaga etika komunikasi, adab, serta ketepatan waktu saat berinteraksi dengan dosen dan civitas akademika adalah bekal penting untuk bertumbuh secara profesional."
    },
    {
        badge: "PARTISI II • Materi 03",
        title: "Public Speaking Skill",
        speaker: "by: Irwansyah, S.Sos., CPSP",
        summary: `Public speaking adalah teknik memengaruhi pendengar di depan umum agar pesan tersampaikan dan diterima dengan baik, bukan sekadar berbicara lancar di depan banyak orang. Persiapan sebelum tampil sangat penting agar tidak mudah blank atau grogi berlebihan—salah satunya dengan berlatih di depan kaca sambil memperhatikan cara bicara, mimik muka, dan kenyamanan penyampaian. Saat maju ke depan, langkah, jeda sejenak, penampilan rapi, dan tata bahasa terstruktur turut membentuk kesan pertama.

Beberapa detail teknis yang ditekankan meliputi:
- Cara memegang mic: Posisi pas dan stabil, tidak terlalu jauh hingga suara hilang atau terlalu dekat hingga suara pecah/napas terdengar, tidak menutup kepala mic agar suara tetap bersih, serta diposisikan di bawah wajah agar mimik wajah tidak tertutupi.
- Ekspresi dan kontak mata: Ekspresi wajah yang hidup dan wajar membuat penyampaian lebih terbuka dan meyakinkan, diiringi kontak mata ke audiens agar terasa seperti dialog dua arah.
- Gesture: Gerakan tangan dan tubuh yang natural dan terukur membantu menegaskan poin utama sekaligus membuat audiens lebih nyaman dan percaya.`,
        reflection: "Teknik dasar seperti latihan di depan kaca, mengatur jeda, menjaga kontak mata, dan menggunakan gesture yang terukur membuat public speaking terasa lebih terstruktur dan bisa dilatih bertahap. Hal ini sangat relevan untuk melatih rasa percaya diri saya saat presentasi kelas, diskusi kelompok, maupun berbicara di forum organisasi."
    },
    {
        badge: "PARTISI II • Materi 04",
        title: "Psikologi",
        speaker: "by: Fitri",
        summary: `Peralihan dari SMA ke perkuliahan membawa perubahan signifikan—mulai dari budaya belajar, kemandirian yang lebih besar, hingga tekanan akademik dan sosial—yang dapat memengaruhi kondisi mental mahasiswa. Menjaga kesehatan psikologis diperlukan agar proses studi berjalan lebih seimbang.

Salah satu metode refleksi diri yang diperkenalkan adalah menuliskan pengalaman dan perasaan melalui Kompas Jiwa yang memuat lima komponen:
- Titik Balik: Peristiwa atau pengalaman penting yang mendorong perubahan cara pandang atau keputusan.
- Modal Awal: Bekal yang sudah dimiliki sejak awal berupa nilai, dukungan lingkungan, maupun pengalaman sebelumnya.
- Celah Pertumbuhan: Aspek yang masih perlu diperbaiki dan dikembangkan untuk meningkatkan kualitas diri.
- Potensi Diri: Kemampuan atau kekuatan dalam diri yang perlu digali dan dimanfaatkan secara optimal.
- Arah Hidup: Tujuan atau arah yang ingin dituju ke depan secara lebih sadar.`,
        reflection: "Di masa awal kuliah yang sering memunculkan rasa kurang percaya diri atau kecenderungan membandingkan diri dengan orang lain, metode Kompas Jiwa membantu saya melakukan evaluasi diri secara lebih jernih dan terarah. Dengan mengenali modal awal, celah pertumbuhan, dan potensi diri, saya bisa menyusun langkah belajar dan pengembangan diri tanpa terjebak membandingkan proses dengan orang lain."
    }
];

// Logika Buka & Tutup Pop-up Modal
const modal = document.getElementById("materiModal");
const closeModalBtn = document.getElementById("closeModal");
const readButtons = document.querySelectorAll(".btn-read");

const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSpeaker = document.getElementById("modalSpeaker");
const modalSummary = document.getElementById("modalSummary");
const modalReflection = document.getElementById("modalReflection");

readButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const index = button.getAttribute("data-materi");
        const data = materiPartisi[index];

        if (data) {
            modalBadge.textContent = data.badge;
            modalTitle.textContent = data.title;
            modalSpeaker.textContent = data.speaker;
            modalSummary.textContent = data.summary;
            modalReflection.textContent = data.reflection;

            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");
        }
    });
});

function tutupModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", tutupModal);

// Tutup modal saat klik area gelap di luar kotak
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        tutupModal();
    }
});

// Tutup modal saat tekan tombol Esc di keyboard
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
        tutupModal();
    }
});