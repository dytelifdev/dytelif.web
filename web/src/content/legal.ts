import type { Localized } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { addressLines, SITE } from "@/lib/site";

/**
 * KVKK, privacy and cookie texts in both languages, written as Portable Text so the same
 * blocks are the site's fallback and the starting content in Studio (Site ayarları → Yasal
 * metinler). They describe the site's real data flow; a lawyer-approved text entered in
 * Studio replaces them.
 */
export type LegalKey = "kvkk" | "privacy" | "cookies";

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type LinkDef = { _type: "link"; _key: string; href: string };
export type LegalBlock = {
  _type: "block";
  _key: string;
  style: "normal" | "h2";
  listItem?: "bullet";
  level?: number;
  markDefs: LinkDef[];
  children: Span[];
};

type Inline = string | { text: string; href: string };
type Draft = { style: "normal" | "h2"; bullet?: boolean; inlines: Inline[] };

const h2 = (text: string): Draft => ({ style: "h2", inlines: [text] });
const p = (...inlines: Inline[]): Draft => ({ style: "normal", inlines });
const li = (...inlines: Inline[]): Draft => ({ style: "normal", bullet: true, inlines });
const link = (text: string, href: string) => ({ text, href });

/** Stable keys (kvkk-tr-3, kvkk-tr-3-s0, kvkk-tr-3-l0) so a re-sync never shuffles them. */
function blocks(prefix: string, drafts: Draft[]): LegalBlock[] {
  return drafts.map((draft, index) => {
    const key = `${prefix}-${index}`;
    const markDefs: LinkDef[] = [];
    const children = draft.inlines.map((inline, i): Span => {
      if (typeof inline === "string") return { _type: "span", _key: `${key}-s${i}`, text: inline, marks: [] };
      const mark = `${key}-l${markDefs.length}`;
      markDefs.push({ _type: "link", _key: mark, href: inline.href });
      return { _type: "span", _key: `${key}-s${i}`, text: inline.text, marks: [mark] };
    });
    return {
      _type: "block",
      _key: key,
      style: draft.style,
      ...(draft.bullet ? { listItem: "bullet" as const, level: 1 } : {}),
      markDefs,
      children,
    };
  });
}

const mail = link(SITE.email, `mailto:${SITE.email}`);
const address = addressLines(SITE.address).join(", ");

const KVKK: Localized<Draft[]> = {
  tr: [
    h2("Veri sorumlusu"),
    p(
      "Kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“Kanun”) kapsamında veri sorumlusu sıfatıyla Diyetisyen Elif Sude Özkan tarafından işlenir.",
    ),
    p(`Adres: ${address}. E-posta: `, mail, "."),
    h2("İşlenen kişisel veriler"),
    p(
      "İletişim ve randevu formlarında yazdığınız ad soyad, e-posta adresi ve/veya telefon numarası; seçtiğiniz uzmanlık alanı ya da hizmet, görüşme biçimi ve dönüş kanalı; mesajınız. Formlar sağlık geçmişi, teşhis ya da kilo gibi sağlık bilgisi istemez; lütfen mesajınıza bu tür bilgiler yazmayın.",
    ),
    h2("İşleme amaçları"),
    p(
      "Verileriniz yalnızca talebinize dönüş yapmak, sorularınızı yanıtlamak ve görüşme zamanını sizinle birlikte planlamak için işlenir. Pazarlama ya da reklam amacıyla kullanılmaz.",
    ),
    h2("Toplama yöntemi ve hukuki sebep"),
    p(
      "Verileriniz, sitedeki formları doldurmanızla elektronik ortamda toplanır. Kanunun 5. maddesinin 2. fıkrasındaki “bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması” (c bendi) ve “ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati” (f bendi) hukuki sebeplerine dayanılarak işlenir.",
    ),
    h2("Kimlere aktarılır?"),
    p(
      "Form içeriği, e-posta gönderim hizmeti Resend aracılığıyla veri sorumlusunun e-posta kutusuna (Google Gmail) iletilir. Otomatik gönderimleri engellemek için Cloudflare Turnstile güvenlik doğrulaması kullanılır. Bu hizmet sağlayıcıların sunucuları yurt dışında bulunabilir; aktarım yalnızca talebinizin iletilmesi ve formun güvenliği için gereken ölçüde yapılır. Verileriniz başka bir amaçla üçüncü kişilerle paylaşılmaz.",
    ),
    h2("Ne kadar süre saklanır?"),
    p(
      "Bu site form içeriklerini bir veritabanında saklamaz. İletilen e-posta, talebiniz ve varsa takip görüşmeleri için gereken süre boyunca saklanır; bu amaç ortadan kalktığında silinir.",
    ),
    h2("Haklarınız"),
    p("Kanunun 11. maddesi uyarınca veri sorumlusuna başvurarak:"),
    li("kişisel verilerinizin işlenip işlenmediğini öğrenme,"),
    li("işlenmişse buna ilişkin bilgi talep etme,"),
    li("işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,"),
    li("yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,"),
    li("eksik veya yanlış işlenmişse düzeltilmesini isteme,"),
    li("Kanunun 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,"),
    li("düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,"),
    li(
      "işlenen verilerin yalnızca otomatik sistemlerle analiz edilmesi sonucunda aleyhinize bir sonuç çıkmasına itiraz etme,",
    ),
    li("kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme"),
    p("haklarına sahipsiniz."),
    h2("Başvuru"),
    p(
      "Taleplerinizi ",
      mail,
      " adresine e-postayla ya da yukarıdaki adrese yazılı olarak iletebilirsiniz. Başvurunuz, talebin niteliğine göre en kısa sürede ve en geç otuz gün içinde sonuçlandırılır.",
    ),
  ],
  en: [
    h2("Data controller"),
    p(
      "Your personal data is processed by dietitian Elif Sude Özkan as the data controller under Türkiye's Personal Data Protection Law No. 6698 (the “Law”, known as KVKK).",
    ),
    p(`Address: ${address}. Email: `, mail, "."),
    h2("Personal data processed"),
    p(
      "Your name, email address and/or phone number; the specialty or service, meeting format and reply channel you choose; and your message, as entered in the contact and appointment forms. The forms do not ask for health information such as medical history, diagnoses or weight; please do not include such information in your message.",
    ),
    h2("Purposes of processing"),
    p(
      "Your data is processed only to reply to your request, answer your questions and plan a time for the session together with you. It is not used for marketing or advertising.",
    ),
    h2("Method of collection and legal basis"),
    p(
      "Your data is collected electronically when you fill in the forms on this site. It is processed on the legal grounds in Article 5(2) of the Law: processing being directly related to the establishment or performance of a contract (point c), and the data controller's legitimate interests, provided that your fundamental rights and freedoms are not harmed (point f).",
    ),
    h2("Who receives it?"),
    p(
      "The form content is delivered to the data controller's mailbox (Google Gmail) through the email delivery service Resend. Cloudflare Turnstile verification is used to block automated submissions. These providers' servers may be located outside Türkiye; data is transferred only as far as needed to deliver your request and keep the form secure. Your data is not shared with third parties for any other purpose.",
    ),
    h2("How long is it kept?"),
    p(
      "This site does not store form content in a database. The delivered email is kept for as long as needed for your request and any follow-up sessions, and is deleted once that purpose no longer applies.",
    ),
    h2("Your rights"),
    p("Under Article 11 of the Law, by applying to the data controller you have the right to:"),
    li("learn whether your personal data is processed,"),
    li("request information about it if it has been processed,"),
    li("learn the purpose of processing and whether it is used for that purpose,"),
    li("know the third parties in Türkiye or abroad to whom it is transferred,"),
    li("ask for it to be corrected if it is incomplete or inaccurate,"),
    li("ask for it to be erased or destroyed under the conditions in Article 7 of the Law,"),
    li("ask for any correction, erasure or destruction to be notified to the third parties it was transferred to,"),
    li("object to a result against you that arises solely from automated analysis of your data,"),
    li("claim compensation if you suffer damage because of unlawful processing."),
    h2("How to apply"),
    p(
      "You can send your requests by email to ",
      mail,
      " or in writing to the address above. Your request will be concluded as soon as possible according to its nature, and within thirty days at the latest.",
    ),
  ],
};

const PRIVACY: Localized<Draft[]> = {
  tr: [
    h2("Kapsam"),
    p(
      "Bu politika, Diyetisyen Elif Sude Özkan'ın web sitesini ziyaret ettiğinizde hangi bilgilerin, hangi amaçla ve nasıl kullanıldığını açıklar.",
    ),
    h2("Formlar"),
    p(
      "İletişim ve randevu formlarında paylaştığınız bilgiler yalnızca talebinize dönüş yapmak için e-postayla iletilir; sitede saklanmaz. Hangi verilerin hangi hukuki sebeple işlendiği ve haklarınız ",
      link("KVKK Aydınlatma Metni", pagePath("kvkk", "tr")),
      "'nde anlatılır.",
    ),
    h2("Ziyaret istatistikleri"),
    p(
      "Sayfaların kaç kez görüntülendiği, çerez kullanmayan ve sizi kişisel olarak tanımlamayan Vercel Web Analytics ile anonim olarak ölçülür. Bu veriler yalnızca sitenin nasıl kullanıldığını anlamak için toplu olarak incelenir.",
    ),
    h2("Barındırma ve içerik altyapısı"),
    p(
      "Site Vercel üzerinde yayınlanır; yazılar ve görseller Sanity üzerinden sunulur. Bu altyapılar, hizmetin güvenli ve kesintisiz çalışması için IP adresi, tarayıcı bilgisi ve istek zamanı gibi standart teknik kayıtlar tutabilir.",
    ),
    h2("Çerezler"),
    p(
      "Bu sitede reklam ya da takip çerezi kullanılmaz. Ayrıntılar için ",
      link("Çerez Politikası", pagePath("cookies", "tr")),
      "'na bakabilirsiniz.",
    ),
    h2("Dış bağlantılar"),
    p(
      "WhatsApp, Instagram ve Google Haritalar bağlantılarını açtığınızda ilgili hizmetin kendi gizlilik koşulları geçerli olur.",
    ),
    h2("Değişiklikler"),
    p("Bu politika, sitede yapılan değişikliklere göre güncellenebilir; güncel metin her zaman bu sayfadadır."),
    h2("İletişim"),
    p("Gizlilikle ilgili sorularınız için ", mail, " adresine yazabilirsiniz."),
  ],
  en: [
    h2("Scope"),
    p(
      "This policy explains what information is used, for what purpose and how, when you visit dietitian Elif Sude Özkan's website.",
    ),
    h2("Forms"),
    p(
      "The details you share in the contact and appointment forms are sent by email only to reply to your request; they are not stored on the site. The ",
      link("Privacy Notice (KVKK)", pagePath("kvkk", "en")),
      " explains which data is processed, on what legal basis, and your rights.",
    ),
    h2("Visit statistics"),
    p(
      "Page views are measured anonymously with Vercel Web Analytics, which uses no cookies and does not identify you personally. This data is only reviewed in aggregate to understand how the site is used.",
    ),
    h2("Hosting and content services"),
    p(
      "The site is hosted on Vercel; articles and images are served through Sanity. These services may keep standard technical logs, such as IP address, browser details and request time, to run securely and reliably.",
    ),
    h2("Cookies"),
    p(
      "This site uses no advertising or tracking cookies. See the ",
      link("Cookie Policy", pagePath("cookies", "en")),
      " for details.",
    ),
    h2("External links"),
    p("When you open WhatsApp, Instagram or Google Maps links, that service's own privacy terms apply."),
    h2("Changes"),
    p("This policy may be updated as the site changes; the current version is always on this page."),
    h2("Contact"),
    p("For questions about privacy, you can write to ", mail, "."),
  ],
};

const COOKIES: Localized<Draft[]> = {
  tr: [
    h2("Çerez nedir?"),
    p(
      "Çerezler, ziyaret ettiğiniz sitelerin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Reklam, takip ya da sitenin çalışması gibi farklı amaçlarla kullanılabilir.",
    ),
    h2("Bu sitede hangi çerezler kullanılıyor?"),
    p(
      "Bu site reklam, takip ya da profil oluşturma amaçlı çerez kullanmaz. Ziyaret istatistikleri, çerez kullanmayan Vercel Web Analytics ile anonim olarak ölçülür.",
    ),
    h2("Çerez bildirimine verdiğiniz cevap"),
    p(
      "Bildirimdeki “Tamam” seçiminiz, bildirimin her sayfada tekrar çıkmaması için tarayıcınızın yerel depolamasında saklanır. Bu bir çerez değildir ve sunucuya gönderilmez; tarayıcı verilerinizi silerek kaldırabilirsiniz.",
    ),
    h2("Formlardaki güvenlik doğrulaması"),
    p(
      "İletişim ve randevu formlarında otomatik gönderimleri engellemek için Cloudflare Turnstile kullanılır. Bu doğrulama yalnızca güvenlik amacıyla çalışır ve Cloudflare'in kendi gizlilik koşullarına tabidir.",
    ),
    h2("Dış bağlantılar"),
    p(
      "Instagram, WhatsApp ya da Google Haritalar bağlantılarını açtığınızda bu hizmetlerin kendi çerezleri geçerli olur.",
    ),
    h2("Çerezleri nasıl yönetebilirsiniz?"),
    p(
      "Tarayıcınızın ayarlarından çerezleri ve site verilerini görebilir, silebilir ya da engelleyebilirsiniz. Sorularınız için ",
      mail,
      " adresine yazabilirsiniz.",
    ),
  ],
  en: [
    h2("What is a cookie?"),
    p(
      "Cookies are small text files that websites save in your browser. They can serve different purposes, such as advertising, tracking or making the site work.",
    ),
    h2("Which cookies does this site use?"),
    p(
      "This site uses no cookies for advertising, tracking or profiling. Visit statistics are measured anonymously with Vercel Web Analytics, which uses no cookies.",
    ),
    h2("Your answer to the cookie notice"),
    p(
      "When you choose “OK” in the notice, that choice is saved in your browser's local storage so the notice doesn't appear on every page. This is not a cookie and is never sent to the server; you can remove it by clearing your browser data.",
    ),
    h2("Security check on the forms"),
    p(
      "Cloudflare Turnstile is used on the contact and appointment forms to block automated submissions. It runs for security only and is subject to Cloudflare's own privacy terms.",
    ),
    h2("External links"),
    p("When you open Instagram, WhatsApp or Google Maps links, those services' own cookies apply."),
    h2("Managing cookies"),
    p(
      "You can view, delete or block cookies and site data in your browser settings. For questions, you can write to ",
      mail,
      ".",
    ),
  ],
};

export const LEGAL_TEXTS: Record<LegalKey, Localized<LegalBlock[]>> = {
  kvkk: { tr: blocks("kvkk-tr", KVKK.tr), en: blocks("kvkk-en", KVKK.en) },
  privacy: { tr: blocks("privacy-tr", PRIVACY.tr), en: blocks("privacy-en", PRIVACY.en) },
  cookies: { tr: blocks("cookies-tr", COOKIES.tr), en: blocks("cookies-en", COOKIES.en) },
};

/** Studio field that holds each text. */
export const LEGAL_FIELDS = { kvkk: "privacyNotice", privacy: "privacyPolicy", cookies: "cookiePolicy" } as const;
