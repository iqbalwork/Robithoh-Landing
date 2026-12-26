import React from 'react';

interface Profile {
  name: string;
  role: string;
  description: string;
  link?: string;
  linkText?: string;
}

const profiles: Profile[] = [
  {
    name: 'Eyang Epi Ruhiat Ganefi',
    role: 'Pembimbing Padepokan Talangraga · Wakil Talqin Abah Aos',
    description:
      'Pembimbing Roudhoh Padepokan Talangraga Ponpes Suryalaya Sirnarasa yang bertempat di Indihiang (Tasikmalaya), sekaligus Wakil Talqin Pangersa Abah Aos. Beliau senantiasa memberikan arahan, restu, dan bimbingan amaliyah agar seluruh kaifiyat dzikir dalam aplikasi Robithoh senantiasa terjaga kemurniannya dan muttashil dengan tuntunan Guru Mursyid.'
  },
  {
    name: 'Dr. Eko Yulianto',
    role: 'Wakil Talqin Pangersa Abah Aos',
    description:
      'Wakil Talqin Pangersa Abah Aos yang juga merupakan bagian dari didikan Eyang Epi Ruhiat Ganefi di Padepokan Talangraga Indihiang. Beliau bertindak sebagai pembimbing dan penasihat yang memverifikasi keaslian naskah Kitab Manaqib 1–56, teks sanad Tawassul Silsilah, susunan MC Manaqib, serta rujukan liturgi amaliyah dalam aplikasi Robithoh.'
  },
  {
    name: 'Acep Deden Praja Tasman',
    role: 'Presiden Siswatama IAISM · Admin Kalam Mursyid',
    description:
      'Presiden Siswatama IAISM (Institut Agama Islam Saefulloh Maslul) dan Admin Channel Kalam Mursyid, serta penulis naskah cetakan terbaru Amaliyah Mursyid yang telah melewati proses verifikasi dan validasi langsung oleh Pangersa Abah Aos. Channel Kalam Mursyid menjadi mitra kolaborasi bersama Tim Pengembang Aplikasi Robithoh.',
    link: 'https://whatsapp.com/channel/0029VaxXzTVGehEOn9g0fs0S',
    linkText: 'Join Channel Kalam Mursyid'
  },
  {
    name: 'Iqbal Fauzi',
    role: 'Creator & Lead Software Engineer',
    description:
      'Software engineer yang juga merupakan bagian dari didikan Eyang Epi Ruhiat Ganefi di Padepokan Talangraga Indihiang. Merancang arsitektur, mengembangkan, dan memelihara aplikasi Robithoh secara multiplatform (Kotlin Multiplatform & Compose Multiplatform) sebagai dedikasi teknologi untuk kemaslahatan ikhwan dan akhwat.',
    link: 'https://iqbalwork.github.io/',
    linkText: 'Portfolio: iqbalwork.github.io'
  }
];

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang" className="scroll-mt-16 sm:scroll-mt-8 py-20 sm:py-28 bg-surface-warm overflow-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 data-reveal="up" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
          Tentang Robithoh, Mursyid &amp; Pembimbing
        </h2>
        <p data-reveal="up" style={order(1)} className="mt-4 max-w-3xl text-text-muted text-base leading-relaxed">
          Aplikasi Robithoh dihadirkan sebagai wujud khidmat dan mahabbah kepada Pangersa Abah, dibangun di bawah bimbingan Roudhoh Padepokan Talangraga Indihiang serta para Wakil Talqin guna menjaga keaslian sanad dan kemurnian amaliyah Madrasah Thoriqoh Qodiriyyah Naqsyabandiyyah Suryalaya Sirnarasa PPKN III.
        </p>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div data-reveal="wipe" className="max-w-sm mx-auto lg:max-w-none">
              <img
                src="./assets/images/abah_aos.webp"
                width={640}
                height={802}
                loading="lazy"
                alt="Pangersa Guru Mursyid Syaikh Muhammad Abdul Gaos Saefulloh Maslul Ra. Qs."
                className="block w-full h-auto aspect-[640/732] object-cover object-top rounded-3xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 data-reveal="up" className="text-2xl sm:text-4xl font-extrabold text-on-surface leading-tight tracking-tight">
              Syaikh Muhammad Abdul Gaos Saefulloh Maslul Ra. Qs.
            </h3>
            <p data-reveal="up" style={order(1)} className="mt-2 text-base font-bold text-primary">
              Pangersa Abah Aos, Mursyid Silsilah Ke-38
            </p>
            <blockquote data-reveal="up" style={order(2)} className="mt-6 text-lg sm:text-xl text-on-surface leading-relaxed">
              &ldquo;Rasa syukur dan terima kasih tak terhingga kami haturkan kepada Pangersa Guru Agung atas limpahan karomah, doa, restu, dan bimbingan ruhani yang senantiasa menaungi para murid.&rdquo;
            </blockquote>
            <p data-reveal="up" style={order(3)} className="mt-6 text-sm sm:text-base text-text-muted leading-relaxed">
              Aplikasi Robithoh ini didedikasikan secara tulus sebagai washilah kemudahan mengamalkan Dzikir, Kitab Manaqib, dan seluruh Amaliyah Madrasah Thoriqoh Qodiriyyah Naqsyabandiyyah Suryalaya Sirnarasa PPKN III bagi ikhwan dan akhwat di seluruh penjuru dunia.
            </p>
            <p data-reveal="up" style={order(4)} className="mt-4 text-sm sm:text-base text-text-muted leading-relaxed">
              Aplikasi ini bekerja sama langsung dengan asisten pribadi Pangersa Abah yaitu <strong className="text-on-surface font-semibold">Usluk</strong> untuk verifikasi dan koordinasi langsung dengan Pangersa Abah.
            </p>
            <a
              data-reveal="up"
              style={order(5)}
              href="https://www.instagram.com/abahaos38/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center min-h-11 text-sm font-bold text-primary underline underline-offset-4 hover:text-primary-container"
            >
              Instagram @abahaos38
            </a>
          </div>
        </div>

        <div className="mt-20 sm:mt-28 grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {profiles.map((profile, i) => (
            <div key={profile.name} data-reveal="up" style={order(i % 2)} className="py-8 border-t border-slate-300">
              <h3 className="text-xl font-extrabold text-on-surface">{profile.name}</h3>
              <p className="mt-1 text-sm font-semibold text-primary">{profile.role}</p>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">{profile.description}</p>
              {profile.link && (
                <a
                  href={profile.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center min-h-11 text-sm font-bold text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
                >
                  {profile.linkText}
                </a>
              )}
            </div>
          ))}
        </div>

        <p data-reveal="up" className="mt-4 pt-8 border-t border-slate-300 text-base text-on-surface leading-relaxed">
          Ada koreksi lafadz, tajwid, atau masukan untuk aplikasi?{' '}
          <a
            href="https://wa.me/6287822882668"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center min-h-11 font-bold text-primary underline underline-offset-4 hover:text-primary-container"
          >
            Hubungi pengembang lewat WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
};
