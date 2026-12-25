import type { StaticImageData } from "next/image";
import diyabet from "../../public/images/hizmet-diyabet.jpg";
import ekGida from "../../public/images/hizmet-ek-gida.jpg";
import alerji from "../../public/images/hizmet-alerji.jpg";
import ergen from "../../public/images/hizmet-ergen.jpg";
import fertilite from "../../public/images/hizmet-fertilite.jpg";
import gebelik from "../../public/images/hizmet-gebelik.jpg";
import hastalik from "../../public/images/hizmet-hastalik.jpg";
import ileriYas from "../../public/images/hizmet-ileri-yas.jpg";
import insulinDirenci from "../../public/images/hizmet-insulin-direnci.jpg";
import kadinSagligi from "../../public/images/hizmet-kadin-sagligi.jpg";
import kilo from "../../public/images/hizmet-kilo.jpg";
import okulCagi from "../../public/images/hizmet-okul-cagi.jpg";
import sindirim from "../../public/images/hizmet-sindirim.jpg";
import sporcu from "../../public/images/hizmet-sporcu.jpg";
import vegan from "../../public/images/hizmet-vegan.jpg";
import yetiskin from "../../public/images/hizmet-yetiskin.jpg";
import onlineThumb from "../../public/photo/online-kucuk.webp";
import bodyAnalysisThumb from "../../public/photo/vucut-analizi-kucuk.webp";
import inPersonThumb from "../../public/photo/yuz-yuze-kucuk.webp";
import type { Locale, Localized } from "@/i18n/config";
import {
  OFFERING_IDS,
  OFFERING_ROUTES,
  offeringIndex,
  offeringPath,
  offeringSlug,
  pagePath,
  type OfferingId,
  type OfferingKind,
  type OfferingPaths,
} from "@/i18n/routes";
import { type LocalPhoto, photo, type PhotoKey, PHOTOS } from "@/lib/photos";
import type { SanityImageValue } from "@/sanity/image";
import type { OFFERINGS_QUERY_RESULT } from "@/sanity/types";

/**
 * The sixteen specialties (uzmanlık alanları) and three services (hizmetler) the site was built
 * with. Their addresses and photos are fixed here; Studio holds the editable text in both
 * languages (document type "offering"), and this text is the fallback for any field left empty
 * there. The Turkish text is the client's own (brief of 2026-12-21); English follows its meaning.
 * Pages added in Studio with the "+" button come entirely from there (see addedOffering).
 */
export type OfferingFaq = { question: string; answer: string };

export type OfferingFocus = {
  title: string;
  lead: string;
  points: { term: string; detail: string }[];
  /** A short closing remark under the points. */
  note?: string;
};

export type OfferingText = {
  title: string;
  /** One sentence for cards and the page lead. */
  summary: string;
  /** Opening text of the page; a blank line starts a new paragraph. */
  intro: string;
  /** "Kimler için?" */
  audience: string[];
  /** "Görüşmede neler var?"; on the body-analysis page "Ölçüm raporunuzda neler var?". */
  included: string[];
  /** "Ölçüm öncesi nelere dikkat etmelisiniz?" (body analysis only). */
  preparation?: string[];
  /** The titled band in the middle of a service page; specialties have none. */
  focus?: OfferingFocus;
  faqs: OfferingFaq[];
  /** "Nereden başlamalı?": a visitor's own words that point here. */
  need: string;
  imageAlt: string;
  /** Search result title, without the " | Dyt. Elif Sude Özkan" the layout adds. */
  seoTitle: string;
  seoDescription: string;
};

type OfferingSource = {
  /** One of her own photographs, with its own description, or a stock picture described in the text. */
  image: PhotoKey | StaticImageData;
  /** CSS object-position when a frame crops a stock picture. */
  focus?: string;
  /** A close-up for the small squares in lists, where the whole scene would be unreadable. */
  thumb?: StaticImageData;
  /** A taller photograph for the page's own opening band. */
  hero?: { photo: PhotoKey; aspect: number };
  /** false: the opening band shows no short description under the title (cards still do). */
  heroLead?: boolean;
  /** Shown in the home page's six-card selection. */
  featured?: boolean;
  text: Localized<OfferingText>;
};

const SOURCES: Record<OfferingId, OfferingSource> = {
  "yetiskin-beslenmesi": {
    image: yetiskin,
    featured: true,
    text: {
      tr: {
        title: "Yetişkin Beslenmesi",
        summary:
          "Ön görüşme, ölçüm ve tahlil değerlendirmesiyle başlayan; yaşamınıza, işinize ve damak zevkinize uygun, sürdürülebilir ve kişiye özgü beslenme programı.",
        intro:
          "Herkes için tek bir doğru beslenme düzeni yoktur. Yaşınız, iş temponuz, uyku düzeniniz, sağlık geçmişiniz ve sevdiğiniz yiyecekler, size uygun planı belirleyen en önemli etkenlerdir. Bu yüzden programınızı hazır listelerle değil, sizi tanıyarak birlikte oluşturuyoruz.\n\nAmacımız kısa süreli bir diyet değil; enerjinizi gün boyu dengede tutan, tahlil değerlerinizi destekleyen ve yıllarca sürdürebileceğiniz bir beslenme düzeni kurmak.",
        audience: [
          "Daha dengeli beslenmek ve gün boyu enerjisini korumak isteyenler",
          "Yoğun iş temposunda öğün düzeni kurmakta zorlananlar",
          "Tahlil sonuçlarına göre beslenmesini düzenlemek isteyenler",
          "Sık sık dışarıda yemek yiyen ya da düzensiz çalışanlar",
          "Sağlıklı beslenme alışkanlıklarını kalıcı hale getirmek isteyenler",
        ],
        included: [
          "Beslenme alışkanlıklarınızın, yaşam tarzınızın ve sağlık geçmişinizin konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "İş ve sosyal yaşamınıza uygun, kişiye özgü beslenme programı",
          "Düzenli takip görüşmeleriyle planın ihtiyaca göre güncellenmesi",
        ],
        faqs: [],
        need: "Daha dengeli beslenmek, bir düzen kurmak istiyorum",
        imageAlt: "Danışmanlık masasında, meyve kâsesinin yanında beslenme planı yazan diyetisyen",
        seoTitle: "Yetişkin Beslenmesi",
        seoDescription:
          "Yaşamınıza uygun, tahlil ve ölçümlerle desteklenen, sürdürülebilir ve kişiye özgü yetişkin beslenme programı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Adult Nutrition",
        summary:
          "A sustainable, personal nutrition programme that starts with a first consultation, measurements and a review of your blood tests, and suits your life, your work and your tastes.",
        intro:
          "There is no single right way to eat for everyone. Your age, your work pace, your sleep, your health history and the foods you love are what shape the plan that suits you. That is why we build your programme by getting to know you, not from ready-made lists.\n\nOur aim is not a short-term diet but a way of eating that keeps your energy steady through the day, supports your blood test results and that you can keep up for years.",
        audience: [
          "People who want to eat in a more balanced way and keep their energy up through the day",
          "People who struggle to keep regular meals around a busy work schedule",
          "People who want to adjust their diet to their blood test results",
          "People who often eat out or work irregular hours",
          "People who want to make healthy eating habits last",
        ],
        included: [
          "A first consultation about your eating habits, lifestyle and health history",
          "Height, weight and circumference measurements, and body composition analysis",
          "Your blood test results interpreted together",
          "A personal nutrition programme that fits your work and social life",
          "Regular follow-up sessions that update the plan as your needs change",
        ],
        faqs: [],
        need: "I want to eat in a more balanced way and build a routine",
        imageAlt: "A dietitian writing a nutrition plan at a desk next to a bowl of fruit",
        seoTitle: "Adult Nutrition",
        seoDescription:
          "A sustainable, personal adult nutrition programme that fits your life, supported by blood tests and measurements. Nilüfer, Bursa and online.",
      },
    },
  },
  "kilo-yonetimi": {
    image: kilo,
    featured: true,
    text: {
      tr: {
        title: "Kilo Yönetimi",
        summary:
          "Yasaklarla değil, yaşamınıza uyan bir düzenle; ölçüm ve düzenli takiple adım adım ilerleyen, kalıcı kilo yönetimi.",
        intro:
          "Kilo vermek ya da korumak, katı yasak listeleriyle değil, size uyan bir düzenle mümkün olur. Hızlı sonuç vaat eden diyetler çoğu zaman verilen kilonun geri alınmasıyla sonuçlanır. Sürece sizi tanıyarak ve ölçümlerinizi alarak başlıyor, ulaşılabilir hedefler ve kalıcı alışkanlıklarla adım adım ilerliyoruz.\n\nPlanınızı sevdiğiniz yiyecekleri, sosyal hayatınızı ve günlük temponuzu hesaba katarak hazırlıyoruz. Değişimi düzenli takip görüşmeleriyle birlikte izliyor, gerektiğinde planı yeniden şekillendiriyoruz.",
        audience: [
          "Sağlıklı ve kalıcı biçimde kilo vermek isteyenler",
          "Verdiği kiloyu korumakta zorlananlar",
          "Pek çok diyet denemiş ama sonuç alamamış olanlar",
          "Sağlıklı biçimde kilo alması gerekenler",
          "Obezite cerrahisi öncesinde ya da sonrasında beslenme desteğine ihtiyaç duyanlar",
        ],
        included: [
          "Kilo geçmişinizin, yeme alışkanlıklarınızın ve hedeflerinizin konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "Yasak listesi yerine uygulanabilir, kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle ilerlemenin izlenmesi ve planın güncellenmesi",
        ],
        faqs: [],
        need: "Kilo vermek ya da kilomu korumak istiyorum",
        imageAlt: "Mezura sarılı beyaz tabakta bezelye ve fesleğen",
        seoTitle: "Kilo Yönetimi",
        seoDescription:
          "Yasaklar yerine yaşamınıza uyan bir düzenle, ölçüm ve düzenli takiple ilerleyen kalıcı kilo yönetimi. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Weight Management",
        summary:
          "Lasting weight management that moves step by step with measurements and regular follow-up, built on a routine that fits your life rather than on restrictions.",
        intro:
          "Losing or maintaining weight doesn't come from strict lists of forbidden foods; it comes from a routine that suits you. Diets that promise quick results usually end with the weight coming back. We start by getting to know you and taking your measurements, then move forward step by step with achievable goals and lasting habits.\n\nYour plan takes the foods you love, your social life and your daily pace into account. We follow the change together at regular sessions and reshape the plan whenever it's needed.",
        audience: [
          "People who want to lose weight in a healthy, lasting way",
          "People who find it hard to keep off the weight they have lost",
          "People who have tried many diets without results",
          "People who need to gain weight in a healthy way",
          "People who need nutrition support before or after bariatric surgery",
        ],
        included: [
          "A first consultation about your weight history, eating habits and goals",
          "Height, weight and circumference measurements, and body composition analysis",
          "Your blood test results interpreted together",
          "A practical, personal nutrition plan instead of a list of bans",
          "Regular follow-up sessions to track progress and update the plan",
        ],
        faqs: [],
        need: "I want to lose weight or keep it off",
        imageAlt: "A white plate of peas and basil wrapped in a measuring tape",
        seoTitle: "Weight Management",
        seoDescription:
          "Lasting weight management built on a routine that fits your life instead of bans, with measurements and regular follow-up. Nilüfer, Bursa and online.",
      },
    },
  },
  "gebelik-oncesi-ve-fertilite": {
    image: fertilite,
    focus: "45% 60%",
    text: {
      tr: {
        title: "Gebelik Öncesi Hazırlık ve Fertilite",
        summary:
          "Gebeliğe hazırlık sürecinde vücudunuzun ihtiyaçlarına göre planlanan, doğurganlığı destekleyen kişiye özgü beslenme.",
        intro:
          "Sağlıklı bir gebeliğin hazırlığı, gebelik başlamadan önce başlar. Folat, demir, D vitamini ve B12 gibi besin öğelerinin yeterli düzeyde olması ve sağlıklı bir vücut ağırlığına ulaşılması, hem anne hem de bebek için güçlü bir başlangıç sağlar.\n\nTahlil sonuçlarınızı, kilo durumunuzu ve yaşam alışkanlıklarınızı birlikte değerlendiriyor; hekiminizin takibiyle uyumlu, doğurganlığı destekleyen bir beslenme planı hazırlıyoruz. İsterseniz süreci eşinizle birlikte planlayabiliriz.",
        audience: [
          "Gebelik planlayan anne adayları",
          "Gebeliğe hazırlık sürecinde eşiyle birlikte beslenmesini düzenlemek isteyen çiftler",
          "PMOS (PCOS) ya da insülin direnci nedeniyle gebelik planlaması yapanlar",
          "Tüp bebek gibi yardımcı üreme tedavisi sürecinde beslenme desteği isteyenler",
          "Gebelik öncesinde sağlıklı kilosuna ulaşmak isteyenler",
        ],
        included: [
          "Sağlık geçmişinizin, adet düzeninizin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Folat, demir, B12 ve D vitamini gibi değerlerin birlikte yorumlanması",
          "Gebeliğe hazırlığı destekleyen, kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle planın gebelik sürecine kadar güncellenmesi",
        ],
        faqs: [],
        need: "Gebelik planlıyorum, vücudumu hazırlamak istiyorum",
        imageAlt: "Yeşillikler arasında el ele tutuştuğu eşiyle birlikte bir çift bebek ayakkabısı tutan anne adayı",
        seoTitle: "Gebelik Öncesi Beslenme ve Fertilite",
        seoDescription:
          "Gebeliğe hazırlık sürecinde doğurganlığı destekleyen, tahlil ve ölçümlere dayalı kişiye özgü beslenme planı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Preconception and Fertility Nutrition",
        summary:
          "Personal nutrition that supports fertility, planned around what your body needs while you prepare for pregnancy.",
        intro:
          "Preparing for a healthy pregnancy starts before the pregnancy does. Having enough folate, iron, vitamin D and B12, and reaching a healthy body weight, gives both mother and baby a strong start.\n\nWe review your blood tests, your weight and your daily habits together and prepare a nutrition plan that supports fertility, in line with your doctor's care. If you like, we can plan the process together with your partner.",
        audience: [
          "Women planning a pregnancy",
          "Couples who want to adjust their diet together while preparing for pregnancy",
          "Women planning a pregnancy with PMOS (PCOS) or insulin resistance",
          "People who want nutrition support during assisted reproduction such as IVF",
          "Women who want to reach a healthy weight before pregnancy",
        ],
        included: [
          "A first consultation about your health history, menstrual cycle and eating habits",
          "Height, weight and circumference measurements, and body composition analysis",
          "Values such as folate, iron, B12 and vitamin D interpreted together",
          "A personal nutrition plan that supports your preparation for pregnancy",
          "Regular follow-up sessions that update the plan until pregnancy begins",
        ],
        faqs: [],
        need: "I'm planning a pregnancy and want to prepare my body",
        imageAlt: "A couple holding hands and a pair of baby shoes in a green field",
        seoTitle: "Preconception and Fertility Nutrition",
        seoDescription:
          "A personal nutrition plan that supports fertility while you prepare for pregnancy, based on blood tests and measurements. Nilüfer, Bursa and online.",
      },
    },
  },
  "gebelik-donemi-beslenmesi": {
    image: gebelik,
    featured: true,
    text: {
      tr: {
        title: "Gebelik ve Emzirme Döneminde Beslenme",
        summary:
          "Gebeliğin her döneminde ve emzirme sürecinde anne ile bebeğin değişen ihtiyaçlarına göre planlanan, kişiye özgü beslenme.",
        intro:
          "Gebelikte ve emzirme döneminde ihtiyaçlar her ay değişir. Enerji, protein, demir, folat, kalsiyum ve sıvı ihtiyacının doğru karşılanması hem annenin sağlığı hem de bebeğin gelişimi için önemlidir.\n\nBu süreçte kilo takibinizi, tahlil sonuçlarınızı ve günlük düzeninizi birlikte değerlendiriyoruz. Bulantı, mide yanması ve kabızlık gibi şikayetlere uygun öğün düzeni kuruyor; doğumdan sonra da emzirme dönemine ve yeni gün düzeninize uyan pratik bir plan hazırlıyoruz.",
        audience: [
          "Gebeliği boyunca beslenmesini düzenlemek isteyen anneler",
          "Bulantı, mide yanması ya da kabızlık gibi şikayetlerde öğün düzeni arayanlar",
          "Gebelikte sağlıklı kilo alımını takip etmek isteyenler",
          "Emzirme döneminde beslenmesini düzenlemek isteyen anneler",
          "Doğum sonrası sağlıklı kilosuna dönmek isteyenler",
        ],
        included: [
          "Gebelik haftanızın, sağlık geçmişinizin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Gebelik ve doğum sonrası kilo takibi",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "Gebelik dönemine ya da emzirme sürecine uygun, kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle planın her döneme göre güncellenmesi",
        ],
        faqs: [],
        need: "Hamileyim ya da bebeğimi emziriyorum",
        imageAlt: "Hamile bir kadının karnının önünde uzatılan kırmızı elma",
        seoTitle: "Gebelik ve Emzirme Döneminde Beslenme",
        seoDescription:
          "Gebelik ve emzirme döneminde anne ile bebeğin ihtiyaçlarına göre planlanan, kişiye özgü beslenme ve kilo takibi. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Nutrition in Pregnancy and Breastfeeding",
        summary:
          "Personal nutrition planned around the changing needs of mother and baby, through every stage of pregnancy and while breastfeeding.",
        intro:
          "During pregnancy and breastfeeding, your needs change month by month. Meeting your energy, protein, iron, folate, calcium and fluid needs properly matters for your own health and for your baby's development.\n\nWe look at your weight, your blood test results and your daily routine together. We set up meals that ease complaints such as nausea, heartburn and constipation, and after the birth we prepare a practical plan that fits breastfeeding and your new daily rhythm.",
        audience: [
          "Expectant mothers who want to organise their diet throughout pregnancy",
          "Those looking for a meal routine that eases nausea, heartburn or constipation",
          "Those who want to keep track of healthy weight gain in pregnancy",
          "Breastfeeding mothers who want to organise their diet",
          "Mothers who want to return to a healthy weight after giving birth",
        ],
        included: [
          "A first consultation about your week of pregnancy, health history and eating habits",
          "Weight monitoring during pregnancy and after the birth",
          "Your blood test results interpreted together",
          "A personal nutrition plan suited to your stage of pregnancy or to breastfeeding",
          "Regular follow-up sessions that update the plan for each stage",
        ],
        faqs: [],
        need: "I'm pregnant or breastfeeding",
        imageAlt: "A red apple held out in front of a pregnant woman's belly",
        seoTitle: "Nutrition in Pregnancy and Breastfeeding",
        seoDescription:
          "Personal nutrition and weight monitoring planned around the needs of mother and baby during pregnancy and breastfeeding. Nilüfer, Bursa and online.",
      },
    },
  },
  "ek-gidaya-gecis": {
    image: ekGida,
    focus: "35% 45%",
    text: {
      tr: {
        title: "Ek Gıdaya Geçiş",
        summary:
          "Bebeğinizin ek gıdaya güvenli ve doğru bir başlangıç yapması için yaşa uygun besin tanıtımı ve aileye adım adım rehberlik.",
        intro:
          "Ek gıdaya geçiş, bebeğinizin beslenme yolculuğunun en heyecanlı ve en çok soru doğuran dönemlerinden biridir. Ne zaman başlanmalı, hangi besinler hangi sırayla verilmeli, kıvam nasıl olmalı, alerjen besinler nasıl tanıtılmalı gibi soruların yanıtı her bebek için biraz farklıdır.\n\nBebeğinizin gelişimini ve ailenizin düzenini dikkate alarak ek gıdaya geçiş sürecini birlikte planlıyoruz. Anne sütünün yerini değil, yanını dolduran; bebeğinizin yeni tatları güvenle keşfetmesini sağlayan bir yol haritası hazırlıyoruz.",
        audience: [
          "Ek gıdaya geçiş dönemine yaklaşan bebeklerin aileleri",
          "Hangi besine nasıl başlayacağını bilmeyen ebeveynler",
          "Alerjen besinlerin tanıtımı konusunda rehberlik isteyenler",
          "Bebeği yemek reddeden ya da yeni tatlara mesafeli olan aileler",
          "Bebek yönlendirmeli beslenme (BLW) hakkında bilgi almak isteyenler",
        ],
        included: [
          "Bebeğinizin gelişiminin, beslenme düzeninin ve aile ihtiyaçlarının konuşulduğu ön görüşme",
          "Büyüme eğrisi üzerinden boy ve kilo takibinin değerlendirilmesi",
          "Yaşa uygun besin tanıtımı, kıvam geçişleri ve alerjen besinler için adım adım plan",
          "Aile sofrasına uyumlu, pratik tarif ve öğün önerileri",
          "Düzenli takip görüşmeleriyle planın bebeğinizin gelişimine göre güncellenmesi",
        ],
        faqs: [],
        need: "Bebeğim ek gıdaya geçecek, nereden başlayacağımı bilmiyorum",
        imageAlt: "Kaşıkla püre yedirilen, kameraya bakan bebek",
        seoTitle: "Ek Gıdaya Geçiş",
        seoDescription:
          "Bebeğiniz için güvenli ve doğru bir ek gıda başlangıcı: yaşa uygun besin tanıtımı, alerjen besinler ve aileye rehberlik. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Starting Solid Foods",
        summary:
          "Age-appropriate food introduction and step-by-step guidance for the family, so your baby makes a safe, sound start on solid foods.",
        intro:
          "Starting solids is one of the most exciting stages of your baby's feeding journey, and one that raises the most questions. When to start, which foods to offer in which order, what texture to aim for and how to introduce allergenic foods: the answers are a little different for every baby.\n\nWe plan the move to solid foods together, taking your baby's development and your family's routine into account. We prepare a roadmap that complements breast milk rather than replacing it, and lets your baby discover new tastes with confidence.",
        audience: [
          "Families whose baby is approaching the start of solid foods",
          "Parents who aren't sure which foods to start with, or how",
          "Those who want guidance on introducing allergenic foods",
          "Families whose baby refuses food or is wary of new tastes",
          "Those who want to learn about baby-led weaning (BLW)",
        ],
        included: [
          "A first consultation about your baby's development, feeding routine and your family's needs",
          "Height and weight assessed on growth charts",
          "A step-by-step plan for age-appropriate foods, texture changes and allergenic foods",
          "Practical recipes and meal ideas that fit the family table",
          "Regular follow-up sessions that update the plan as your baby grows",
        ],
        faqs: [],
        need: "My baby is about to start solids and I don't know where to begin",
        imageAlt: "A baby looking at the camera while being fed purée from a spoon",
        seoTitle: "Starting Solid Foods",
        seoDescription:
          "A safe, sound start on solid foods for your baby: age-appropriate food introduction, allergenic foods and guidance for the family. Nilüfer, Bursa and online.",
      },
    },
  },
  "okul-cagi-cocuk-beslenmesi": {
    image: okulCagi,
    featured: true,
    text: {
      tr: {
        title: "Okul Çağı Çocuk Beslenmesi",
        summary:
          "Büyüme, gelişme ve okul başarısını destekleyen; çocuğunuzun severek yiyebileceği, aile sofrasına kolayca uyan öğün düzeni.",
        intro:
          "Çocukluk, ömür boyu sürecek beslenme alışkanlıklarının temelidir. Okul çağında dengeli beslenme; büyümeyi, dikkati, enerjiyi ve bağışıklığı doğrudan etkiler.\n\nÇocuğunuzun ihtiyaçlarını, damak zevkini ve okul düzenini birlikte ele alıyoruz. Seçici yeme, beslenme çantası, ara öğünler ve ekran başında yemek gibi günlük zorluklara gerçekçi çözümler üretiyor; tüm aileye uyan, uygulanabilir bir düzen planlıyoruz.",
        audience: [
          "Çocuğunun öğün düzenini kurmak isteyen aileler",
          "Seçici yeme alışkanlığı olan çocuklar",
          "Yaşına göre kilosu düşük ya da yüksek olan çocuklar",
          "Beslenme çantası ve okul öğünleri için fikir arayan aileler",
          "Ailece daha dengeli beslenmek isteyenler",
        ],
        included: [
          "Çocuğunuzun beslenme alışkanlıklarının ve aile düzeninin konuşulduğu ön görüşme",
          "Büyüme eğrisi üzerinden boy ve kilo takibinin değerlendirilmesi",
          "Gerekli durumlarda kan tahlili sonuçlarının birlikte yorumlanması",
          "Çocuğunuzun yaşına ve zevkine uygun öğün, ara öğün ve beslenme çantası planı",
          "Düzenli takip görüşmeleriyle planın büyüme sürecine göre güncellenmesi",
        ],
        faqs: [],
        need: "Okula giden çocuğumun beslenmesi için destek arıyorum",
        imageAlt: "Sandviç, salatalık, domates ve turp konmuş bir beslenme kutusu",
        seoTitle: "Okul Çağı Çocuk Beslenmesi",
        seoDescription:
          "Okul çağındaki çocuklar için büyümeyi ve okul başarısını destekleyen, seçici yemeye çözüm sunan beslenme danışmanlığı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "School-Age Child Nutrition",
        summary:
          "A meal routine that supports growth, development and learning at school, that your child enjoys eating and that fits easily at the family table.",
        intro:
          "Childhood lays the foundation for lifelong eating habits. At school age, balanced eating has a direct effect on growth, attention, energy and immunity.\n\nWe look at your child's needs, tastes and school routine together. We find realistic answers to everyday challenges such as picky eating, lunchboxes, snacks and eating in front of a screen, and plan a practical routine that suits the whole family.",
        audience: [
          "Parents who want to set up regular meals for their child",
          "Children who are picky eaters",
          "Children whose weight is low or high for their age",
          "Parents looking for lunchbox and school meal ideas",
          "Families who want to eat in a more balanced way together",
        ],
        included: [
          "A first consultation about your child's eating habits and your family routine",
          "Height and weight assessed on growth charts",
          "Blood test results interpreted together when needed",
          "A meal, snack and lunchbox plan suited to your child's age and tastes",
          "Regular follow-up sessions that update the plan as your child grows",
        ],
        faqs: [],
        need: "I'm looking for support with my school-age child's meals",
        imageAlt: "A lunchbox with a sandwich, cucumber, tomatoes and radishes",
        seoTitle: "School-Age Child Nutrition",
        seoDescription:
          "Nutrition counselling for school-age children that supports growth and learning and helps with picky eating. Nilüfer, Bursa and online.",
      },
    },
  },
  "ergen-beslenmesi": {
    image: ergen,
    focus: "30% 35%",
    text: {
      tr: {
        title: "Ergen Beslenmesi",
        summary:
          "Hızlı büyüme dönemine uygun, beden algısını da gözeten; gencin kendi seçimleriyle sürdürebileceği dengeli beslenme.",
        intro:
          "Ergenlik, hızlı büyüme ve gelişmenin yaşandığı, enerji ve besin öğesi ihtiyacının en yüksek olduğu dönemlerden biridir. Bu dönemde okul temposu, spor, sosyal hayat ve sosyal medyanın etkisiyle beslenme alışkanlıkları kolayca dengesini kaybedebilir.\n\nGencin kendisini sürecin merkezine alıyor, yasaklar yerine bilgi ve seçenek sunuyoruz. Beden algısını ve yemekle ilişkisini gözeterek, aileyle iş birliği içinde dengeli ve sürdürülebilir bir beslenme düzeni oluşturuyoruz.",
        audience: [
          "Büyüme döneminde dengeli beslenmek isteyen gençler",
          "Kilo kontrolünde desteğe ihtiyaç duyan ergenler",
          "Sınav döneminde dikkat ve enerjisini korumak isteyen öğrenciler",
          "Düzenli spor yapan genç sporcular",
          "Gencinin beslenmesi konusunda endişe duyan aileler",
        ],
        included: [
          "Gencin beslenme alışkanlıklarının, okul ve sosyal düzeninin konuşulduğu ön görüşme",
          "Büyüme eğrisi üzerinden boy ve kilo takibinin değerlendirilmesi",
          "Gerekli durumlarda kan tahlili sonuçlarının birlikte yorumlanması",
          "Gencin kendi tercihleriyle oluşturulan, kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleri ve gerektiğinde aileyle ortak görüşmeler",
        ],
        faqs: [],
        need: "Ergenlik çağındaki çocuğum için destek istiyorum",
        imageAlt: "Önünde meyve ve sebze sepeti olan, masada oturan genç bir kız",
        seoTitle: "Ergen Beslenmesi",
        seoDescription:
          "Ergenlik döneminde büyümeyi destekleyen, beden algısını gözeten ve gencin sürdürebileceği dengeli beslenme planı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Adolescent Nutrition",
        summary:
          "Balanced eating suited to a period of fast growth, mindful of body image, that teenagers can keep up through their own choices.",
        intro:
          "Adolescence is a time of rapid growth and development, when the need for energy and nutrients is at one of its highest points. School pressure, sport, social life and social media can easily throw eating habits off balance at this age.\n\nWe put the young person at the centre of the process and offer knowledge and options instead of bans. Mindful of body image and their relationship with food, and working together with the family, we build a balanced way of eating they can keep up.",
        audience: [
          "Teenagers who want to eat in a balanced way while they grow",
          "Adolescents who need support with weight",
          "Students who want to keep their focus and energy up during exams",
          "Young athletes who train regularly",
          "Parents worried about their teenager's eating",
        ],
        included: [
          "A first consultation about the teenager's eating habits, school and social routine",
          "Height and weight assessed on growth charts",
          "Blood test results interpreted together when needed",
          "A personal nutrition plan built with the teenager's own preferences",
          "Regular follow-up sessions, with joint sessions with the family when needed",
        ],
        faqs: [],
        need: "I'd like support for my teenager",
        imageAlt: "A teenage girl sitting at a table behind a basket of fruit and vegetables",
        seoTitle: "Adolescent Nutrition",
        seoDescription:
          "A balanced nutrition plan for adolescence that supports growth, is mindful of body image and that teenagers can keep up. Nilüfer, Bursa and online.",
      },
    },
  },
  "kadin-sagligi-ve-menopoz": {
    image: kadinSagligi,
    focus: "60% 45%",
    text: {
      tr: {
        title: "Kadın Sağlığı, PMOS ve Menopoz",
        summary:
          "PMOS (PCOS), hormonal denge ve menopoz döneminde vücudunuzun değişen ihtiyaçlarına göre planlanan kişiye özgü beslenme.",
        intro:
          "Kadın sağlığı, yaşamın her döneminde farklı ihtiyaçlar doğurur. Düzensiz adet, adet öncesi şikayetler, PMOS ve menopoz gibi süreçlerde beslenme, hormonal ve metabolik dengeyi desteklemenin önemli bir parçasıdır.\n\nUzun yıllar polikistik over sendromu (PCOS) olarak bilinen durum, 2026'da uluslararası uzman uzlaşısıyla poliendokrin metabolik over sendromu (PMOS) olarak yeniden adlandırıldı. Yeni ad, bu durumun yalnızca yumurtalıklarla ilgili olmadığını; insülin direnci ve metabolizmayla da yakından ilişkili olduğunu vurgular. Tanınız ve tedaviniz değişmedi; değişen, bu durumun artık tüm vücudu ilgilendiren bir sendrom olarak ele alınması.\n\nBu yüzden beslenme, PMOS yönetiminin en güçlü araçlarından biridir. PMOS'ta insülin direnci, kilo yönetimi ve adet düzenine; menopozda ise değişen metabolizmaya, kemik sağlığına, uyku ve kilo dengesine odaklanan bir plan hazırlıyoruz. Tüm süreci hekiminizin takibiyle uyumlu biçimde yürütüyoruz.",
        audience: [
          "PMOS (PCOS) tanısı alan kadınlar",
          "PMOS ile birlikte insülin direnci, kilo artışı ya da düzensiz adet yaşayanlar",
          "Hormonal dengesini beslenmeyle desteklemek isteyenler",
          "Menopoz döneminde kilo artışı, uyku ve enerji sorunları yaşayanlar",
          "Menopoz sonrası kemik ve kalp sağlığını korumak isteyenler",
        ],
        included: [
          "Sağlık geçmişinizin, adet düzeninizin ve şikâyetlerinizin konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Hormon, insülin, D vitamini ve diğer tahlil sonuçlarının birlikte yorumlanması",
          "PMOS'ta insülin direncini ve hormonal dengeyi destekleyen, menopozda ise yaşam dönemine uygun kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle planın güncellenmesi",
        ],
        faqs: [],
        need: "PMOS (PCOS) tanım var ya da menopoz dönemindeyim",
        imageAlt: "Pencere önünde elinde bir fincan çayla duran kadın",
        seoTitle: "PMOS (PCOS) ve Menopozda Beslenme",
        seoDescription:
          "PMOS (eski adıyla PCOS), hormonal denge ve menopoz döneminde insülin direnci, kilo ve kemik sağlığını destekleyen beslenme. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Women's Health, PMOS and Menopause",
        summary:
          "Personal nutrition planned around your body's changing needs with PMOS (PCOS), hormonal balance and menopause.",
        intro:
          "Women's health brings different needs at every stage of life. With irregular periods, premenstrual complaints, PMOS and menopause, nutrition is an important part of supporting hormonal and metabolic balance.\n\nThe condition long known as polycystic ovary syndrome (PCOS) was renamed polyendocrine metabolic ovarian syndrome (PMOS) in 2026 by international expert consensus. The new name stresses that it is not only about the ovaries but is closely linked to insulin resistance and metabolism. Your diagnosis and treatment have not changed; what has changed is that the condition is now seen as a syndrome that concerns the whole body.\n\nThat is why nutrition is one of the strongest tools for managing PMOS. With PMOS we focus on insulin resistance, weight management and cycle regularity; in menopause, on changing metabolism, bone health, sleep and weight balance. We run the whole process in line with your doctor's care.",
        audience: [
          "Women diagnosed with PMOS (PCOS)",
          "Women with PMOS who also have insulin resistance, weight gain or irregular periods",
          "Women who want to support their hormonal balance through nutrition",
          "Women with weight gain, sleep or energy problems during menopause",
          "Women who want to protect their bone and heart health after menopause",
        ],
        included: [
          "A first consultation about your health history, menstrual cycle and complaints",
          "Height, weight and circumference measurements, and body composition analysis",
          "Hormone, insulin, vitamin D and other test results interpreted together",
          "A personal nutrition plan that supports insulin sensitivity and hormonal balance with PMOS, or suits your stage of life in menopause",
          "Regular follow-up sessions that update the plan",
        ],
        faqs: [],
        need: "I have PMOS (PCOS) or I'm going through menopause",
        imageAlt: "A woman standing by a window holding a cup of tea",
        seoTitle: "Nutrition for PMOS (PCOS) and Menopause",
        seoDescription:
          "Nutrition for PMOS (formerly PCOS), hormonal balance and menopause that supports insulin resistance, weight and bone health. Nilüfer, Bursa and online.",
      },
    },
  },
  "ileri-yas-beslenmesi": {
    image: ileriYas,
    focus: "60% 40%",
    text: {
      tr: {
        title: "İleri Yaş Beslenmesi",
        summary:
          "Kas gücünü, enerjiyi ve yaşam kalitesini korumaya yönelik; ileri yaşın ihtiyaçlarına uygun, günlük hayata kolayca uyan plan ve takip.",
        intro:
          "İleri yaşta beslenme; kas gücünü, kemik sağlığını, enerjiyi ve yaşam kalitesini korumanın temel parçasıdır. Bu dönemde iştah azalabilir, çiğneme ve yutma zorlaşabilir, susama hissi azalabilir ve kullanılan ilaçlar beslenmeyi etkileyebilir.\n\nTüm bu ihtiyaçları dikkate alarak sade, kolay hazırlanan ve uygulanabilir bir plan hazırlıyoruz. Gerektiğinde aile bireylerini de sürece dahil ediyoruz.",
        audience: [
          "65 yaş ve üzeri bireyler",
          "İştah kaybı ya da istemsiz kilo kaybı yaşayanlar",
          "Kas gücü kaybı ya da kemik erimesi riski olanlar",
          "Çiğneme veya yutma güçlüğü yaşayanlar",
          "Yakınının beslenme düzenini planlamak isteyen aileler",
        ],
        included: [
          "Sağlık geçmişinin, kullanılan ilaçların ve beslenme alışkanlıklarının konuşulduğu ön görüşme",
          "Kilo takibi ve beslenme durumunun değerlendirilmesi",
          "Kan tahlili sonuçlarının birlikte yorumlanması",
          "Kas ve kemik sağlığını destekleyen, kolay uygulanabilir beslenme planı",
          "Aileyle birlikte yürütülen düzenli takip görüşmeleri",
        ],
        faqs: [],
        need: "Annem, babam ya da kendim için ileri yaşta destek istiyorum",
        imageAlt: "Ahşap masa başında kahvaltı eden, dedeyle torunların bulunduğu bir aile",
        seoTitle: "İleri Yaş Beslenmesi",
        seoDescription:
          "İleri yaşta kas gücünü, kemik sağlığını ve yaşam kalitesini korumaya yönelik, kolay uygulanabilir beslenme planı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Senior Nutrition",
        summary:
          "A plan and follow-up suited to the needs of later life, aimed at keeping muscle strength, energy and quality of life, and easy to fit into everyday routines.",
        intro:
          "In later life, nutrition is key to keeping muscle strength, bone health, energy and quality of life. Appetite may fall, chewing and swallowing may become harder, thirst may fade and medicines may affect eating.\n\nWe take all these needs into account and prepare a simple, easy-to-prepare and practical plan. When it helps, we involve family members in the process too.",
        audience: [
          "People aged 65 and over",
          "People with a loss of appetite or unintended weight loss",
          "People losing muscle strength or at risk of osteoporosis",
          "People who have difficulty chewing or swallowing",
          "Families who want to plan a loved one's meals",
        ],
        included: [
          "A first consultation about health history, medicines and eating habits",
          "Weight monitoring and an assessment of nutritional status",
          "Blood test results interpreted together",
          "An easy-to-follow nutrition plan that supports muscle and bone health",
          "Regular follow-up sessions carried out together with the family",
        ],
        faqs: [],
        need: "I want support for myself or an older parent",
        imageAlt: "A family with a grandfather and grandchildren having breakfast at a wooden table",
        seoTitle: "Senior Nutrition",
        seoDescription:
          "An easy-to-follow nutrition plan for later life that helps keep muscle strength, bone health and quality of life. Nilüfer, Bursa and online.",
      },
    },
  },
  "diyabette-beslenme": {
    image: diyabet,
    featured: true,
    text: {
      tr: {
        title: "Diyabette Beslenme",
        summary:
          "Kan şekeri dengesine uygun öğün planı ve karbonhidrat sayımı eğitimi; tahlil sonuçlarınız ve hekiminizin önerileriyle birlikte değerlendirilir.",
        intro:
          "Diyabette doğru öğün planı, kan şekerini dengede tutmanın ve uzun vadeli sağlığı korumanın temelidir. Ne yediğiniz kadar ne zaman ve ne miktarda yediğiniz de kan şekerinizi doğrudan etkiler.\n\nKarbonhidrat sayımını birlikte öğreniyor, öğünlerinizi yaşamınıza, kullandığınız ilaçlara ya da insüline ve hekiminizin önerilerine uygun biçimde düzenliyoruz. Amacımız yasaklarla dolu bir liste değil, kan şekerinizi dengede tutarken keyifle sürdürebileceğiniz bir düzen.",
        audience: [
          "Tip 1 diyabeti olan çocuklar, gençler ve yetişkinler",
          "Tip 2 diyabet tanısı alanlar",
          "Gebelik diyabeti tanısı alanlar",
          "İnsülin tedavisi kullanıp karbonhidrat sayımını öğrenmek isteyenler",
          "Diyabete bağlı kalp, böbrek ve göz sorunları riskini azaltmak isteyenler",
        ],
        included: [
          "Sağlık geçmişinizin, kullandığınız ilaçların ya da insülinin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Açlık kan şekeri, HbA1c ve kan şekeri ölçüm kayıtlarınızın birlikte yorumlanması",
          "Karbonhidrat sayımı eğitimi ve kan şekerine uygun öğün planı",
          "Düzenli takip görüşmeleriyle kan şekeri değerlerine göre planın güncellenmesi",
        ],
        faqs: [],
        need: "Diyabetim var, kan şekerimi dengede tutmak istiyorum",
        imageAlt: "Sebzeli bir yemek tabağının önünde kan şekeri ölçüm cihazı",
        seoTitle: "Diyabette Beslenme ve Karbonhidrat Sayımı",
        seoDescription:
          "Tip 1, tip 2 ve gebelik diyabetinde kan şekerine uygun öğün planı ve karbonhidrat sayımı eğitimi. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Diabetes Nutrition",
        summary:
          "A meal plan that supports steady blood sugar, with carbohydrate counting education; reviewed together with your test results and your doctor's advice.",
        intro:
          "In diabetes, the right meal plan is the basis for keeping blood sugar steady and protecting long-term health. When and how much you eat affects your blood sugar as directly as what you eat.\n\nWe learn carbohydrate counting together and arrange your meals to suit your life, your medicines or insulin, and your doctor's advice. The goal is not a list full of bans but a routine you can enjoy while keeping your blood sugar steady.",
        audience: [
          "Children, young people and adults with type 1 diabetes",
          "People diagnosed with type 2 diabetes",
          "People diagnosed with gestational diabetes",
          "People on insulin who want to learn carbohydrate counting",
          "People who want to lower their risk of diabetes-related heart, kidney and eye problems",
        ],
        included: [
          "A first consultation about your health history, your medicines or insulin and your eating habits",
          "Height, weight and circumference measurements, and body composition analysis",
          "Your fasting blood sugar, HbA1c and blood glucose records interpreted together",
          "Carbohydrate counting education and a meal plan that suits your blood sugar",
          "Regular follow-up sessions that update the plan according to your blood sugar",
        ],
        faqs: [],
        need: "I have diabetes and want to keep my blood sugar steady",
        imageAlt: "A blood glucose meter in front of a plate of vegetables",
        seoTitle: "Diabetes Nutrition and Carbohydrate Counting",
        seoDescription:
          "A meal plan that suits your blood sugar and carbohydrate counting education for type 1, type 2 and gestational diabetes. Nilüfer, Bursa and online.",
      },
    },
  },
  "insulin-direncinde-beslenme": {
    image: insulinDirenci,
    text: {
      tr: {
        title: "İnsülin Direncinde Beslenme",
        summary:
          "Kan şekeri dalgalanmalarını azaltan, sık acıkma ve tatlı krizlerini dengeleyen; PMOS (PCOS) ile ilişkili insülin direncini de gözeten sürdürülebilir öğün düzeni.",
        intro:
          "İnsülin direnci, vücudun insüline yeterince yanıt vermediği ve kan şekerini dengede tutmak için daha fazla insülin üretmek zorunda kaldığı bir durumdur. Kilo vermekte zorlanma, yemekten sonra yorgunluk, sık acıkma ve tatlı krizleri en sık görülen belirtiler arasındadır. Zamanında ele alınmadığında gizli şekere (prediyabet) ve tip 2 diyabete zemin hazırlayabilir.\n\nİnsülin direnci, yeni adıyla PMOS (PCOS) olan kadınların büyük bölümünde de görülür ve bu sendromun temel taşlarından biridir. Ancak normal kilodaki kişilerde de ortaya çıkabilir.\n\nTahlil sonuçlarınızı ve günlük düzeninizi birlikte değerlendirerek, kan şekerinizi dengede tutan ve sizi uzun süre tok hissettiren bir öğün planı hazırlıyoruz. Katı yasaklar yerine, yaşamınıza uyan ve sürdürebileceğiniz alışkanlıklar kazanmanızı hedefliyoruz.",
        audience: [
          "İnsülin direnci ya da gizli şeker (prediyabet) tanısı alanlar",
          "PMOS (PCOS) ile birlikte insülin direnci olan kadınlar",
          "Kilo vermekte zorlanan, sık acıkan ya da tatlı krizi yaşayanlar",
          "Yemekten sonra yorgunluk ve uyku hali yaşayanlar",
          "Ailesinde diyabet öyküsü olup riskini azaltmak isteyenler",
        ],
        included: [
          "Sağlık geçmişinizin, şikâyetlerinizin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo, bel çevresi ölçümleri ve vücut analizi",
          "Açlık kan şekeri, insülin, HbA1c ve varsa insülin direnci testlerinin birlikte yorumlanması",
          "Kan şekerini dengeleyen, tok tutan ve yaşamınıza uyan kişiye özgü öğün planı",
          "Düzenli takip görüşmeleriyle tahlil değerlerinize göre planın güncellenmesi",
        ],
        faqs: [],
        need: "İnsülin direncim var, sık acıkıyor ve kilo vermekte zorlanıyorum",
        imageAlt: "Beyaz tabakta balık, pirinç pilavı, fırınlanmış brüksel lahanası ve domates",
        seoTitle: "İnsülin Direncinde Beslenme",
        seoDescription:
          "İnsülin direnci, gizli şeker ve PMOS (PCOS) ile ilişkili insülin direncinde kan şekerini dengeleyen kişiye özgü beslenme. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Nutrition for Insulin Resistance",
        summary:
          "A sustainable meal routine that smooths out blood sugar swings and eases frequent hunger and sugar cravings, including insulin resistance linked to PMOS (PCOS).",
        intro:
          "Insulin resistance is a condition in which the body doesn't respond well enough to insulin and has to produce more of it to keep blood sugar steady. Difficulty losing weight, tiredness after meals, frequent hunger and sugar cravings are among the most common signs. Left unaddressed, it can pave the way for prediabetes and type 2 diabetes.\n\nInsulin resistance is also seen in most women with PMOS, the new name for PCOS, and is one of the cornerstones of the syndrome. It can, however, also appear in people of normal weight.\n\nWe review your blood tests and daily routine together and prepare a meal plan that keeps your blood sugar steady and keeps you full for longer. Instead of strict bans, the aim is habits that fit your life and that you can keep up.",
        audience: [
          "People diagnosed with insulin resistance or prediabetes",
          "Women with PMOS (PCOS) and insulin resistance",
          "People who struggle to lose weight, feel hungry often or have sugar cravings",
          "People who feel tired and sleepy after meals",
          "People with a family history of diabetes who want to lower their risk",
        ],
        included: [
          "A first consultation about your health history, complaints and eating habits",
          "Height, weight and waist measurements, and body composition analysis",
          "Fasting blood sugar, insulin, HbA1c and any insulin resistance tests interpreted together",
          "A personal meal plan that steadies blood sugar, keeps you full and fits your life",
          "Regular follow-up sessions that update the plan according to your test results",
        ],
        faqs: [],
        need: "I have insulin resistance, feel hungry often and struggle to lose weight",
        imageAlt: "Fish, rice, roasted Brussels sprouts and tomatoes on a white plate",
        seoTitle: "Nutrition for Insulin Resistance",
        seoDescription:
          "Personal nutrition that steadies blood sugar with insulin resistance, prediabetes and insulin resistance linked to PMOS (PCOS). Nilüfer, Bursa and online.",
      },
    },
  },
  "hastaliklarda-beslenme": {
    image: hastalik,
    featured: true,
    text: {
      tr: {
        title: "Hastalıklarda Beslenme",
        summary:
          "Sağlık durumunuza ve bireysel gereksinimlerinize uygun planlama; tahlil sonuçlarınız ve hekiminizin önerileri birlikte değerlendirilir.",
        intro:
          "Birçok sağlık durumunda beslenme, tıbbi tedavinin önemli bir destekçisidir. Doğru planlanmış bir beslenme düzeni, değerlerinizi dengelemenize ve kendinizi daha iyi hissetmenize yardımcı olabilir.\n\nTahlil sonuçlarınızı ve hekiminizin önerilerini birlikte değerlendirerek size özel bir beslenme planı oluşturuyoruz. Kalp-damar hastalıkları, yüksek kolesterol ve tansiyon, tiroid hastalıkları, karaciğer yağlanması, böbrek hastalıkları, anemi, gut ve onkolojik süreçler bu alanda destek verdiğimiz başlıca durumlardır.",
        audience: [
          "Kolesterol, trigliserit ya da tansiyon değerleri yüksek olanlar",
          "Hashimoto veya hipotiroidi gibi tiroid hastalığı olanlar",
          "Karaciğer yağlanması ya da böbrek hastalığı tanısı alanlar",
          "Demir, B12 veya D vitamini eksikliği yaşayanlar",
          "Kanser tedavisi sürecinde beslenme desteğine ihtiyaç duyanlar",
          "Hekiminin beslenme düzenlemesi önerdiği kişiler",
        ],
        included: [
          "Tanınızın, kullandığınız ilaçların ve hekiminizin önerilerinin konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "Sağlık durumunuza ve tedavinize uygun, kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle değerlerinize göre planın güncellenmesi",
        ],
        faqs: [],
        need: "Bir sağlık sorunum ve tahlil sonuçlarım var",
        imageAlt: "Açık mavi zemin üzerinde bir steteskop",
        seoTitle: "Hastalıklarda Beslenme",
        seoDescription:
          "Kolesterol, tansiyon, tiroid, karaciğer, böbrek ve diğer sağlık durumlarında tedaviyi destekleyen kişiye özgü beslenme. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Nutrition for Health Conditions",
        summary:
          "Planning suited to your health and individual needs; your test results and your doctor's recommendations are reviewed together.",
        intro:
          "In many health conditions, nutrition is an important support for medical treatment. A well-planned way of eating can help bring your values into balance and help you feel better.\n\nWe review your blood tests and your doctor's recommendations together and build a nutrition plan for you. Heart and vascular disease, high cholesterol and blood pressure, thyroid disease, fatty liver, kidney disease, anaemia, gout and cancer care are the main conditions we support.",
        audience: [
          "People with high cholesterol, triglycerides or blood pressure",
          "People with thyroid disease such as Hashimoto's or hypothyroidism",
          "People diagnosed with fatty liver or kidney disease",
          "People with iron, B12 or vitamin D deficiency",
          "People who need nutrition support during cancer treatment",
          "People whose doctor has recommended changes to their diet",
        ],
        included: [
          "A first consultation about your diagnosis, your medicines and your doctor's recommendations",
          "Height, weight and circumference measurements, and body composition analysis",
          "Your blood test results interpreted together",
          "A personal nutrition plan suited to your health and your treatment",
          "Regular follow-up sessions that update the plan according to your values",
        ],
        faqs: [],
        need: "I have a health condition and blood test results",
        imageAlt: "A stethoscope on a light blue background",
        seoTitle: "Nutrition for Health Conditions",
        seoDescription:
          "Personal nutrition that supports treatment for cholesterol, blood pressure, thyroid, liver, kidney and other health conditions. Nilüfer, Bursa and online.",
      },
    },
  },
  "sindirim-sistemi-sagligi": {
    image: sindirim,
    focus: "50% 65%",
    text: {
      tr: {
        title: "Sindirim Sistemi Sağlığı",
        summary:
          "Reflü, gastrit, şişkinlik, kabızlık ve irritabl bağırsak sendromu (IBS) gibi şikayetlerde sindirimi rahatlatan kişiye özgü beslenme.",
        intro:
          "Şişkinlik, gaz, mide yanması, kabızlık ya da ishal gibi sindirim şikâyetleri günlük yaşamı önemli ölçüde etkileyebilir. Bu şikâyetlerin pek çoğunda neyi, ne zaman ve nasıl yediğimiz belirleyici bir rol oynar.\n\nŞikayetlerinizi ve hekiminizin değerlendirmesini birlikte ele alarak tetikleyici besinleri belirliyor, sindiriminizi rahatlatan bir öğün düzeni kuruyoruz. IBS için düşük FODMAP diyeti gibi kanıta dayalı yöntemleri, gereksiz kısıtlamalara yol açmadan ve aşamalı olarak uyguluyoruz.",
        audience: [
          "Reflü ya da gastrit şikâyeti yaşayanlar",
          "Sık şişkinlik, gaz ve karın ağrısı yaşayanlar",
          "İrritabl bağırsak sendromu (IBS) tanısı alanlar",
          "Kronik kabızlık ya da ishal sorunu yaşayanlar",
          "Bağırsak sağlığını beslenmeyle desteklemek isteyenler",
        ],
        included: [
          "Şikâyetlerinizin, sağlık geçmişinizin ve yeme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Besin ve şikâyet günlüğüyle tetikleyici besinlerin belirlenmesi",
          "Kan tahlili ve varsa hekim raporlarının birlikte değerlendirilmesi",
          "Sindirimi rahatlatan, gerektiğinde düşük FODMAP gibi yöntemlerle desteklenen beslenme planı",
          "Düzenli takip görüşmeleriyle besinlerin aşamalı olarak yeniden eklenmesi",
        ],
        faqs: [],
        need: "Şişkinlik, reflü ya da kabızlık yaşıyorum",
        imageAlt: "Böğürtlen ve granolayla hazırlanmış bir kâse yoğurt",
        seoTitle: "Sindirim Sistemi Sağlığı ve IBS'de Beslenme",
        seoDescription:
          "Reflü, gastrit, şişkinlik, kabızlık ve IBS'de sindirimi rahatlatan, düşük FODMAP gibi kanıta dayalı yöntemlerle beslenme. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Digestive Health",
        summary:
          "Personal nutrition that eases digestion with complaints such as reflux, gastritis, bloating, constipation and irritable bowel syndrome (IBS).",
        intro:
          "Digestive complaints such as bloating, gas, heartburn, constipation or diarrhoea can have a real effect on daily life. In many of them, what, when and how we eat plays a decisive role.\n\nWe look at your complaints and your doctor's assessment together, identify trigger foods and build a meal routine that eases your digestion. For IBS we apply evidence-based approaches such as the low-FODMAP diet step by step, without unnecessary restrictions.",
        audience: [
          "People with reflux or gastritis",
          "People with frequent bloating, gas and abdominal pain",
          "People diagnosed with irritable bowel syndrome (IBS)",
          "People with chronic constipation or diarrhoea",
          "People who want to support their gut health through nutrition",
        ],
        included: [
          "A first consultation about your complaints, health history and eating habits",
          "Trigger foods identified with a food and symptom diary",
          "Blood tests and any medical reports reviewed together",
          "A nutrition plan that eases digestion, supported by approaches such as low-FODMAP when needed",
          "Regular follow-up sessions to reintroduce foods step by step",
        ],
        faqs: [],
        need: "I have bloating, reflux or constipation",
        imageAlt: "A bowl of yoghurt with blackberries and granola",
        seoTitle: "Digestive Health and Nutrition for IBS",
        seoDescription:
          "Nutrition that eases digestion with reflux, gastritis, bloating, constipation and IBS, using evidence-based approaches such as low-FODMAP. Nilüfer, Bursa and online.",
      },
    },
  },
  "besin-alerjileri-ve-intoleranslar": {
    image: alerji,
    focus: "55% 50%",
    text: {
      tr: {
        title: "Besin Alerjileri ve İntoleranslar",
        summary:
          "Besin alerjisi, laktoz intoleransı ve çölyakta besin eksikliğine yol açmadan güvenli ve keyifli beslenmenin yolu.",
        intro:
          "Besin alerjisi, laktoz intoleransı ya da çölyak tanısı aldığınızda bazı besinleri hayatınızdan çıkarmanız gerekebilir. Ancak doğru planlanmayan kısıtlamalar, kalsiyum, demir, B vitaminleri ve lif gibi önemli besin öğelerinde eksikliğe yol açabilir.\n\nHekiminizin koyduğu tanıya göre, hangi besinlerden kaçınmanız gerektiğini ve yerine neleri tüketebileceğinizi birlikte planlıyoruz. Etiket okuma, çapraz bulaşma ve dışarıda yemek gibi günlük konularda pratik bilgilerle beslenmenizi güvenli ve keyifli hale getiriyoruz.",
        audience: [
          "Besin alerjisi tanısı alan yetişkinler ve çocuklar",
          "Laktoz intoleransı yaşayanlar",
          "Çölyak hastalığı nedeniyle glutensiz beslenmesi gerekenler",
          "Birden fazla besinden kaçınmak zorunda olup beslenmesi kısıtlananlar",
          "Alerjisi olan çocuğunun beslenmesini planlamak isteyen aileler",
        ],
        included: [
          "Tanınızın, şikâyetlerinizin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo ölçümleri ve çocuklarda büyüme takibi",
          "Kan tahlili ve hekim raporlarının birlikte değerlendirilmesi",
          "Besin eksikliğine yol açmayan, alternatiflerle zenginleştirilmiş beslenme planı",
          "Etiket okuma ve çapraz bulaşmadan korunma eğitimi",
        ],
        faqs: [],
        need: "Besin alerjim, laktoz intoleransım ya da çölyakım var",
        imageAlt: "İki kap arasında, alerjen besinleri renkli simgelerle gösteren bilgi kartı",
        seoTitle: "Besin Alerjileri, Laktoz İntoleransı ve Çölyakta Beslenme",
        seoDescription:
          "Besin alerjisi, laktoz intoleransı ve çölyakta besin eksikliğine yol açmayan, güvenli ve keyifli beslenme planı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Food Allergies and Intolerances",
        summary:
          "How to eat safely and enjoyably with a food allergy, lactose intolerance or coeliac disease, without running short of nutrients.",
        intro:
          "When you are diagnosed with a food allergy, lactose intolerance or coeliac disease, you may need to cut some foods out of your life. Restrictions that aren't well planned, however, can lead to shortfalls in important nutrients such as calcium, iron, B vitamins and fibre.\n\nBased on your doctor's diagnosis, we plan together which foods you need to avoid and what you can eat instead. With practical guidance on everyday matters such as reading labels, cross-contamination and eating out, we make your diet safe and enjoyable.",
        audience: [
          "Adults and children diagnosed with a food allergy",
          "People with lactose intolerance",
          "People who need a gluten-free diet because of coeliac disease",
          "People whose diet is restricted because they must avoid several foods",
          "Parents who want to plan meals for a child with allergies",
        ],
        included: [
          "A first consultation about your diagnosis, complaints and eating habits",
          "Height and weight measurements, and growth monitoring for children",
          "Blood tests and medical reports reviewed together",
          "A nutrition plan enriched with alternatives that doesn't leave you short of nutrients",
          "Training in reading labels and avoiding cross-contamination",
        ],
        faqs: [],
        need: "I have a food allergy, lactose intolerance or coeliac disease",
        imageAlt: "An allergen information card with colourful icons between two containers",
        seoTitle: "Food Allergies, Lactose Intolerance and Coeliac Disease",
        seoDescription:
          "A safe, enjoyable nutrition plan for food allergies, lactose intolerance and coeliac disease that doesn't leave you short of nutrients. Nilüfer, Bursa and online.",
      },
    },
  },
  "sporcu-beslenmesi": {
    image: sporcu,
    focus: "55% 50%",
    text: {
      tr: {
        title: "Sporcu Beslenmesi",
        summary:
          "Antrenman programınıza, hedeflerinize ve spor dalınıza göre performansı ve toparlanmayı destekleyen beslenme.",
        intro:
          "Antrenmanın verimi, büyük ölçüde onu destekleyen beslenmeye bağlıdır. Doğru zamanda alınan enerji, protein ve sıvı; performansı, dayanıklılığı ve antrenman sonrası toparlanmayı doğrudan etkiler.\n\nSpor dalınızı, antrenman yoğunluğunuzu ve hedeflerinizi birlikte değerlendirerek antrenman öncesi, sırası ve sonrası için kişiye özgü bir plan hazırlıyoruz. Takviye kullanımını da ihtiyacınıza göre, bilimsel kanıtlar ışığında birlikte ele alıyoruz.",
        audience: [
          "Performansını artırmak isteyen amatör ve profesyonel sporcular",
          "Kas kütlesini artırmak ya da yağ oranını azaltmak isteyenler",
          "Maraton, bisiklet veya triatlon gibi dayanıklılık sporlarıyla ilgilenenler",
          "Müsabaka dönemine hazırlanan sporcular",
          "Takviye kullanımı konusunda doğru bilgi almak isteyenler",
        ],
        included: [
          "Antrenman programınızın, hedeflerinizin ve beslenme alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "Antrenman öncesi, sırası ve sonrası için kişiye özgü beslenme ve sıvı planı",
          "Düzenli takip görüşmeleriyle planın antrenman dönemine göre güncellenmesi",
        ],
        faqs: [],
        need: "Spor yapıyorum, performansımı beslenmeyle desteklemek istiyorum",
        imageAlt: "Dambılların yanında elde tutulan protein içeceği",
        seoTitle: "Sporcu Beslenmesi",
        seoDescription:
          "Antrenman programınıza ve hedeflerinize göre performansı, kas gelişimini ve toparlanmayı destekleyen sporcu beslenmesi. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Sports Nutrition",
        summary:
          "Nutrition that supports performance and recovery, built around your training programme, your goals and your sport.",
        intro:
          "How much you get out of training depends largely on the nutrition behind it. Energy, protein and fluid taken at the right time have a direct effect on performance, endurance and recovery after training.\n\nWe look at your sport, your training load and your goals together and prepare a personal plan for before, during and after training. We also look at supplement use together, according to your needs and in the light of scientific evidence.",
        audience: [
          "Amateur and professional athletes who want to improve their performance",
          "People who want to build muscle or lower their body fat",
          "People who take part in endurance sports such as marathon running, cycling or triathlon",
          "Athletes preparing for competition",
          "People who want reliable information on supplements",
        ],
        included: [
          "A first consultation about your training programme, goals and eating habits",
          "Height, weight and circumference measurements, and body composition analysis",
          "Your blood test results interpreted together",
          "A personal nutrition and hydration plan for before, during and after training",
          "Regular follow-up sessions that update the plan for each training phase",
        ],
        faqs: [],
        need: "I train regularly and want my nutrition to support my performance",
        imageAlt: "A protein shake held beside a pair of dumbbells",
        seoTitle: "Sports Nutrition",
        seoDescription:
          "Sports nutrition that supports performance, muscle growth and recovery, built around your training programme and goals. Nilüfer, Bursa and online.",
      },
    },
  },
  "vejetaryen-ve-vegan-beslenme": {
    image: vegan,
    text: {
      tr: {
        title: "Vejetaryen ve Vegan Beslenme",
        summary:
          "Bitkisel beslenmede protein, B12, demir, kalsiyum ve omega-3 dengesini eksiksiz sağlayan kişiye özgü beslenme planı.",
        intro:
          "İyi planlanmış vejetaryen ve vegan beslenme, yaşamın her döneminde sağlıklı ve yeterli olabilir. Ancak hayvansal besinler azaldığında protein, B12 vitamini, demir, kalsiyum, çinko ve omega-3 gibi besin öğelerine özellikle dikkat etmek gerekir.\n\nTercihlerinizi göz önünde bulundurarak, bu besin öğelerini bitkisel kaynaklardan ve gerektiğinde takviyelerle eksiksiz karşılayan bir plan hazırlıyoruz. Bitkisel beslenmeye yeni geçenler için de adım adım bir geçiş süreci planlıyoruz.",
        audience: [
          "Vejetaryen ya da vegan beslenenler",
          "Bitkisel beslenmeye geçmek isteyenler",
          "Bitkisel beslenen gebeler, emziren anneler ve çocuklar",
          "B12 veya demir eksikliği yaşayan vejetaryen ve veganlar",
          "Bitkisel beslenen sporcular",
        ],
        included: [
          "Beslenme tercihlerinizin ve alışkanlıklarınızın konuşulduğu ön görüşme",
          "Boy, kilo, çevre ölçümleri ve vücut analizi",
          "B12, demir, D vitamini ve diğer tahlil sonuçlarının birlikte yorumlanması",
          "Tüm besin öğesi ihtiyaçlarını karşılayan, bitkisel kaynaklı kişiye özgü beslenme planı",
          "Düzenli takip görüşmeleriyle planın ve takviye ihtiyacının güncellenmesi",
        ],
        faqs: [],
        need: "Vejetaryen ya da vegan besleniyorum",
        imageAlt: "Nohut, avokado, domates ve sebzelerle hazırlanmış bir kâse",
        seoTitle: "Vejetaryen ve Vegan Beslenme",
        seoDescription:
          "Bitkisel beslenmede protein, B12, demir ve omega-3 ihtiyacını eksiksiz karşılayan kişiye özgü beslenme planı. Nilüfer, Bursa ve online.",
      },
      en: {
        title: "Vegetarian and Vegan Nutrition",
        summary:
          "A personal nutrition plan that fully covers protein, B12, iron, calcium and omega-3 on a plant-based diet.",
        intro:
          "A well-planned vegetarian or vegan diet can be healthy and adequate at every stage of life. When animal foods are reduced, however, nutrients such as protein, vitamin B12, iron, calcium, zinc and omega-3 need particular attention.\n\nWith your preferences in mind, we prepare a plan that fully meets these needs from plant sources, and with supplements where necessary. For those new to plant-based eating, we also plan a step-by-step transition.",
        audience: [
          "People who follow a vegetarian or vegan diet",
          "People who want to switch to plant-based eating",
          "Pregnant women, breastfeeding mothers and children on a plant-based diet",
          "Vegetarians and vegans with B12 or iron deficiency",
          "Athletes on a plant-based diet",
        ],
        included: [
          "A first consultation about your food preferences and habits",
          "Height, weight and circumference measurements, and body composition analysis",
          "B12, iron, vitamin D and other test results interpreted together",
          "A personal, plant-based nutrition plan that meets all your nutrient needs",
          "Regular follow-up sessions that update the plan and any need for supplements",
        ],
        faqs: [],
        need: "I follow a vegetarian or vegan diet",
        imageAlt: "A bowl of chickpeas, avocado, tomatoes and vegetables",
        seoTitle: "Vegetarian and Vegan Nutrition",
        seoDescription:
          "A personal nutrition plan that fully meets protein, B12, iron and omega-3 needs on a plant-based diet. Nilüfer, Bursa and online.",
      },
    },
  },
  "yuz-yuze-danismanlik": {
    image: "consultation",
    thumb: inPersonThumb,
    heroLead: false,
    text: {
      tr: {
        title: "Yüz Yüze Danışmanlık",
        summary:
          "Nilüfer'deki danışmanlık ofisinde birebir görüşme: ölçüm, vücut analizi, değerlendirme ve size özel plan aynı masada.",
        intro:
          "Yüz yüze görüşmede sizi yakından tanıyor, ölçümlerinizi alıyor ve beslenme planınızı birlikte oluşturuyoruz. Vücut analizi gibi cihaz gerektiren ölçümleri aynı görüşmede yapıyor, böylece başlangıç noktanızı ilk günden net bir şekilde görmenizi sağlıyorum.\n\nTakip görüşmeleri de aynı adreste devam eder. Her görüşmede ölçümlerinizi tekrarlıyor, değişimi grafiklerle izliyor ve planınızı ihtiyacınıza göre güncelliyoruz.",
        audience: [
          "Bursa'da ya da yakınında yaşayanlar",
          "Birebir, aynı masada görüşmeyi tercih edenler",
          "Ölçüm ve vücut analizini düzenli yaptırmak isteyenler",
          "Değişimini her görüşmede somut verilerle görmek isteyenler",
        ],
        included: [
          "Beslenme alışkanlıklarınızın, yaşam tarzınızın ve sağlık geçmişinizin konuşulduğu ön görüşme",
          "Boy, kilo ve çevre ölçümleri",
          "Vücut analiz cihazıyla yağ, kas ve vücut suyu ölçümü",
          "Kan tahlili sonuçlarınızın birlikte yorumlanması",
          "Yaşamınıza ve sağlık durumunuza uygun, kişiye özgü beslenme programı",
          "Her takip görüşmesinde ölçümlerin tekrarlanması ve planın güncellenmesi",
        ],
        focus: {
          title: "Görüşme nasıl geçer?",
          lead: "Sizi dinlemekle başlar, ölçümle netleşir, planla tamamlanır.",
          points: [
            { term: "Tanışma", detail: "Beslenme alışkanlıklarınızı, sağlık geçmişinizi ve hedefinizi konuşuruz." },
            {
              term: "Ölçüm",
              detail: "Boy, kilo ve çevre ölçümleri alınır; vücut analizi aynı görüşmede yapılır.",
            },
            { term: "Değerlendirme", detail: "Varsa kan tahlili sonuçlarınızı birlikte okuruz." },
            {
              term: "Plan ve takip",
              detail: "Size özel plan birlikte kurulur; takip görüşmeleri aynı adreste sürer.",
            },
          ],
        },
        faqs: [
          {
            question: "Görüşmeler nerede yapılıyor?",
            answer: "Nilüfer, Bursa'daki danışmanlık adresinde. Açık adres ve yol tarifi İletişim sayfasında.",
          },
          {
            question: "Yanımda neler getirmeliyim?",
            answer:
              "Varsa güncel kan tahlili sonuçlarınızı ve kullandığınız ilaçların listesini. Ölçüm için rahat kıyafetler yeterli.",
          },
          {
            question: "Takip görüşmelerini online sürdürebilir miyim?",
            answer:
              "Evet, isterseniz bunu birlikte planlarız. Vücut analizi gibi cihaz gerektiren ölçümler yüz yüze görüşmelerde yapılır.",
          },
        ],
        need: "Birebir görüşmek, ölçümlerimi yüz yüze yaptırmak istiyorum",
        imageAlt: PHOTOS.consultation.alt,
        seoTitle: "Yüz Yüze Diyetisyen Danışmanlığı Nilüfer, Bursa",
        seoDescription:
          "Nilüfer, Bursa'da yüz yüze diyetisyen görüşmesi: vücut analizi, ölçüm, tahlil değerlendirmesi ve kişiye özgü beslenme planı.",
      },
      en: {
        title: "In-Person Consultation",
        summary:
          "One-to-one sessions at the practice in Nilüfer: measurements, body composition analysis, assessment and your personal plan, all at the same table.",
        intro:
          "In an in-person session I get to know you closely, take your measurements and we create your nutrition plan together. I take measurements that need a device, such as body composition analysis, in the same session, so you can see your starting point clearly from day one.\n\nFollow-up sessions continue at the same address. At each one we repeat your measurements, follow the change on charts and update your plan to your needs.",
        audience: [
          "People living in or near Bursa",
          "People who prefer to meet face to face",
          "People who want regular measurements and body composition analysis",
          "People who want to see their progress in concrete figures at every session",
        ],
        included: [
          "A first consultation about your eating habits, lifestyle and health history",
          "Height, weight and circumference measurements",
          "Fat, muscle and body water measured with a body composition analyser",
          "Your blood test results interpreted together",
          "A personal nutrition programme suited to your life and health",
          "Measurements repeated and the plan updated at every follow-up session",
        ],
        focus: {
          title: "How does a session go?",
          lead: "It starts with listening, becomes clearer with measurements and ends with a plan.",
          points: [
            { term: "Getting to know you", detail: "We talk about your eating habits, health history and goals." },
            {
              term: "Measurements",
              detail:
                "Height, weight and circumferences are measured; body composition analysis is done in the same session.",
            },
            { term: "Assessment", detail: "If you have blood test results, we go through them together." },
            {
              term: "Plan and follow-up",
              detail: "Your personal plan is built together; follow-up sessions continue at the same address.",
            },
          ],
        },
        faqs: [
          {
            question: "Where do the sessions take place?",
            answer:
              "At the practice address in Nilüfer, Bursa. The full address and directions are on the Contact page.",
          },
          {
            question: "What should I bring?",
            answer:
              "Your most recent blood test results and a list of the medicines you take, if you have them. Comfortable clothes are all you need for the measurements.",
          },
          {
            question: "Can I continue my follow-ups online?",
            answer:
              "Yes, if you'd like, we plan it together. Measurements that need a device, such as body composition analysis, are done at in-person sessions.",
          },
        ],
        need: "I'd like to meet in person and have my measurements taken",
        imageAlt: "Dietitian Elif Sude Özkan during an in-person consultation",
        seoTitle: "In-Person Dietitian Consultation in Nilüfer, Bursa",
        seoDescription:
          "In-person dietitian sessions in Nilüfer, Bursa: body composition analysis, measurements, a review of your blood tests and a personal nutrition plan.",
      },
    },
  },
  "online-beslenme-danismanligi": {
    image: "onlineConsultation",
    thumb: onlineThumb,
    text: {
      tr: {
        title: "Online Danışmanlık",
        summary:
          "Türkiye'nin ve dünyanın her yerinden görüntülü görüşmeyle: aynı değerlendirme, kişiye özgü plan ve düzenli takip.",
        intro:
          "Nerede yaşarsanız yaşayın, aynı özenle. Görüntülü görüşmelerle ön değerlendirme, kişiye özgü plan ve düzenli takip; yüz yüze görüşmelerle aynı süreci size en uygun saatte, bulunduğunuz yerden sürdürürsünüz.\n\nGörüşme öncesinde tahlil sonuçlarınızı ve varsa son ölçümlerinizi bizimle paylaşırsınız. Evde kendi ölçümlerinizi nasıl doğru alacağınızı birlikte öğreniyor, gelişiminizi düzenli görüşmelerle takip ediyoruz. Bursa'ya yolunuz düştüğünde vücut analizi için kliniğe de uğrayabilirsiniz.",
        audience: [
          "Bursa dışında ya da yurt dışında yaşayanlar",
          "Yoğun tempo nedeniyle görüşmeye gelemeyenler",
          "Taşınma ya da seyahat nedeniyle takibini sürdürmek isteyenler",
          "Görüşmelerini evinden ya da iş yerinden yapmayı tercih edenler",
        ],
        included: [
          "Görüntülü görüşmeyle beslenme alışkanlıklarınızın ve sağlık geçmişinizin konuşulduğu ön görüşme",
          "Görüşme öncesinde paylaştığınız kan tahlili sonuçlarının birlikte yorumlanması",
          "Evde kilo ve çevre ölçümlerinizi doğru almanız için yönlendirme",
          "Yaşamınıza ve sağlık durumunuza uygun, kişiye özgü beslenme programı",
          "Düzenli görüntülü takip görüşmeleriyle planın güncellenmesi",
        ],
        focus: {
          title: "Online görüşme nasıl işler?",
          lead: "Yüz yüze görüşmeyle aynı değerlendirme ve takip; yalnızca ekran üzerinden.",
          points: [
            {
              term: "Gerekenler",
              detail: "Kameralı bir telefon ya da bilgisayar, sessiz bir ortam ve iyi bir internet bağlantısı.",
            },
            {
              term: "Ölçümler",
              detail: "Evde alınabilecek ölçümler, kilo ve bel çevresi gibi, görüşmede adım adım birlikte alınır.",
            },
            { term: "Tahliller", detail: "Tahlil sonuçlarınızı görüşmeden önce dijital olarak iletebilirsiniz." },
            { term: "Takip", detail: "Takip görüşmeleri de görüntülü yapılır; gün ve saati birlikte belirleriz." },
          ],
        },
        faqs: [
          {
            question: "Online görüşme yüz yüze kadar etkili mi?",
            answer:
              "Değerlendirme, kişiye özgü plan ve takip aynı şekilde ilerler. Vücut analizi gibi cihaz gerektiren ölçümler yalnızca yüz yüze yapılabilir.",
          },
          {
            question: "Ölçümlerimi kendim alabilir miyim?",
            answer: "Evet. Kilo ve çevre ölçümlerini evde nasıl alacağınızı görüşmede birlikte, adım adım planlarız.",
          },
          {
            question: "Görüşme saatini nasıl belirliyoruz?",
            answer: "Randevu talebinizden sonra size dönüş yapılır; gün ve saati birlikte belirleriz.",
          },
        ],
        need: "Bursa dışındayım ya da gelmeye vaktim yok",
        imageAlt: PHOTOS.onlineConsultation.alt,
        seoTitle: "Online Diyetisyen Danışmanlığı",
        seoDescription:
          "Türkiye'nin ve dünyanın her yerinden görüntülü görüşmeyle online diyetisyen danışmanlığı: kişiye özgü plan ve düzenli takip.",
      },
      en: {
        title: "Online Consultation",
        summary:
          "Video sessions from anywhere in Türkiye or the world: the same assessment, a personal plan and regular follow-up.",
        intro:
          "Wherever you live, with the same care. A first assessment over video, a personal plan and regular follow-up: you follow the same process as in-person sessions, at the time that suits you best, from wherever you are.\n\nBefore the session you share your blood test results and any recent measurements. We learn together how to take your own measurements correctly at home and follow your progress at regular sessions. Whenever you're in Bursa, you can also drop by the practice for a body composition analysis.",
        audience: [
          "People living outside Bursa or abroad",
          "People whose schedule makes it hard to come in person",
          "People who want to keep up their follow-up while moving or travelling",
          "People who prefer to have their sessions from home or work",
        ],
        included: [
          "A first consultation by video about your eating habits and health history",
          "The blood test results you share before the session interpreted together",
          "Guidance on taking your weight and circumference measurements correctly at home",
          "A personal nutrition programme suited to your life and health",
          "Plan updates at regular video follow-up sessions",
        ],
        focus: {
          title: "How does an online session work?",
          lead: "The same assessment and follow-up as in person, just on screen.",
          points: [
            {
              term: "What you need",
              detail: "A phone or computer with a camera, a quiet room and a good internet connection.",
            },
            {
              term: "Measurements",
              detail:
                "Measurements you can take at home, such as weight and waist circumference, are taken together, step by step, in the session.",
            },
            { term: "Blood tests", detail: "You can send your test results digitally before the session." },
            { term: "Follow-up", detail: "Follow-up sessions are also by video; we set the day and time together." },
          ],
        },
        faqs: [
          {
            question: "Is an online session as effective as meeting in person?",
            answer:
              "The assessment, personal plan and follow-up work the same way. Measurements that need a device, such as body composition analysis, can only be done in person.",
          },
          {
            question: "Can I take my own measurements?",
            answer:
              "Yes. We plan together, step by step, how to take your weight and circumference measurements at home.",
          },
          {
            question: "How do we set the session time?",
            answer: "After your appointment request I get back to you, and we set the day and time together.",
          },
        ],
        need: "I live outside Bursa or don't have time to come in",
        imageAlt: "Dietitian Elif Sude Özkan in a session at her open laptop",
        seoTitle: "Online Dietitian Consultation",
        seoDescription:
          "Online dietitian sessions by video from anywhere in Türkiye or the world: a personal plan and regular follow-up.",
      },
    },
  },
  "vucut-analizi-ve-olcum": {
    image: "measurementService",
    thumb: bodyAnalysisThumb,
    hero: { photo: "measurement", aspect: 7 / 9 },
    text: {
      tr: {
        title: "Vücut Analizi ve Ölçüm",
        summary:
          "Kliniğe gelerek yalnızca ölçüm hizmeti alabilirsiniz; yağ, kas, vücut suyu ve bölgesel dağılımınızı ayrıntılı bir raporla görürsünüz.",
        intro:
          "Tartıdaki sayı tek başına vücudunuz hakkında çok az şey söyler. Aynı kilodaki iki kişinin yağ, kas ve su oranları birbirinden çok farklı olabilir. Vücut analizi, bu farkı görmenizi ve başlangıç noktanızı doğru belirlemenizi sağlar. Ölçümler, profesyonel kullanıma yönelik Tanita Perfecto segmental vücut analiz cihazıyla yapılır; segmental ölçüm sayesinde kollarınız, bacaklarınız ve gövdeniz için ayrı ayrı sonuç alırsınız.\n\nBu hizmet beslenme danışmanlığı ya da diyet listesi içermez. Boy, kilo ve çevre ölçümleriniz alınır, Tanita Perfecto ile vücut analiziniz yapılır, sonuçlar birlikte incelenir ve ölçüm raporunuz size açıklanır.",
        audience: [
          "Vücut kompozisyonunu ve başlangıç noktasını öğrenmek isteyenler",
          "Kas, yağ ve vücut suyu dengesini takip etmek isteyenler",
          "Spor sürecindeki değişimi ölçümlerle izlemek isteyenler",
          "Online danışmanlık alıp ölçümlerini yüz yüze yaptırmak isteyenler",
        ],
        included: [
          "Ağırlık, ideal kilo aralığı ve beden kitle indeksi (BMI)",
          "Vücut yağ oranı, yağ kütlesi, yağsız kütle ve kas değerleri",
          "Toplam vücut suyu ile hücre içi ve hücre dışı sıvı değerleri",
          "Bazal metabolizma hızı, metabolik yaş, obezite derecesi ve iç yağlanma",
          "Kol, bacak ve gövde için bölgesel yağ ve kas dağılımı",
          "Tekrarlanan ölçümlerde ağırlık, yağ, yağsız kütle ve su değişim grafikleri",
        ],
        preparation: [
          "Ölçümden önceki 3–4 saat boyunca yemek yememeye çalışın",
          "Ölçümden önceki 12 saat içinde yoğun egzersiz yapmayın",
          "Önceki gün alkol, ölçüm öncesinde ise çok fazla kafein ve sıvı almayın",
          "Ölçümden hemen önce tuvalete gidin",
          "Mümkünse hafif kıyafetlerle gelin, metal takılarınızı çıkarın",
          "Kalp pili ya da benzeri bir elektronik implantınız varsa veya gebeyseniz, ölçüm öncesinde mutlaka bilgi verin",
        ],
        focus: {
          title: "Raporda hangi çıktılar yer alır?",
          lead: "Tartıdaki tek sayının ötesinde, vücut kompozisyonunuzu farklı göstergelerle birlikte görürsünüz.",
          points: [
            {
              term: "Vücut kompozisyonu",
              detail:
                "Ağırlık, ideal kilo aralığı, yağ oranı ve yağ kütlesi, yağsız kütle, kas, iskelet kası ve mineral değerleri.",
            },
            {
              term: "Vücut suyu",
              detail: "Toplam vücut suyu ile hücre içi ve hücre dışı sıvı değerleri.",
            },
            {
              term: "Metabolik göstergeler",
              detail:
                "Beden kitle indeksi (BMI), bazal metabolizma hızı, metabolik yaş, obezite derecesi ve iç yağlanma değeri.",
            },
            {
              term: "Bölgesel analiz",
              detail: "Sağ ve sol kol, sağ ve sol bacak ile gövdedeki yağ oranı, yağ kütlesi ve kas dağılımı.",
            },
            {
              term: "Ölçüm geçmişi",
              detail:
                "Tekrarlanan ölçümlerde ağırlık, yağ, yağsız kütle ve vücut suyu değişimini gösteren karşılaştırmalar ve grafikler.",
            },
          ],
          note: "Bu hizmette diyet listesi hazırlanmaz. Sonuçlar ölçüm raporu üzerinden açıklanır; beslenme danışmanlığı isterseniz ayrıca görüşme randevusu oluşturabilirsiniz.",
        },
        faqs: [
          {
            question: "Bu hizmette diyet listesi hazırlanır mı?",
            answer:
              "Hayır. Vücut analizi ve ölçüm hizmeti yalnızca ölçüm, raporlama ve sonuçların açıklanmasını kapsar. Kişiye özel beslenme planı için ayrıca danışmanlık randevusu alabilirsiniz.",
          },
          {
            question: "Ölçüme nasıl hazırlanmalıyım?",
            answer:
              "Ölçümden önceki 3–4 saat yemek yememeye ve önceki 12 saat içinde yoğun egzersiz yapmamaya çalışın. Tüm adımlar “Ölçüm öncesi nelere dikkat etmelisiniz?” listesinde.",
          },
          {
            question: "Vücut analizi herkese uygun mu?",
            answer:
              "Kalp pili gibi elektronik bir tıbbi cihazınız varsa ya da gebeyseniz, bunu ölçümden önce mutlaka belirtin.",
          },
          {
            question: "Ölçümler ne zaman tekrarlanır?",
            answer: "Takip ölçümlerinde, mümkünse aynı saatte ve aynı koşullarda tekrarlanır.",
          },
        ],
        need: "Vücut kompozisyonumu ayrıntılı bir raporla öğrenmek istiyorum",
        imageAlt: PHOTOS.measurement.alt,
        seoTitle: "Tanita Segmental Vücut Analizi ve Ölçüm Nilüfer, Bursa",
        seoDescription:
          "Nilüfer, Bursa'da Tanita Perfecto ile segmental vücut analizi: yağ, kas, vücut suyu ve bölgesel dağılımı gösteren ayrıntılı ölçüm raporu.",
      },
      en: {
        title: "Body Analysis and Measurement",
        summary:
          "Visit the practice for a standalone measurement and receive a detailed report of your body fat, muscle, body water and segmental distribution.",
        intro:
          "The number on the scale tells you very little about your body on its own. Two people of the same weight can have very different proportions of fat, muscle and water. Body composition analysis shows you that difference and helps you set your starting point correctly. Measurements are taken with the Tanita Perfecto, a professional segmental body composition analyser; segmental measurement gives you separate results for your arms, legs and trunk.\n\nThis service does not include nutrition counselling or a diet plan. Your height, weight and circumferences are measured, your body composition is analysed with the Tanita Perfecto, and the results are reviewed with you and explained through your measurement report.",
        audience: [
          "People who want to understand their body composition and starting point",
          "People who want to track their muscle, fat and body-water balance",
          "People who want to measure changes during an exercise programme",
          "People in online counselling who want their measurements taken in person",
        ],
        included: [
          "Weight, ideal-weight range and body mass index (BMI)",
          "Body-fat percentage, fat mass, lean mass and muscle values",
          "Total body water plus intracellular and extracellular fluid values",
          "Basal metabolic rate, metabolic age, degree of obesity and visceral fat",
          "Segmental fat and muscle distribution for the arms, legs and trunk",
          "Weight, fat, lean-mass and body-water trend charts across repeat measurements",
        ],
        preparation: [
          "Try not to eat for 3–4 hours before the measurement",
          "Avoid intense exercise in the 12 hours before the measurement",
          "Avoid alcohol the day before, and large amounts of caffeine and fluid just before the measurement",
          "Use the toilet just before the measurement",
          "Wear light clothing if you can and take off metal jewellery",
          "If you have a pacemaker or a similar electronic implant, or if you are pregnant, be sure to tell us before the measurement",
        ],
        focus: {
          title: "What does the report include?",
          lead: "Beyond the single number on the scale, it shows your body composition through several indicators.",
          points: [
            {
              term: "Body composition",
              detail:
                "Weight, ideal-weight range, body-fat percentage and fat mass, lean mass, muscle, skeletal muscle and mineral values.",
            },
            {
              term: "Body water",
              detail: "Total body water plus intracellular and extracellular fluid values.",
            },
            {
              term: "Metabolic indicators",
              detail:
                "Body mass index (BMI), basal metabolic rate, metabolic age, degree of obesity and visceral-fat value.",
            },
            {
              term: "Segmental analysis",
              detail: "Fat percentage, fat mass and muscle distribution across both arms, both legs and the trunk.",
            },
            {
              term: "Measurement history",
              detail:
                "Comparisons and charts showing changes in weight, fat, lean mass and body water across repeat measurements.",
            },
          ],
          note: "No diet plan is prepared as part of this service. Your results are explained through the measurement report; you can book a separate consultation if you would like nutrition counselling.",
        },
        faqs: [
          {
            question: "Is a diet plan prepared as part of this service?",
            answer:
              "No. Body analysis and measurement covers the measurements, report and explanation of the results only. You can book a separate consultation for a personal nutrition plan.",
          },
          {
            question: "How should I prepare for the measurement?",
            answer:
              "Try not to eat for 3–4 hours beforehand and avoid intense exercise in the previous 12 hours. Every step is in the “How should you prepare for the measurement?” list.",
          },
          {
            question: "Is body composition analysis suitable for everyone?",
            answer:
              "If you have an electronic medical device such as a pacemaker, or if you are pregnant, be sure to say so before the measurement.",
          },
          {
            question: "When are measurements repeated?",
            answer: "At follow-up measurements, ideally at the same time of day and under the same conditions.",
          },
        ],
        need: "I'd like to understand my body composition through a detailed report",
        imageAlt: "Tanita Perfecto device used for body composition analysis and measurement",
        seoTitle: "Tanita Segmental Body Composition Analysis in Nilüfer, Bursa",
        seoDescription:
          "Segmental body composition analysis with the Tanita Perfecto in Nilüfer, Bursa: a detailed report of fat, muscle, body water and segmental distribution.",
      },
    },
  },
};

export type Offering = OfferingText & {
  /** The Turkish slug: an OfferingId for a built-in page, the address set in Studio otherwise. */
  id: string;
  kind: OfferingKind;
  /** false: added in Studio, with its own addresses and photo. */
  builtIn: boolean;
  slug: string;
  href: string;
  /** The page in both languages; `en` is null for an added page without English text. */
  paths: OfferingPaths;
  /** The photo uploaded in Studio (added pages only); shown in place of `image`, `thumb` and `hero`. */
  photo: SanityImageValue | null;
  image: LocalPhoto;
  thumb: LocalPhoto;
  hero: LocalPhoto & { aspect: number };
  /** Whether the opening band shows the summary under the title. */
  heroLead: boolean;
  featured: boolean;
};

/** Studio's documents for the offerings (sanity/fetch getOfferingContent). */
export type OfferingContent = OFFERINGS_QUERY_RESULT;
type StudioText = NonNullable<OfferingContent[number]["tr"]>;
type StudioFocus = StudioText["focus"];

const filled = (value: string | null | undefined): value is string => Boolean(value?.trim());
const lines = (values: (string | null)[] | null | undefined) => (values ?? []).filter(filled);

/** The intro split into its paragraphs (a blank line between them). */
export function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Studio's band over the code's, field by field. A page without a band in the code gets one
 * only when Studio lists points; once Studio has the section, an empty note means none.
 */
function mergeFocus(code: OfferingFocus | undefined, studio: StudioFocus | null | undefined) {
  const points = (studio?.points ?? []).flatMap((p) =>
    filled(p.term) && filled(p.detail) ? [{ term: p.term, detail: p.detail }] : [],
  );
  if (!studio) return code;
  if (!code && points.length === 0) return undefined;
  return {
    title: filled(studio.title) ? studio.title : (code?.title ?? ""),
    lead: filled(studio.lead) ? studio.lead : (code?.lead ?? ""),
    points: points.length > 0 ? points : (code?.points ?? []),
    note: filled(studio.note) ? studio.note : undefined,
  };
}

/** Studio's text field by field; an empty field keeps the text written here. */
function mergeText(code: OfferingText, studio: StudioText | null | undefined): OfferingText {
  if (!studio) return code;
  const audience = lines(studio.audience);
  const included = lines(studio.included);
  const preparation = lines(studio.preparation);
  const faqs = (studio.faqs ?? []).flatMap((f) =>
    filled(f.question) && filled(f.answer) ? [{ question: f.question, answer: f.answer }] : [],
  );
  return {
    title: filled(studio.title) ? studio.title : code.title,
    summary: filled(studio.summary) ? studio.summary : code.summary,
    intro: filled(studio.intro) ? studio.intro : code.intro,
    audience: audience.length > 0 ? audience : code.audience,
    included: included.length > 0 ? included : code.included,
    preparation: preparation.length > 0 ? preparation : code.preparation,
    focus: mergeFocus(code.focus, studio.focus),
    faqs: faqs.length > 0 ? faqs : code.faqs,
    need: filled(studio.need) ? studio.need : code.need,
    imageAlt: filled(studio.imageAlt) ? studio.imageAlt : code.imageAlt,
    seoTitle: filled(studio.seoTitle) ? studio.seoTitle : code.seoTitle,
    seoDescription: filled(studio.seoDescription) ? studio.seoDescription : code.seoDescription,
  };
}

function studioEntry(id: OfferingId, content: OfferingContent | null | undefined) {
  return content?.find((entry) => entry.offeringId === id);
}

const isBuiltInId = (id: string | null | undefined): id is OfferingId => Boolean(id && id in OFFERING_ROUTES);

const BUILT_IN_EN_SLUGS = new Set<string>(OFFERING_IDS.map((id) => offeringSlug(id, "en")));

/** What an added page shows for a field left empty in Studio: nothing, so the section is left out. */
const EMPTY_TEXT: OfferingText = {
  title: "",
  summary: "",
  intro: "",
  audience: [],
  included: [],
  faqs: [],
  need: "",
  imageAlt: "",
  seoTitle: "",
  seoDescription: "",
};

/** Her consultation photo, for an added page until a photo is uploaded in Studio. */
const ADDED_PHOTO: PhotoKey = "consultation";

/**
 * A page added in Studio: its addresses, text and photo all come from there. It appears in a
 * language only when it has a title in that language (English is optional), and never takes
 * an address that belongs to a built-in page.
 */
function addedOffering(entry: OfferingContent[number], locale: Locale): Offering | null {
  const kind = entry.kind === "specialty" || entry.kind === "service" ? entry.kind : null;
  const trSlug = entry.slug?.trim();
  if (entry.offeringId || !kind || !trSlug || isBuiltInId(trSlug) || !filled(entry.tr?.title)) return null;
  const enSlug = entry.enSlug?.trim() || trSlug;
  const english = filled(entry.en?.title) && !BUILT_IN_EN_SLUGS.has(enSlug);
  if (locale === "en" && !english) return null;

  const index = (lang: Locale) => pagePath(offeringIndex(kind), lang);
  const paths = { tr: `${index("tr")}/${trSlug}`, en: english ? `${index("en")}/${enSlug}` : null };
  const text = mergeText(EMPTY_TEXT, entry[locale]);
  const uploaded = entry.image?.asset?._id ? entry.image : null;
  const fallback = photo(ADDED_PHOTO, locale);
  const image: LocalPhoto = { ...fallback, alt: (uploaded?.alt ?? "").trim() || fallback.alt };
  return {
    ...text,
    imageAlt: image.alt,
    id: trSlug,
    kind,
    builtIn: false,
    slug: locale === "tr" ? trSlug : enSlug,
    href: locale === "tr" ? paths.tr : (paths.en ?? paths.tr),
    paths,
    photo: uploaded,
    image,
    thumb: image,
    hero: { ...image, aspect: 4 / 3 },
    heroLead: true,
    featured: kind === "specialty" && entry.featured === true,
  };
}

export function getOffering(id: OfferingId, locale: Locale, content?: OfferingContent | null): Offering {
  const source = SOURCES[id];
  const studio = studioEntry(id, content);
  const text = mergeText(source.text[locale], studio?.[locale]);
  const image: LocalPhoto =
    typeof source.image === "string"
      ? photo(source.image, locale)
      : { src: source.image, alt: text.imageAlt, focus: source.focus };
  return {
    ...text,
    id,
    kind: OFFERING_ROUTES[id].kind,
    builtIn: true,
    slug: offeringSlug(id, locale),
    href: offeringPath(id, locale),
    paths: { tr: offeringPath(id, "tr"), en: offeringPath(id, "en") },
    photo: null,
    image,
    thumb: source.thumb ? { src: source.thumb, alt: image.alt, quality: 90 } : image,
    hero: source.hero
      ? { ...photo(source.hero.photo, locale), aspect: source.hero.aspect }
      : { ...image, aspect: 4 / 3 },
    heroLead: source.heroLead ?? true,
    featured: typeof studio?.featured === "boolean" ? studio.featured : (source.featured ?? false),
  };
}

/**
 * Built-in and added pages in Studio's order (its "Sıra" field); a built-in page without one
 * keeps its place in OFFERING_ROUTES, an added page without one goes last.
 */
export function getOfferings(locale: Locale, kind?: OfferingKind, content?: OfferingContent | null): Offering[] {
  const rank = (order: number | null | undefined, fallback: number) => (typeof order === "number" ? order : fallback);
  const builtIn = OFFERING_IDS.filter((id) => !kind || OFFERING_ROUTES[id].kind === kind).map((id, index) => ({
    offering: getOffering(id, locale, content),
    index,
    rank: rank(studioEntry(id, content)?.order, (OFFERING_IDS.indexOf(id) + 1) * 10),
  }));
  const seen = new Set<string>();
  const added = (content ?? []).flatMap((entry, i) => {
    const offering = addedOffering(entry, locale);
    if (!offering || (kind && offering.kind !== kind) || seen.has(offering.id)) return [];
    seen.add(offering.id);
    return [{ offering, index: OFFERING_IDS.length + i, rank: rank(entry.order, Number.MAX_SAFE_INTEGER) }];
  });
  return [...builtIn, ...added].sort((a, b) => a.rank - b.rank || a.index - b.index).map(({ offering }) => offering);
}

/** The code's text in both languages, for seeding Studio. */
export function offeringSource(id: OfferingId) {
  const { text, featured } = SOURCES[id];
  return { text, featured: featured ?? false, kind: OFFERING_ROUTES[id].kind };
}

/** Turkish title for an offering id, for the e-mail the dietitian reads. */
export function offeringTitleTr(id: string, content?: OfferingContent | null) {
  if (isBuiltInId(id)) return SOURCES[id].text.tr.title;
  const title = content?.find((entry) => !entry.offeringId && entry.slug === id)?.tr?.title;
  return filled(title) ? title.trim() : undefined;
}
