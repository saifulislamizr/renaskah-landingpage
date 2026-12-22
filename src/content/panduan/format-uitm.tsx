import type { Guide } from "./types";

/**
 * Every rule here was checked against the IPSis "Guidelines on
 * Thesis/Dissertation Format", 2026 edition (PDF created Feb 2026).
 * Re-check against the source before changing any figure.
 */
const SOURCE_URL = "https://ipsis.uitm.edu.my/images/2026/IPSis%20Thesis%20Guideline%202026%202.pdf";

function Body() {
  return (
    <>
      <p>
        Tesis UiTM guna <strong>Times New Roman 12</strong>, jarak baris <strong>1.5</strong>, margin kiri{" "}
        <strong>3.8 cm</strong> dan margin lain <strong>2.5 cm</strong>. Nombor halaman terletak di tengah bawah. Rujukan
        ikut gaya APA.
      </p>
      <p>
        Semua angka di halaman ini diambil daripada{" "}
        <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
          Guidelines on Thesis/Dissertation Format, edisi 2026
        </a>{" "}
        terbitan Institut Pengajian Siswazah (IPSis) UiTM. Fakulti anda mungkin ada keperluan tambahan, jadi semak juga
        dengan penyelia.
      </p>

      <h2 id="ringkasan">Ringkasan format</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Perkara</th>
              <th scope="col">Ketetapan IPSis 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Kertas</th><td>A4</td></tr>
            <tr><th scope="row">Fon</th><td>Times New Roman, 12 pt untuk teks, abstrak dan penghargaan</td></tr>
            <tr><th scope="row">Margin kiri</th><td>3.8 cm (1.5 inci)</td></tr>
            <tr><th scope="row">Margin kanan, atas, bawah</th><td>2.5 cm (1 inci)</td></tr>
            <tr><th scope="row">Halaman melintang</th><td>Margin atas 3.8 cm</td></tr>
            <tr><th scope="row">Jarak baris teks</th><td>1.5</td></tr>
            <tr><th scope="row">Abstrak dan penghargaan</th><td>Jarak baris 1, tidak lebih satu halaman</td></tr>
            <tr><th scope="row">Perenggan</th><td>Baris pertama masuk satu tab, tiada baris kosong antara perenggan</td></tr>
            <tr><th scope="row">Nombor halaman</th><td>Tengah bawah</td></tr>
            <tr><th scope="row">Rujukan</th><td>Gaya APA</td></tr>
          </tbody>
        </table>
      </div>
      <p>Margin ini turut dikenakan pada jadual, rajah dan lampiran.</p>

      <h2 id="tajuk">Tajuk bab dan subtajuk</h2>
      <p>
        Tajuk bab ditulis dengan huruf besar, tebal, 14 pt dan di tengah. Penomboran subtajuk bermula dengan 1.1.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Aras</th>
              <th scope="col">Contoh</th>
              <th scope="col">Gaya (12 pt, rapat kiri)</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Tajuk utama</th><td>1.1 Background of Study</td><td>Tebal, Title Case</td></tr>
            <tr><th scope="row">Subtajuk</th><td>1.1.1 Role of an Effective Leader</td><td>Tebal, Title Case</td></tr>
            <tr><th scope="row">Sub-subtajuk</th><td>1.1.1.1 Leader as a Facilitator</td><td>Tebal, condong, Title Case</td></tr>
          </tbody>
        </table>
      </div>
      <p>IPSis menyarankan had tiga aras sahaja dalam teks.</p>

      <h2 id="nombor-halaman">Nombor halaman: Roman ke Arab</h2>
      <p>
        Halaman awal guna angka Roman kecil (ii, iii, iv). Halaman pertama Bab 1 bermula dengan 1 dan bersambung sampai
        rujukan dan lampiran. Dalam contoh IPSis, halaman pengesahan panel pemeriksa ialah ii, jadi halaman tajuk dikira
        sebagai i tetapi nombornya tidak ditunjukkan.
      </p>
      <p>Cara buat dalam Microsoft Word:</p>
      <ol>
        <li>
          Letak kursor betul-betul sebelum tajuk Bab 1. Pilih <strong>Layout &gt; Breaks &gt; Next Page</strong> di bawah
          Section Breaks.
        </li>
        <li>
          Klik dua kali pada footer Bab 1, kemudian matikan <strong>Link to Previous</strong>. Langkah ini yang paling
          kerap tertinggal.
        </li>
        <li>
          Pilih <strong>Page Number &gt; Format Page Numbers</strong>. Pilih 1, 2, 3 dan set <strong>Start at</strong>{" "}
          kepada 1.
        </li>
        <li>Pergi ke footer halaman awal, buka tetapan yang sama dan pilih i, ii, iii.</li>
        <li>
          Pada halaman tajuk, tandakan <strong>Different First Page</strong> supaya nombornya hilang.
        </li>
        <li>Klik kanan pada Table of Contents dan pilih <strong>Update Field</strong>.</li>
      </ol>

      <h2 id="susunan">Susunan halaman awal</h2>
      <ol>
        <li>Title Page</li>
        <li>Confirmation by Panel of Examiners</li>
        <li>Author&apos;s Declaration</li>
        <li>Abstract</li>
        <li>Acknowledgement</li>
        <li>Table of Contents</li>
        <li>List of Tables</li>
        <li>List of Figures</li>
        <li>List of Plates</li>
        <li>List of Symbols</li>
        <li>List of Abbreviations</li>
        <li>List of Nomenclatures</li>
      </ol>
      <p>
        Abstrak sekurang-kurangnya 200 patah perkataan untuk sarjana dan 250 untuk PhD. Nama semua penyelia, utama dan
        bersama, perlu disebut dalam penghargaan.
      </p>
      <p>Selepas bab terakhir, susunannya ialah References, Appendices dan Author&apos;s Profile.</p>

      <h2 id="jadual-rajah">Jadual dan rajah</h2>
      <ul>
        <li>
          <strong>Nombor ikut bab.</strong> Jadual pertama dalam Bab 4 ialah Table 4.1, rajah pertama ialah Figure 4.1.
        </li>
        <li>
          <strong>Kapsyen jadual di atas, kapsyen rajah di bawah.</strong> Kedua-duanya 12 pt dengan jarak baris 1.
        </li>
        <li><strong>Jadual tanpa garisan kiri dan kanan.</strong> Teks dalam jadual paling kecil 9 pt.</li>
        <li><strong>Rajah dalam kotak bertutup.</strong> Kapsyennya di tengah.</li>
        <li><strong>Persamaan di tengah.</strong> Nombornya dalam kurungan, rapat kanan.</li>
      </ul>

      <h2 id="jumlah-perkataan">Jumlah perkataan dan peratus persamaan</h2>
      <p>
        Had jumlah perkataan berbeza ikut fakulti. Contohnya, sarjana penyelidikan Fakulti Pendidikan ialah 50,000 hingga
        60,000 patah perkataan, manakala Fakulti Undang-undang 40,000 hingga 50,000. Semak Appendix A dalam garis panduan
        untuk fakulti anda. Petikan, jadual, rajah dan lampiran tidak dikira.
      </p>
      <p>
        Laporan keaslian perlu dihantar bersama tesis akhir. Garis panduan ini tidak menyebut peratus persamaan yang
        dibenarkan, jadi tanya penyelia atau IPSis untuk angka semasa.
      </p>

      <h2 id="semak">Semak sebelum hantar</h2>
      <ul className="checklist">
        <li>Margin kiri 3.8 cm pada setiap section, termasuk lampiran.</li>
        <li>Halaman melintang ada margin atas 3.8 cm.</li>
        <li>Bab 1 bermula dengan halaman 1.</li>
        <li>Tajuk dalam Table of Contents sama tepat dengan tajuk dalam bab.</li>
        <li>List of Tables dan List of Figures ikut susunan dalam teks.</li>
        <li>Setiap sitasi dalam teks ada dalam senarai rujukan.</li>
        <li>Bulan dan tahun pada halaman tajuk ialah bulan penghantaran akhir.</li>
      </ul>
      <p>
        IPSis juga menyediakan templat Microsoft Word rasmi. Kalau anda baru mula menulis, guna templat itu dari awal.
      </p>

      <p className="note">
        Renaskah tiada kaitan rasmi dengan UiTM dan panduan ini tidak disahkan oleh UiTM. Kalau ada percanggahan, ikut
        dokumen IPSis yang terkini.
      </p>
    </>
  );
}

export const formatUitm: Guide = {
  slug: "format-tesis-uitm",
  title: "Format tesis UiTM 2026: margin, font, spacing dan nombor halaman",
  seoTitle: "Format Tesis UiTM 2026: Margin, Font & Nombor Halaman",
  description:
    "Ringkasan format tesis UiTM ikut garis panduan IPSis edisi 2026: margin 3.8 cm, Times New Roman 12, jarak 1.5, nombor halaman, susunan halaman awal, jadual dan rajah.",
  published: "2026-12-22",
  updated: "2026-12-22",
  sections: [
    { id: "ringkasan", label: "Ringkasan format" },
    { id: "tajuk", label: "Tajuk dan subtajuk" },
    { id: "nombor-halaman", label: "Nombor halaman" },
    { id: "susunan", label: "Susunan halaman awal" },
    { id: "jadual-rajah", label: "Jadual dan rajah" },
    { id: "jumlah-perkataan", label: "Jumlah perkataan" },
    { id: "semak", label: "Semak sebelum hantar" },
  ],
  cta: {
    title: "Format masih lari?",
    body: "Hantar naskah anda. Kami kemaskan ikut garis panduan UiTM, dari margin sampai senarai rujukan.",
    label: "WhatsApp Renaskah",
    whatsapp: "Hai Renaskah, saya baca panduan format tesis UiTM. Saya perlukan bantuan formatting untuk tesis saya.",
  },
  Body,
};
