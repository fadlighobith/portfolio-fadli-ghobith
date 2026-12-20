/* ==========================================================================
   data.js — direktori sertifikat & proyek
   --------------------------------------------------------------------------
   Semua sertifikat dan proyek yang tampil di web disimpan DI SINI.
   Untuk menambah / mengubah, cukup edit file ini — index.html tidak perlu disentuh.

   TAMBAH SERTIFIKAT
     { title, description, image, category }
       image    : nama file di folder images/certificates/
       category : "java" | "web" | "competitions" | "others"
                  (harus sama dengan `id` di certificateCategories)

   TAMBAH PROYEK
     { title, description, image, techs }
       image : nama file di folder images/projects/
       techs : daftar kunci dari `techIcons` di bawah

   TAMBAH KATEGORI BARU
     tambahkan satu baris di certificateCategories, lalu pakai id-nya
     di field `category` sertifikat.
   ========================================================================== */

const PORTFOLIO_DATA = {

    paths: {
        certificates: "images/certificates/",
        projects: "images/projects/"
    },

    /* ---------- Kategori sertifikat (urutan = urutan tab) ---------- */
    certificateCategories: [
        { id: "all",          label: "All" },
        { id: "java",         label: "Java" },
        { id: "web",          label: "Web Development" },
        { id: "competitions", label: "Competitions" },
        { id: "others",       label: "Others" }
    ],

    /* Tab yang aktif saat web pertama kali dibuka */
    defaultCertificateCategory: "web",

    /* ---------- Ikon teknologi untuk kartu proyek ---------- */
    techIcons: {
        html:       { label: "HTML",       icon: "devicon-html5-plain" },
        css:        { label: "CSS",        icon: "devicon-css3-plain" },
        javascript: { label: "JavaScript", icon: "devicon-javascript-plain" },
        bootstrap:  { label: "Bootstrap",  icon: "devicon-bootstrap-plain" },
        php:        { label: "PHP",        icon: "devicon-php-plain" },
        mysql:      { label: "MySQL",      icon: "devicon-mysql-plain" },
        python:     { label: "Python",     icon: "devicon-python-plain" },
        java:       { label: "Java",       icon: "devicon-java-plain" }
    },

    /* ---------- Sertifikat ---------- */
    certificates: [
        {
            title: "Airlangga Competition 1",
            description: "Gold medalist in the English competition held by Airlangga University in 2023",
            image: "airlanggacompetition.jpeg",
            category: "competitions"
        },
        {
            title: "Laravel Framework Training",
            description: "Minarsih Laravel Framework Training Certificate",
            image: "minarsih.jpeg",
            category: "web"
        },
        {
            title: "Festika Jatim 2025",
            description: "3rd Place in the Festika Jatim 2025 competition, Python Application category",
            image: "festika.jpeg",
            category: "competitions"
        },
        {
            title: "Competency Testing Unit",
            description: "Frontend Web competency test",
            image: "ukk.jpeg",
            category: "web"
        },
        {
            title: "AI Learning",
            description: "Training on AI understanding from ASEAN",
            image: "aseanai.png",
            category: "others"
        },
        {
            title: "Construct Training",
            description: "Game development training using Construct JavaScript",
            image: "gamelab.png",
            category: "others"
        },
        {
            title: "Artificial Intelligence Literacy",
            description: "AI Literacy from Senopati Academy",
            image: "senopati.png",
            category: "others"
        },
        {
            title: "PHP Native Training",
            description: "PHP Native training certificate from Getskill",
            image: "phpgetskill.png",
            category: "web"
        },
        {
            title: "PHP Laravel Training",
            description: "Laravel Framework training certificate from Getskill",
            image: "laravelgetskill.png",
            category: "web"
        },
        {
            title: "GitHub Basics Tutorial",
            description: "GitHub basics tutorial certificate from Getskill",
            image: "githubgetskill.png",
            category: "others"
        },
        {
            title: "Mastering Public Speaking",
            description: "Mastering public speaking certificate from Getskill",
            image: "publicspeakinggetskill.png",
            category: "others"
        },
        {
            title: "Digital Mindset",
            description: "Digital mindset training by Komdigi",
            image: "digitalentmindset.png",
            category: "others"
        },
        {
            title: "Introduction to Financial Literacy",
            description: "Financial literacy introduction certificate from Dicoding",
            image: "dicoding-financial.png",
            category: "others"
        },
        {
            title: "Fundamentals of Web Programming",
            description: "Basic web programming training course from Dicoding",
            image: "dicoding-dasar-web.png",
            category: "web"
        },
        {
            title: "JavaScript Programming Fundamentals",
            description: "Learn basic JavaScript programming from a Dicoding course",
            image: "dicoding-javascript.png",
            category: "web"
        },
        {
            title: "Web Frontend for Beginners",
            description: "Learn to develop frontend web applications through a Dicoding course",
            image: "dicoding-frontend.png",
            category: "web"
        }
    ],

    /* ---------- Proyek ---------- */
    projects: [
        {
            title: "Community Website Frontend",
            description: "The website frontend uses Bootstrap and vanilla JavaScript and is used for the Competency Test Unit",
            image: "devyap.png",
            techs: ["html", "css", "javascript", "bootstrap"]
        },
        {
            title: "Python CLI Application",
            description: "An educational CLI application for the Festika Jatim 2025 competition, Python Application category",
            image: "jayasimha.png",
            techs: ["python"]
        },
        {
            title: "PHP CRUD Website",
            description: "Vanilla PHP CRUD website using a MySQL database",
            image: "crudphp.png",
            techs: ["html", "css", "bootstrap", "php", "mysql"]
        },
        {
            title: "yt-dlp CLI",
            description: "A YouTube video downloader CLI application written in Java",
            image: "ytdlp.png",
            techs: ["java"]
        },
        {
            title: "Bazaar Website Backend",
            description: "The bazaar backend uses PHP Native for sales purposes.",
            image: "kokulikuler.png",
            techs: ["html", "css", "php", "mysql"]
        }
    ]
};
