import Link from "next/link";
import { pricingTable, formatTurnaroundMs, type PricingRow } from "@/content/pricing-data";
import type { Guide } from "./types";

const ringgit = new Intl.NumberFormat("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Rates are stored as "RM0.020" strings; examples are derived from them so they never drift. */
function cost(rate: string, quantity: number): string {
  return `RM${ringgit.format(Number(rate.replace("RM", "")) * quantity)}`;
}

const exampleRows = [30, 14, 7]
  .map((days) => pricingTable.find((r) => r.unit === "day" && r.value === days))
  .filter((r): r is PricingRow => r !== undefined);

/** Numeric proofreading rate for a turnaround in days. */
function rateFor(days: number): number {
  const row = pricingTable.find((r) => r.unit === "day" && r.value === days);
  return row ? Number(row.proofreadingRate.replace("RM", "")) : 0;
}

const examples = [
  { name: "Tesis sarjana", words: 30000, pages: 120 },
  { name: "Tesis PhD", words: 80000, pages: 250 },
];

function Body() {
  const slowest = pricingTable[0];
  const fastest = pricingTable[pricingTable.length - 1];

  return (
    <>
      <p>
        Di Renaskah, proofreading tesis bermula dari <strong>{slowest.proofreadingRate} sepatah perkataan</strong>.
        Untuk tesis 30,000 patah perkataan yang siap dalam 30 hari, jumlahnya{" "}
        <strong>{cost(slowest.proofreadingRate, 30000)}</strong>. Kalau anda perlukan lebih cepat, kadarnya naik ikut
        tempoh siap.
      </p>
      <p>
        Formatting dikira berasingan, mengikut muka surat, bermula dari{" "}
        <strong>{slowest.formattingRate} semuka surat</strong>.
      </p>

      <h2 id="jadual-kadar">Jadual kadar penuh</h2>
      <p>Harga ikut dua perkara sahaja: saiz naskah dan tempoh siap.</p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Tempoh siap</th>
              <th scope="col" className="num">Proofreading (sepatah)</th>
              <th scope="col" className="num">Formatting (semuka)</th>
            </tr>
          </thead>
          <tbody>
            {pricingTable.map((row) => (
              <tr key={`${row.value}${row.unit}`}>
                <th scope="row">{formatTurnaroundMs(row)}</th>
                <td className="num">{row.proofreadingRate}</td>
                <td className="num">{row.formattingRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Tempoh 7 hari ke bawah dikira urgent dan bergantung kepada slot, saiz dokumen dan tahap kerumitan. Dari{" "}
        {formatTurnaroundMs(slowest)} ke {formatTurnaroundMs(fastest)}, kadar proofreading naik sepuluh kali ganda. Jadi
        tarikh hantar memberi kesan paling besar kepada kos anda.
      </p>

      <h2 id="contoh-kiraan">Contoh kiraan untuk sarjana dan PhD</h2>
      <p>
        Saiz di bawah hanya contoh. Tukar dengan jumlah perkataan dan muka surat naskah anda sendiri.
      </p>
      {examples.map((ex) => (
        <div className="table-scroll" key={ex.name}>
          <table>
            <caption>
              {ex.name}: {ex.words.toLocaleString("en-MY")} patah perkataan, {ex.pages} muka surat
            </caption>
            <thead>
              <tr>
                <th scope="col">Tempoh siap</th>
                <th scope="col" className="num">Proofreading</th>
                <th scope="col" className="num">Formatting</th>
              </tr>
            </thead>
            <tbody>
              {exampleRows.map((row) => (
                <tr key={row.value}>
                  <th scope="row">{formatTurnaroundMs(row)}</th>
                  <td className="num">{cost(row.proofreadingRate, ex.words)}</td>
                  <td className="num">{cost(row.formattingRate, ex.pages)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <p>Deposit 50% dibayar sebelum kerja bermula.</p>

      <h2 id="kira-sendiri">Cara kira kos naskah anda</h2>
      <ol>
        <li>
          Buka tesis dalam Microsoft Word dan pergi ke <strong>Review &gt; Word Count</strong>. Catat jumlah perkataan dan
          muka surat.
        </li>
        <li>
          Word Count mengira senarai rujukan sekali. Highlight bahagian rujukan untuk tengok jumlah perkataannya,
          kemudian tolak daripada jumlah keseluruhan.
        </li>
        <li>Tentukan bila anda perlukan naskah siap. Tolak beberapa hari untuk anda semak semula sebelum hantar.</li>
        <li>Darab jumlah perkataan dengan kadar proofreading, atau jumlah muka surat dengan kadar formatting.</li>
      </ol>
      <p>
        Kalau malas kira, guna <Link href="/ms#harga" prefetch={false}>kalkulator harga</Link> di laman utama. Harga akhir disahkan selepas kami
        tengok dokumen anda.
      </p>

      <h2 id="apa-yang-termasuk">Apa yang termasuk dalam harga proofreading</h2>
      <p>
        Kami semak ejaan, tatabahasa, tanda baca, kesalahan menaip, struktur ayat asas, kejelasan ayat, serta konsistensi
        istilah dan gaya bahasa. Naskah boleh dalam Bahasa Melayu atau English, dengan kadar yang sama.
      </p>
      <p>Yang tidak termasuk:</p>
      <ul>
        <li>Formatting dan susun atur. Ini servis berasingan.</li>
        <li>Format senarai rujukan dan sitasi. Ini dibuat di bawah servis formatting.</li>
        <li>Semakan fakta atau data kajian.</li>
        <li>Penulisan semula secara menyeluruh.</li>
      </ul>

      <h2 id="jimatkan-kos">Cara jimatkan kos</h2>
      <ul>
        <li>
          <strong>Hantar awal.</strong> Untuk 30,000 patah perkataan, beza antara siap 7 hari dan 30 hari ialah{" "}
          {cost(String(rateFor(7) - rateFor(30)), 30000)}.
        </li>
        <li>
          <strong>Siapkan kandungan dulu.</strong> Tunggu sampai penyelia puas hati dengan isi. Bab yang ditulis semula
          selepas proofreading perlu disemak sekali lagi.
        </li>
        <li>
          <strong>Buat proofreading sebelum formatting.</strong> Pembetulan ayat boleh mengubah kedudukan muka surat dan
          senarai kandungan.
        </li>
        <li>
          <strong>Tolak senarai rujukan.</strong> Untuk proofreading, senarai rujukan tidak dikira. Format rujukan
          dikemaskan di bawah servis formatting. Lampiran hanya dikira kalau anda mahu ia disemak.
        </li>
      </ul>
    </>
  );
}

export const kosProofreading: Guide = {
  slug: "berapa-kos-proofreading-tesis",
  title: "Berapa kos proofreading tesis?",
  seoTitle: "Berapa Kos Proofreading Tesis? Kadar & Contoh Kiraan",
  description:
    "Kadar proofreading tesis di Renaskah bermula RM0.020 sepatah perkataan. Lihat jadual penuh ikut tempoh siap, contoh kiraan sarjana dan PhD, dan cara jimatkan kos.",
  published: "2026-12-22",
  updated: "2026-12-22",
  sections: [
    { id: "jadual-kadar", label: "Jadual kadar penuh" },
    { id: "contoh-kiraan", label: "Contoh kiraan" },
    { id: "kira-sendiri", label: "Kira kos sendiri" },
    { id: "apa-yang-termasuk", label: "Apa yang termasuk" },
    { id: "jimatkan-kos", label: "Jimatkan kos" },
  ],
  cta: {
    title: "Dapatkan harga tepat untuk naskah anda",
    body: "Beritahu kami jumlah perkataan dan tarikh hantar. Kami balas dengan sebut harga.",
    label: "WhatsApp Renaskah",
    whatsapp: "Hai Renaskah, saya baca panduan kos proofreading. Saya nak dapatkan sebut harga untuk tesis saya.",
  },
  Body,
};
