import type { StaticImageData } from "next/image";
import anneCocuk from "../../public/images/hizmet-anne-cocuk.jpg";
import diyabet from "../../public/images/hizmet-diyabet.jpg";
import emzirme from "../../public/images/hizmet-emzirme.jpg";
import gebelik from "../../public/images/hizmet-gebelik.jpg";
import hastalik from "../../public/images/hizmet-hastalik.jpg";
import ileriYas from "../../public/images/hizmet-ileri-yas.jpg";
import kilo from "../../public/images/hizmet-kilo.jpg";
import yetiskin from "../../public/images/hizmet-yetiskin.jpg";
import onlineThumb from "../../public/photo/online-kucuk.webp";
import bodyAnalysisThumb from "../../public/photo/vucut-analizi-kucuk.webp";
import inPersonThumb from "../../public/photo/yuz-yuze-kucuk.webp";
import type { Locale, Localized } from "@/i18n/config";
import {
  OFFERING_IDS,
  OFFERING_ROUTES,
  offeringPath,
  offeringSlug,
  type OfferingId,
  type OfferingKind,
} from "@/i18n/routes";
import { type LocalPhoto, photo, type PhotoKey, PHOTOS } from "@/lib/photos";
import type { OFFERINGS_QUERY_RESULT } from "@/sanity/types";

/**
 * The eight specialties (uzmanlık alanları) and three services (hizmetler). The set, the
 * addresses and the photos are fixed here; Studio holds the editable text in both languages
 * (document type "offering"), and this text is the fallback for any field left empty there.
 * General information only: no weight or time promises, and anything about medication,
 * supplements or insulin stays with the client's physician.
 */
export type OfferingFaq = { question: string; answer: string };

export type OfferingText = {
  title: string;
  /** One sentence for cards and the page lead. */
  summary: string;
  /** Opening paragraph of the page. */
  intro: string;
  /** "Kimler için?" */
  audience: string[];
  focus: {
    title: string;
    lead: string;
    points: { term: string; detail: string }[];
    /** A short closing remark under the points. */
    note?: string;
  };
  faqs: OfferingFaq[];
  /** "Nereden başlamalı?": a visitor's own words that point here. */
  need: string;
  imageAlt: string;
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
  /** Shown in the home page's six-card selection. */
  featured?: boolean;
  text: Localized<OfferingText>;
};

const DOCTOR_SUPPLEMENTS = {
  tr: "Takviyelerin gerekip gerekmediğine ve dozuna hekiminiz karar verir; plan bu önerilerle uyumlu kurulur.",
  en: "Whether you need supplements, and at what dose, is your doctor's decision; the plan is built to match that advice.",
};

const SOURCES: Record<OfferingId, OfferingSource> = {
  "yetiskin-beslenmesi": {
    image: yetiskin,
    featured: true,
    text: {
      tr: {
        title: "Yetişkin Beslenmesi",
        summary:
          "Ön görüşme, ölçüm ve tahlil değerlendirmesiyle başlayan; yaşamınıza uygun, sürdürülebilir ve kişiye özgü beslenme programı.",
        intro:
          "Herkes için tek bir doğru beslenme düzeni yoktur. Programınızı yaşınıza, işinize, alışkanlıklarınıza ve damak zevkinize göre birlikte kuruyoruz; amaç kısa süreli bir diyet değil, yıllarca sürdürebileceğiniz bir düzen.",
        audience: [
          "Daha dengeli beslenmek ve gün boyu enerjisini korumak isteyenler",
          "Yoğun iş temposunda öğün düzeni kurmakta zorlananlar",
          "Tahlil sonuçlarına göre beslenmesini düzenlemek isteyenler",
        ],
        focus: {
          title: "Yoğun bir hayata uyan beslenme",
          lead: "Plan takviminize göre kurulur. İş günü, seyahat ve dışarıda yemek için ayrı ilkeler belirleriz.",
          points: [
            {
              term: "İş günü",
              detail: "Mesai ve toplantı saatlerine göre öğün zamanları; masada ya da yolda hazırlanabilen seçenekler.",
            },
            {
              term: "Seyahat",
              detail: "Otel kahvaltısı, havalimanı ve yol için önceden düşünülmüş, pratik tercihler.",
            },
            {
              term: "Dışarıda yemek",
              detail:
                "Menüden seçim yaparken dikkat edilecekler; davetleri ve buluşmaları dışarıda bırakmayan bir düzen.",
            },
            {
              term: "Hafta sonu",
              detail: "Sevdiğiniz yemeklere yer açan, haftaya dengeli dönmeyi kolaylaştıran bir esneklik.",
            },
          ],
        },
        faqs: [
          {
            question: "Çok yoğun çalışıyorum, programa uyabilir miyim?",
            answer:
              "Program, çalışma saatlerinize ve yemek imkânlarınıza göre kurulur. Uygulanamayan bir öneri, görüşmede birlikte güncellenir.",
          },
          {
            question: "Dışarıda yemek zorunda kaldığım günler ne olacak?",
            answer:
              "Bu günler planın bir parçasıdır. Menüden seçim yaparken kullanabileceğiniz basit ilkeleri birlikte belirleriz.",
          },
          {
            question: "Hedefim kilo vermek değil; bu bana uygun mu?",
            answer:
              "Evet. Daha dengeli beslenmek, enerjinizi korumak ya da alışkanlıklarınızı düzenlemek de bu çalışmanın konusudur.",
          },
        ],
        need: "Daha dengeli beslenmek, bir düzen kurmak istiyorum",
        imageAlt: "Danışmanlık masasında, meyve kâsesinin yanında beslenme planı yazan diyetisyen",
      },
      en: {
        title: "Adult Nutrition",
        summary:
          "A sustainable, personal nutrition programme that starts with a first consultation, measurements and a review of your blood tests, and fits the life you lead.",
        intro:
          "There is no single right way to eat for everyone. We build your programme around your age, work, habits and tastes; the goal is not a short-term diet but a routine you can keep for years.",
        audience: [
          "People who want to eat in a more balanced way and keep their energy up through the day",
          "People who struggle to keep regular meals around a busy work schedule",
          "People who want to adjust their diet to their blood test results",
        ],
        focus: {
          title: "Nutrition that fits a busy life",
          lead: "The plan is built around your calendar. We set separate principles for workdays, travel and eating out.",
          points: [
            {
              term: "Workdays",
              detail:
                "Meal times planned around office hours and meetings; options you can prepare at your desk or on the go.",
            },
            {
              term: "Travel",
              detail: "Practical choices for hotel breakfasts, airports and the road, thought through in advance.",
            },
            {
              term: "Eating out",
              detail: "What to look for on a menu; a routine that doesn't leave out dinners and get-togethers.",
            },
            {
              term: "Weekends",
              detail:
                "Flexibility that makes room for the food you love and makes it easier to return to a balanced week.",
            },
          ],
        },
        faqs: [
          {
            question: "I work long hours. Can I keep to the programme?",
            answer:
              "The programme is built around your working hours and the food available to you. Anything that doesn't work in practice is updated together at the next session.",
          },
          {
            question: "What about days when I have to eat out?",
            answer:
              "Those days are part of the plan. We agree on simple principles you can use when choosing from a menu.",
          },
          {
            question: "My goal isn't weight loss. Is this right for me?",
            answer:
              "Yes. Eating in a more balanced way, keeping your energy up or sorting out your habits are all part of this work.",
          },
        ],
        need: "I want to eat in a more balanced way and build a routine",
        imageAlt: "A dietitian writing a nutrition plan at a desk next to a bowl of fruit",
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
          "Kilo vermek ya da korumak bir yasak listesiyle değil, size uyan bir düzenle mümkün olur. Süreç ölçümle başlar, küçük ve kalıcı adımlarla ilerler; değişimi düzenli takiple birlikte izleriz.",
        audience: [
          "Sağlıklı ve kalıcı biçimde kilo vermek isteyenler",
          "Verdiği kiloyu korumakta zorlananlar",
          "Sağlıklı biçimde kilo alması gerekenler",
        ],
        focus: {
          title: "Yasak listesi yerine düzen",
          lead: "Kısıtlamalar kısa sürede yorar. Kalıcı olan, gündelik hayatınıza oturan bir düzendir.",
          points: [
            {
              term: "Yasak yerine yer",
              detail:
                "Sevdiğiniz yiyecekler listeden çıkarılmaz; planda nasıl ve ne sıklıkla yer alacakları birlikte belirlenir.",
            },
            {
              term: "Ölçüyle takip",
              detail: "İlerleme yalnızca tartıyla değil, çevre ölçümleri ve vücut analiziyle birlikte izlenir.",
            },
            {
              term: "Küçük adımlar",
              detail: "Her görüşmede bir ya da iki alışkanlık üzerine çalışılır; değişim adım adım gelir.",
            },
            {
              term: "Gerçekçi hedef",
              detail: "Kilo ve süre vaadi verilmez. Hedefler bedeninize ve yaşamınıza göre birlikte konur.",
            },
          ],
        },
        faqs: [
          {
            question: "Ne kadar sürede kilo veririm?",
            answer:
              "Bunu önceden söylemek doğru olmaz. Hız; başlangıç noktanıza, sağlık durumunuza ve yaşamınıza göre değişir. Hedefler ölçümlere bakılarak birlikte belirlenir.",
          },
          {
            question: "Sevdiğim yiyecekleri bırakmam gerekecek mi?",
            answer:
              "Hayır. Amaç yasak koymak değil; sevdiğiniz yiyeceklerin dengeli bir düzende nasıl yer alacağını birlikte planlamak.",
          },
          {
            question: "Hedefime ulaştıktan sonra ne oluyor?",
            answer: "Takip görüşmelerinde, ulaştığınız kiloyu korumaya yönelik bir düzen birlikte kurulur.",
          },
        ],
        need: "Kilo vermek ya da kilomu korumak istiyorum",
        imageAlt: "Mezura sarılı beyaz tabakta bezelye ve fesleğen",
      },
      en: {
        title: "Weight Management",
        summary:
          "Lasting weight management that moves step by step with measurements and regular follow-up, built on a routine that fits your life rather than on restrictions.",
        intro:
          "Losing or maintaining weight doesn't come from a list of forbidden foods; it comes from a routine that suits you. The process starts with measurements and moves forward in small, lasting steps, and we follow the change together.",
        audience: [
          "People who want to lose weight in a healthy, lasting way",
          "People who find it hard to keep off the weight they have lost",
          "People who need to gain weight in a healthy way",
        ],
        focus: {
          title: "A routine instead of a list of bans",
          lead: "Restrictions wear you out quickly. What lasts is a routine that fits your everyday life.",
          points: [
            {
              term: "Room, not bans",
              detail:
                "The foods you love are not crossed off; together we decide how and how often they fit into the plan.",
            },
            {
              term: "Measured progress",
              detail:
                "Progress is tracked not only on the scale but with circumference measurements and body composition analysis.",
            },
            {
              term: "Small steps",
              detail: "Each session works on one or two habits; change comes one step at a time.",
            },
            {
              term: "Realistic goals",
              detail: "No promises of kilos or deadlines. Goals are set together, based on your body and your life.",
            },
          ],
        },
        faqs: [
          {
            question: "How quickly will I lose weight?",
            answer:
              "It wouldn't be right to say in advance. The pace depends on your starting point, your health and your life. Goals are set together, based on your measurements.",
          },
          {
            question: "Will I have to give up the foods I love?",
            answer:
              "No. The aim isn't to ban anything but to plan together how the foods you love fit into a balanced routine.",
          },
          {
            question: "What happens once I reach my goal?",
            answer:
              "At follow-up sessions we build a routine together to help you maintain the weight you have reached.",
          },
        ],
        need: "I want to lose weight or keep it off",
        imageAlt: "A white plate of peas and basil wrapped in a measuring tape",
      },
    },
  },
  "anne-ve-cocuk-beslenmesi": {
    image: anneCocuk,
    focus: "50% 40%",
    featured: true,
    text: {
      tr: {
        title: "Anne & Çocuk Beslenmesi",
        summary: "Anne ve çocuk için dönemin ihtiyaçlarına göre planlanan, kişiye özgü program ve düzenli takip.",
        intro:
          "Çocukluk, ömür boyu sürecek beslenme alışkanlıklarının temelidir. Anne ve çocuğun ihtiyaçlarını birlikte ele alıyor, aile sofrasına kolayca uyan, uygulanabilir bir düzen planlıyoruz.",
        audience: [
          "Çocuğunun öğün düzenini kurmak isteyen aileler",
          "Seçici yeme alışkanlığı olan çocuklar",
          "Ailece daha dengeli beslenmek isteyenler",
        ],
        focus: {
          title: "Sofrada birlikte",
          lead: "Çocuklar en çok sofrada gördüklerinden öğrenir. Plan, ailenin ortak sofrasından başlar.",
          points: [
            {
              term: "Ortak sofra",
              detail: "Ayrı bir çocuk menüsü yerine, aynı sofrada küçük uyarlamalarla herkese uyan yemekler.",
            },
            {
              term: "Seçici yeme",
              detail:
                "Yeni bir yiyeceği kabul etmek zaman alabilir; ısrar etmeden, farklı biçimlerde yeniden sunmak işe yarar.",
            },
            {
              term: "Örnek olmak",
              detail: "Ebeveynin tabağı, çocuğun en güçlü örneğidir. Değişim birlikte yapıldığında kolaylaşır.",
            },
            { term: "Dönemine göre", detail: "Çocuğunuzun yaşına ve gelişimine uygun öğün düzeni ve porsiyonlar." },
          ],
        },
        faqs: [
          {
            question: "Çocuğum çok seçici yiyor, ne yapabiliriz?",
            answer:
              "Seçici yeme çocuklukta sık görülür. Baskı kurmadan, yeni yiyecekleri farklı biçimlerde ve tekrar tekrar sunmak gibi pratik yöntemleri birlikte planlarız.",
          },
          {
            question: "Ailenin geri kalanı için ayrı yemek mi hazırlanacak?",
            answer: "Hayır. Amaç, aynı sofrada küçük uyarlamalarla herkese uyan bir düzen kurmak.",
          },
          {
            question: "Görüşmeye çocuğumla birlikte mi gelmeliyim?",
            answer: "Bunu çocuğunuzun yaşına ve ihtiyaca göre, randevu öncesinde birlikte belirleriz.",
          },
        ],
        need: "Çocuğumun ve ailemin sofrası için destek arıyorum",
        imageAlt: "Mutfakta birlikte salata hazırlayan anne ve kızı",
      },
      en: {
        title: "Mother & Child Nutrition",
        summary:
          "A personal programme for mother and child, planned around the needs of each stage, with regular follow-up.",
        intro:
          "Childhood lays the foundation for lifelong eating habits. We look at the needs of mother and child together and plan a practical routine that fits easily around the family table.",
        audience: [
          "Parents who want to set up regular meals for their child",
          "Children who are picky eaters",
          "Families who want to eat in a more balanced way together",
        ],
        focus: {
          title: "Together at the table",
          lead: "Children learn most from what they see at the table. The plan starts from the family's shared meals.",
          points: [
            {
              term: "Shared table",
              detail:
                "Instead of a separate children's menu, dishes that suit everyone at the same table with small adjustments.",
            },
            {
              term: "Picky eating",
              detail:
                "Accepting a new food can take time; offering it again in different ways, without pressure, helps.",
            },
            {
              term: "Leading by example",
              detail: "A parent's plate is a child's strongest example. Change is easier when you make it together.",
            },
            {
              term: "Right for their age",
              detail: "Meal patterns and portions suited to your child's age and development.",
            },
          ],
        },
        faqs: [
          {
            question: "My child is a very picky eater. What can we do?",
            answer:
              "Picky eating is common in childhood. We plan practical approaches together, such as offering new foods again and again in different ways, without pressure.",
          },
          {
            question: "Will I have to cook separately for the rest of the family?",
            answer: "No. The aim is a routine that suits everyone at the same table, with small adjustments.",
          },
          {
            question: "Should I bring my child to the session?",
            answer: "We decide this together before the appointment, depending on your child's age and needs.",
          },
        ],
        need: "I'm looking for support with my child's and my family's meals",
        imageAlt: "A mother and daughter making a salad together in the kitchen",
      },
    },
  },
  "gebelik-donemi-beslenmesi": {
    image: gebelik,
    featured: true,
    text: {
      tr: {
        title: "Gebelik Dönemi Beslenmesi",
        summary: "Gebeliğin değişen ihtiyaçlarına göre, anne ve bebek için planlanan kişiye özgü beslenme.",
        intro:
          "Gebelikte ihtiyaçlar her dönemde değişir. Bu dönemin gereksinimlerine, kilo takibine ve günlük düzeninize uygun, anne ve bebek için kişiye özgü bir beslenme planı hazırlıyoruz.",
        audience: [
          "Gebelik planlayan anne adayları",
          "Gebeliği boyunca beslenmesini düzenlemek isteyen anneler",
          "Bulantı ya da mide yanması gibi şikâyetlerde öğün düzeni arayanlar",
        ],
        focus: {
          title: "Dönem dönem ihtiyaçlar",
          lead: "Gebelikte ihtiyaçlar her üç ayda değişir; plan da sizinle birlikte değişir.",
          points: [
            { term: "İlk üç ay", detail: "Bulantı ve iştah değişikliklerine uyumlu, küçük ve sık öğünler." },
            {
              term: "İkinci üç ay",
              detail: "Artan ihtiyaçlar için demir, kalsiyum ve protein kaynaklarının sofrada dengeli yer alması.",
            },
            {
              term: "Son üç ay",
              detail: "Mide yanması ve dolgunluk hissine karşı daha küçük porsiyonlar ve yeterli sıvı.",
            },
            {
              term: "Kilo takibi",
              detail: "Kilo artışı, hekiminizin önerileri doğrultusunda düzenli ölçümle izlenir.",
            },
          ],
          note: DOCTOR_SUPPLEMENTS.tr,
        },
        faqs: [
          {
            question: "Gebelikte iki kişilik mi yemeliyim?",
            answer:
              "Hayır. Enerji ihtiyacı artar ama iki katına çıkmaz. Önemli olan miktardan çok besin çeşitliliği ve kalitesidir.",
          },
          {
            question: "Takviye kullanmalı mıyım?",
            answer:
              "Folik asit, demir ya da D vitamini gibi takviyelerin gerekip gerekmediğine ve dozuna hekiminiz karar verir. Beslenme planı bu önerilerle uyumlu kurulur.",
          },
          {
            question: "Gebelikte kaçınmam gereken besinler var mı?",
            answer:
              "Evet. Çiğ ya da az pişmiş et, balık ve yumurta ile pastörize edilmemiş süt ürünleri bu dönemde önerilmez. Size özel listeyi görüşmede, kendi sofranız üzerinden birlikte netleştiririz.",
          },
        ],
        need: "Hamileyim ya da gebelik planlıyorum",
        imageAlt: "Hamile bir kadının karnının önünde uzatılan kırmızı elma",
      },
      en: {
        title: "Pregnancy Nutrition",
        summary: "Personal nutrition for mother and baby, planned around the changing needs of pregnancy.",
        intro:
          "During pregnancy, your needs change from one trimester to the next. We prepare a personal nutrition plan for mother and baby that suits the needs of this period, weight monitoring and your daily routine.",
        audience: [
          "Women planning a pregnancy",
          "Expectant mothers who want to organise their diet throughout pregnancy",
          "Those looking for a meal routine that eases nausea or heartburn",
        ],
        focus: {
          title: "Needs that change with each stage",
          lead: "In pregnancy, needs change every trimester, and the plan changes with you.",
          points: [
            {
              term: "First trimester",
              detail: "Small, frequent meals that are kind to nausea and changes in appetite.",
            },
            {
              term: "Second trimester",
              detail: "Iron, calcium and protein sources balanced on the plate for growing needs.",
            },
            {
              term: "Third trimester",
              detail: "Smaller portions and enough fluid to help with heartburn and feeling full.",
            },
            {
              term: "Weight monitoring",
              detail: "Weight gain is tracked with regular measurements, in line with your doctor's advice.",
            },
          ],
          note: DOCTOR_SUPPLEMENTS.en,
        },
        faqs: [
          {
            question: "Should I be eating for two?",
            answer:
              "No. Your energy needs increase, but they don't double. Variety and quality matter more than quantity.",
          },
          {
            question: "Should I take supplements?",
            answer:
              "Whether you need supplements such as folic acid, iron or vitamin D, and at what dose, is your doctor's decision. Your nutrition plan is built to match that advice.",
          },
          {
            question: "Are there foods I should avoid during pregnancy?",
            answer:
              "Yes. Raw or undercooked meat, fish and eggs, and unpasteurised dairy products are not recommended during this time. We go through your own list together at the session, based on what you actually eat.",
          },
        ],
        need: "I'm pregnant or planning a pregnancy",
        imageAlt: "A red apple held out in front of a pregnant woman's belly",
      },
    },
  },
  "emzirme-donemi-beslenmesi": {
    image: emzirme,
    focus: "45% 50%",
    text: {
      tr: {
        title: "Emzirme Dönemi Beslenmesi",
        summary:
          "Annenin enerji ve sıvı ihtiyacını gözeten, bebekle birlikte değişen gün düzenine uyan emzirme dönemi beslenmesi.",
        intro:
          "Emzirme döneminde enerji ve sıvı ihtiyacınız artar, gün düzeniniz ise bebeğinizle birlikte değişir. Bu döneme uygun, pratik ve kişiye özgü bir beslenme planı hazırlıyoruz.",
        audience: [
          "Emzirme döneminde beslenmesini düzenlemek isteyen anneler",
          "Doğum sonrası sağlıklı kilosuna dönmek isteyenler",
          "Yoğun günlerde pratik öğün arayan yeni anneler",
        ],
        focus: {
          title: "Yeni düzene uyan beslenme",
          lead: "Bebekle birlikte gün düzeni değişir; plan da bu düzene göre kurulur.",
          points: [
            {
              term: "Enerji",
              detail: "Süt üretimini destekleyen yeterli enerji; ani kısıtlamalar yerine dengeli bir düzen.",
            },
            { term: "Sıvı", detail: "Gün içine yayılmış, emzirme saatlerine bağlanmış sıvı tüketimi." },
            { term: "Pratik öğünler", detail: "Önceden hazırlanabilen, tek elle yenebilen ara öğünler." },
            {
              term: "Doğum sonrası kilo",
              detail: "Acele etmeden, ölçümlerle izlenerek adım adım ele alınır.",
            },
          ],
          note: DOCTOR_SUPPLEMENTS.tr,
        },
        faqs: [
          {
            question: "Emzirirken kilo vermeye çalışabilir miyim?",
            answer:
              "Bu dönemde ani kısıtlamalar önerilmez. Enerjinizi ve süt üretimini destekleyen, dengeli bir düzen birlikte planlanır.",
          },
          {
            question: "Emzirirken kaçınmam gereken besinler var mı?",
            answer:
              "Çoğu besin bu dönemde tüketilebilir. Kafein gibi bazı tüketimlerin miktarına dikkat etmek gerekir; kendi durumunuzu görüşmede birlikte değerlendiririz.",
          },
          {
            question: "Takviye kullanmalı mıyım?",
            answer:
              "Emzirme döneminde takviyelerin gerekip gerekmediğine ve dozuna hekiminiz karar verir. Beslenme planı bu önerilerle uyumlu kurulur.",
          },
        ],
        need: "Emziriyorum, beslenmemi düzenlemek istiyorum",
        imageAlt: "Pencere önünde, kucağında uyuyan yeni doğmuş bebeğini tutan bir ebeveyn",
      },
      en: {
        title: "Breastfeeding Nutrition",
        summary:
          "Nutrition that looks after a breastfeeding mother's energy and fluid needs and fits a day that now follows the baby's rhythm.",
        intro:
          "While breastfeeding, your energy and fluid needs go up and your daily routine changes with your baby. We prepare a practical, personal nutrition plan suited to this period.",
        audience: [
          "Breastfeeding mothers who want to organise their diet",
          "Mothers who want to return to a healthy weight after giving birth",
          "New mothers looking for practical meals on busy days",
        ],
        focus: {
          title: "Nutrition for a new routine",
          lead: "Your day changes with your baby, and the plan is built around that new routine.",
          points: [
            {
              term: "Energy",
              detail: "Enough energy to support milk production; a balanced routine instead of sudden restrictions.",
            },
            { term: "Fluids", detail: "Fluid intake spread through the day and tied to feeding times." },
            { term: "Practical meals", detail: "Snacks you can prepare ahead and eat with one hand." },
            {
              term: "Postpartum weight",
              detail: "Handled step by step, without rushing, and tracked with measurements.",
            },
          ],
          note: DOCTOR_SUPPLEMENTS.en,
        },
        faqs: [
          {
            question: "Can I try to lose weight while breastfeeding?",
            answer:
              "Sudden restrictions are not recommended at this time. We plan a balanced routine together that supports your energy and milk production.",
          },
          {
            question: "Are there foods I should avoid while breastfeeding?",
            answer:
              "Most foods are fine during this time. Some things, such as caffeine, need watching in quantity; we look at your own situation together at the session.",
          },
          {
            question: "Should I take supplements?",
            answer:
              "Whether you need supplements while breastfeeding, and at what dose, is your doctor's decision. Your nutrition plan is built to match that advice.",
          },
        ],
        need: "I'm breastfeeding and want to organise my diet",
        imageAlt: "A parent holding a sleeping newborn by a window",
      },
    },
  },
  "ileri-yas-beslenmesi": {
    image: ileriYas,
    focus: "60% 40%",
    text: {
      tr: {
        title: "İleri Yaş (Geriatri) Beslenmesi",
        summary: "İleri yaş döneminin ihtiyaçlarına uygun, günlük hayata kolayca oturan plan ve takip.",
        intro:
          "İleri yaşta beslenme; kas gücünü, enerjiyi ve yaşam kalitesini korumanın temel parçasıdır. İştah, çiğneme ve günlük alışkanlıklar gibi ihtiyaçları dikkate alan, sade ve uygulanabilir bir plan hazırlıyoruz.",
        audience: [
          "65 yaş ve üzeri bireyler",
          "İştah kaybı ya da istemsiz kilo kaybı yaşayanlar",
          "Yakınının beslenme düzenini planlamak isteyen aileler",
        ],
        focus: {
          title: "Kolay, keyifli, yeterli",
          lead: "İleri yaşta beslenme; iştah, çiğneme ve günlük ritim gibi pratik konularla şekillenir.",
          points: [
            { term: "İştah", detail: "Az ama besleyici öğünler; iştahın azaldığı günler için küçük, sık ara öğünler." },
            { term: "Çiğneme", detail: "Yumuşak dokulu, kolay hazırlanan ve tadından ödün vermeyen yemekler." },
            {
              term: "Sıvı",
              detail: "Susama hissi azalabildiği için gün içine yayılmış, alışkanlığa bağlanmış sıvı tüketimi.",
            },
            {
              term: "Kas ve kemik",
              detail: "Yeterli protein, kalsiyum ve D vitamini kaynaklarının günlük düzende yer alması.",
            },
          ],
        },
        faqs: [
          {
            question: "Görüşmeye bir yakınımla gelebilir miyim?",
            answer:
              "Elbette. Yemekleri hazırlayan ya da bakımda destek olan bir yakınınızın görüşmede bulunması, planı uygulamayı kolaylaştırır.",
          },
          {
            question: "Düzenli kullandığım ilaçlar plana etki eder mi?",
            answer:
              "Evet, dikkate alınır. İlaçlarınızın ve tanılarınızın listesini getirmeniz önerilir; plan hekiminizin önerileriyle uyumlu kurulur.",
          },
          {
            question: "İştahım çok az, ne yapabilirim?",
            answer:
              "Az yenen günlerde öğünlerin besin değeri önem kazanır. Küçük porsiyonlarla daha besleyici seçenekleri birlikte planlarız.",
          },
        ],
        need: "Annem, babam ya da kendim için ileri yaşta destek istiyorum",
        imageAlt: "Ahşap masa başında kahvaltı eden, dedeyle torunların bulunduğu bir aile",
      },
      en: {
        title: "Senior (Geriatric) Nutrition",
        summary: "A plan and follow-up suited to the needs of later life, easy to fit into everyday routines.",
        intro:
          "In later life, nutrition is key to keeping muscle strength, energy and quality of life. We prepare a simple, practical plan that takes appetite, chewing and daily habits into account.",
        audience: [
          "People aged 65 and over",
          "People with a loss of appetite or unintended weight loss",
          "Families who want to plan a loved one's meals",
        ],
        focus: {
          title: "Easy, enjoyable, enough",
          lead: "In later life, eating is shaped by practical things such as appetite, chewing and the rhythm of the day.",
          points: [
            {
              term: "Appetite",
              detail: "Small but nourishing meals; small, frequent snacks for days when appetite is low.",
            },
            { term: "Chewing", detail: "Soft-textured dishes that are easy to prepare and don't compromise on taste." },
            {
              term: "Fluids",
              detail: "Because thirst can fade, fluid intake is spread through the day and tied to habits.",
            },
            { term: "Muscle and bone", detail: "Enough protein, calcium and vitamin D sources in the daily routine." },
          ],
        },
        faqs: [
          {
            question: "Can I come to the session with a relative?",
            answer:
              "Of course. Having the person who cooks or helps with care at the session makes the plan easier to follow.",
          },
          {
            question: "Will my regular medicines affect the plan?",
            answer:
              "Yes, they are taken into account. Please bring a list of your medicines and diagnoses; the plan is built in line with your doctor's advice.",
          },
          {
            question: "I have very little appetite. What can I do?",
            answer:
              "On days when you eat little, the nutritional value of each meal matters more. We plan more nourishing options in small portions together.",
          },
        ],
        need: "I want support for myself or an older parent",
        imageAlt: "A family with a grandfather and grandchildren having breakfast at a wooden table",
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
          "Sağlık durumunuza ve bireysel gereksinimlerinize uygun planlama; tahlil sonuçlarınız birlikte değerlendirilir.",
        intro:
          "Bazı sağlık durumlarında beslenme, tedavinin önemli bir destekçisidir. Tahlil sonuçlarınızı ve hekiminizin önerilerini birlikte değerlendirerek size özel bir beslenme planı oluşturuyoruz.",
        audience: [
          "Kolesterol, kan şekeri ya da demir gibi değerleri takip edilenler",
          "Sindirim sistemi şikâyetleri yaşayanlar",
          "Hekiminin beslenme düzenlemesi önerdiği kişiler",
        ],
        focus: {
          title: "Hekiminizle uyum içinde",
          lead: "Beslenme planı tedavinizin yerine geçmez, onu destekler. Hekiminizin önerileri planın çerçevesini çizer.",
          points: [
            {
              term: "Tahliller",
              detail:
                "Kan tahlili sonuçlarınız birlikte okunur; planın hangi değerleri dikkate aldığı açıkça konuşulur.",
            },
            {
              term: "Hekim önerileri",
              detail: "Doktorunuzun beslenmeyle ilgili önerileri ve kısıtlamaları plana olduğu gibi yansıtılır.",
            },
            {
              term: "İlaç ve öğün",
              detail: "Kullandığınız ilaçlar not edilir; öğün zamanları ve içerikleri buna göre düzenlenir.",
            },
            {
              term: "Güncelleme",
              detail: "Yeni tahlil sonuçları geldikçe plan değişen ihtiyaçlarınıza göre güncellenir.",
            },
          ],
        },
        faqs: [
          {
            question: "Görüşmeye neler getirmeliyim?",
            answer:
              "Varsa son tahlil sonuçlarınızı, tanılarınızı, kullandığınız ilaçları ve hekiminizin beslenmeyle ilgili önerilerini.",
          },
          {
            question: "Beslenme planı ilaçlarımın yerine geçer mi?",
            answer: "Hayır. Beslenme planı tedavinizi destekler; ilaçlarınızla ilgili her karar hekiminize aittir.",
          },
          {
            question: "Planım ne zaman güncellenir?",
            answer: "Takip görüşmelerinde ve yeni tahlil sonuçlarınız geldiğinde, değişen ihtiyaçlarınıza göre.",
          },
        ],
        need: "Bir sağlık sorunum ve tahlil sonuçlarım var",
        imageAlt: "Açık mavi zemin üzerinde bir steteskop",
      },
      en: {
        title: "Nutrition for Health Conditions",
        summary: "Planning suited to your health and individual needs; we review your blood test results together.",
        intro:
          "In some health conditions, nutrition is an important support for treatment. We review your blood tests and your doctor's recommendations together and build a nutrition plan for you.",
        audience: [
          "People whose cholesterol, blood sugar or iron levels are being monitored",
          "People with digestive complaints",
          "People whose doctor has recommended changes to their diet",
        ],
        focus: {
          title: "In step with your doctor",
          lead: "A nutrition plan doesn't replace your treatment; it supports it. Your doctor's recommendations set the frame for the plan.",
          points: [
            {
              term: "Blood tests",
              detail: "We read your results together and talk openly about which values the plan takes into account.",
            },
            {
              term: "Doctor's advice",
              detail:
                "Your doctor's dietary recommendations and restrictions are reflected in the plan exactly as given.",
            },
            {
              term: "Medicines and meals",
              detail: "Your medicines are noted, and meal times and contents are arranged around them.",
            },
            { term: "Updates", detail: "As new test results come in, the plan is updated to your changing needs." },
          ],
        },
        faqs: [
          {
            question: "What should I bring to the session?",
            answer:
              "Your most recent blood test results, your diagnoses, the medicines you take and your doctor's dietary recommendations, if you have them.",
          },
          {
            question: "Does a nutrition plan replace my medicines?",
            answer:
              "No. A nutrition plan supports your treatment; every decision about your medicines belongs to your doctor.",
          },
          {
            question: "When is my plan updated?",
            answer: "At follow-up sessions and whenever new test results come in, according to your changing needs.",
          },
        ],
        need: "I have a health condition and blood test results",
        imageAlt: "A stethoscope on a light blue background",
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
          "Kan şekeri dengesine uygun öğün planı ve karbonhidrat sayımı eğitimi; tahlil sonuçlarınız birlikte değerlendirilir.",
        intro:
          "Diyabette doğru öğün planı, kan şekerini dengede tutmanın temelidir. Karbonhidrat sayımını birlikte öğreniyor, öğünlerinizi yaşamınıza ve tedavinize uygun biçimde düzenliyoruz.",
        audience: [
          "Tip 1 ya da tip 2 diyabeti olanlar",
          "Gebelik diyabeti tanısı alanlar",
          "Kan şekeri dengesini korumak isteyenler",
        ],
        focus: {
          title: "Karbonhidrat sayımı nedir?",
          lead: "Öğünlerdeki karbonhidrat miktarını takip ederek kan şekerini daha öngörülebilir kılmayı amaçlayan bir yöntem.",
          points: [
            {
              term: "Değişim",
              detail:
                "Belirli bir karbonhidrat miktarı, çoğunlukla 15 gram, bir değişim sayılır. Farklı yiyecekler aynı ölçüyle karşılaştırılır.",
            },
            {
              term: "Etiket okuma",
              detail:
                "Paketli ürünlerde toplam karbonhidrat ve porsiyon bilgisinin nasıl okunacağı birlikte çalışılır.",
            },
            {
              term: "Öğün dengesi",
              detail: "Karbonhidrat yasaklanmaz; gün içine dengeli dağıtılır, lif ve proteinle birlikte planlanır.",
            },
            {
              term: "İnsülin",
              detail: "Doz kararları hekiminize aittir; sayım, bu kararları destekleyen bir araçtır.",
            },
          ],
        },
        faqs: [
          {
            question: "Diyabette ekmek ve meyve tamamen yasak mı?",
            answer:
              "Hayır. Önemli olan miktar, tür ve öğündeki dengedir. Tam tahıllar ve meyveler uygun porsiyonlarla planda yer alabilir.",
          },
          {
            question: "Karbonhidrat sayımını öğrenmek zor mu?",
            answer:
              "İlk başta yeni gelebilir. Sık tükettiğiniz yiyeceklerle başlayarak, örnek öğünler üzerinden adım adım öğrenilir.",
          },
          {
            question: "Kan şekeri ölçümlerimi getirmeli miyim?",
            answer:
              "Evet. Ölçüm kayıtlarınız, HbA1c dahil tahlil sonuçlarınız ve kullandığınız ilaçlar değerlendirmeyi kolaylaştırır.",
          },
        ],
        need: "Diyabetim ya da kan şekeri sorunum var",
        imageAlt: "Sebzeli bir yemek tabağının önünde kan şekeri ölçüm cihazı",
      },
      en: {
        title: "Diabetes Nutrition",
        summary:
          "A meal plan that supports steady blood sugar, with carbohydrate counting education; we review your test results together.",
        intro:
          "In diabetes, the right meal plan is the basis for keeping blood sugar steady. We learn carbohydrate counting together and arrange your meals to suit your life and your treatment.",
        audience: [
          "People with type 1 or type 2 diabetes",
          "People diagnosed with gestational diabetes",
          "People who want to keep their blood sugar balanced",
        ],
        focus: {
          title: "What is carbohydrate counting?",
          lead: "A method that aims to make blood sugar more predictable by keeping track of the carbohydrate in each meal.",
          points: [
            {
              term: "Exchanges",
              detail:
                "A set amount of carbohydrate, usually 15 grams, counts as one exchange. Different foods are compared on the same scale.",
            },
            {
              term: "Reading labels",
              detail: "We practise reading total carbohydrate and serving size on packaged foods together.",
            },
            {
              term: "Balanced meals",
              detail:
                "Carbohydrates are not banned; they are spread evenly across the day and planned alongside fibre and protein.",
            },
            {
              term: "Insulin",
              detail: "Dosing decisions belong to your doctor; counting is a tool that supports them.",
            },
          ],
        },
        faqs: [
          {
            question: "Are bread and fruit completely off-limits with diabetes?",
            answer:
              "No. What matters is the amount, the type and the balance of the meal. Whole grains and fruit can be part of the plan in suitable portions.",
          },
          {
            question: "Is carbohydrate counting hard to learn?",
            answer:
              "It can feel new at first. You learn it step by step, starting with the foods you eat most often and working through sample meals.",
          },
          {
            question: "Should I bring my blood sugar readings?",
            answer:
              "Yes. Your readings, test results including HbA1c and the medicines you take make the assessment easier.",
          },
        ],
        need: "I have diabetes or blood sugar problems",
        imageAlt: "A blood glucose meter in front of a plate of vegetables",
      },
    },
  },
  "yuz-yuze-danismanlik": {
    image: "consultation",
    thumb: inPersonThumb,
    text: {
      tr: {
        title: "Yüz Yüze Danışmanlık",
        summary: "Nilüfer'de birebir görüşme: ölçüm, vücut analizi, değerlendirme ve size özel plan aynı masada.",
        intro:
          "Yüz yüze görüşmede sizi tanıyor, ölçümlerinizi alıyor ve planı birlikte kuruyoruz. Vücut analizi gibi cihaz gerektiren ölçümler aynı görüşmede yapılır; takip görüşmeleri aynı adreste devam eder.",
        audience: [
          "Bursa'da ya da yakınında yaşayanlar",
          "Birebir, aynı masada görüşmeyi tercih edenler",
          "Ölçüm ve vücut analizini düzenli yaptırmak isteyenler",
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
      },
      en: {
        title: "In-Person Consultation",
        summary:
          "One-to-one sessions in Nilüfer: measurements, body composition analysis, assessment and your personal plan, all at the same table.",
        intro:
          "In an in-person session I get to know you, take your measurements and we build the plan together. Measurements that need a device, such as body composition analysis, are done in the same session, and follow-ups continue at the same address.",
        audience: [
          "People living in or near Bursa",
          "People who prefer to meet face to face",
          "People who want regular measurements and body composition analysis",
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
          "Türkiye'nin her yerinden görüntülü görüşmeyle: aynı değerlendirme, kişiye özgü plan ve düzenli takip.",
        intro:
          "Nerede yaşarsanız yaşayın, aynı özenle. Görüntülü görüşmelerle ön değerlendirme, kişiye özgü plan ve düzenli takip; yüz yüze görüşmelerle aynı süreç, size en uygun saatte.",
        audience: [
          "Bursa dışında yaşayanlar",
          "Yoğun tempo nedeniyle görüşmeye gelemeyenler",
          "Taşınma ya da seyahat nedeniyle takibini sürdürmek isteyenler",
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
      },
      en: {
        title: "Online Consultation",
        summary: "Video sessions from anywhere in Türkiye: the same assessment, a personal plan and regular follow-up.",
        intro:
          "Wherever you live, with the same care. A first assessment over video, a personal plan and regular follow-up: the same process as in-person sessions, at the time that suits you best.",
        audience: [
          "People living outside Bursa",
          "People whose schedule makes it hard to come in person",
          "People who want to keep up their follow-up while moving or travelling",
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
          "Kliniğe gelerek yalnızca ölçüm hizmeti alabilir; yağ, kas, vücut suyu ve bölgesel dağılımınızı ayrıntılı bir raporla görebilirsiniz.",
        intro:
          "Bu hizmet beslenme danışmanlığı ya da diyet listesi içermez. Boy, kilo ve çevre ölçümleriniz alınır; vücut analiz cihazının oluşturduğu sonuçlar birlikte incelenir ve ölçüm raporunuz açıklanır.",
        audience: [
          "Vücut kompozisyonunu ve başlangıç noktasını öğrenmek isteyenler",
          "Kas, yağ ve vücut suyu dengesini takip etmek isteyenler",
          "Spor sürecindeki değişimi ölçümlerle izlemek isteyenler",
        ],
        focus: {
          title: "Raporda hangi çıktılar yer alır?",
          lead: "Tartıdaki tek sayının ötesinde, vücut kompozisyonunuzu farklı göstergelerle birlikte görürsünüz.",
          points: [
            {
              term: "Vücut kompozisyonu",
              detail:
                "Ağırlık, yağ oranı ve yağ kütlesi, yağsız kütle, kas, iskelet kası, mineral ve vücut suyu değerleri.",
            },
            {
              term: "Metabolik göstergeler",
              detail:
                "Beden kitle indeksi, bazal metabolizma hızı, metabolik yaş, obezite derecesi ve iç yağlanma değeri.",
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
              "Ağır bir öğünden hemen sonra ölçüm yapılmaması önerilir. Önceki birkaç saat hafif kalmanız ve yoğun egzersizden kaçınmanız sonuçların doğruluğunu artırır.",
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
      },
      en: {
        title: "Body Analysis and Measurement",
        summary:
          "Visit the practice for a standalone measurement and receive a detailed report of body fat, muscle, body water and segmental distribution.",
        intro:
          "This service does not include nutrition counselling or a diet plan. Your height, weight and circumferences are measured; the body analyser results are then reviewed with you and explained through your measurement report.",
        audience: [
          "People who want to understand their body composition and starting point",
          "People who want to track their muscle, fat and body-water balance",
          "People who want to measure changes during an exercise programme",
        ],
        focus: {
          title: "What does the report include?",
          lead: "Beyond the single number on the scale, it shows your body composition through several indicators.",
          points: [
            {
              term: "Body composition",
              detail:
                "Weight, body-fat percentage and mass, lean mass, muscle, skeletal muscle, minerals and body-water values.",
            },
            {
              term: "Metabolic indicators",
              detail: "Body mass index, basal metabolic rate, metabolic age, degree of obesity and visceral-fat value.",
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
              "It's best not to be measured straight after a heavy meal. Keeping things light for a few hours beforehand and avoiding intense exercise makes the results more accurate.",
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
      },
    },
  },
};

export type Offering = OfferingText & {
  id: OfferingId;
  kind: OfferingKind;
  slug: string;
  href: string;
  image: LocalPhoto;
  thumb: LocalPhoto;
  hero: LocalPhoto & { aspect: number };
  featured: boolean;
};

/** Studio's documents for the offerings (sanity/fetch getOfferingContent). */
export type OfferingContent = OFFERINGS_QUERY_RESULT;
type StudioText = NonNullable<OfferingContent[number]["tr"]>;

const filled = (value: string | null | undefined): value is string => Boolean(value?.trim());

/** Studio's text field by field; an empty field keeps the text written here. */
function mergeText(code: OfferingText, studio: StudioText | null | undefined): OfferingText {
  if (!studio) return code;
  const audience = (studio.audience ?? []).filter(filled);
  const points = (studio.focus?.points ?? []).flatMap((p) =>
    filled(p.term) && filled(p.detail) ? [{ term: p.term, detail: p.detail }] : [],
  );
  const faqs = (studio.faqs ?? []).flatMap((f) =>
    filled(f.question) && filled(f.answer) ? [{ question: f.question, answer: f.answer }] : [],
  );
  return {
    title: filled(studio.title) ? studio.title : code.title,
    summary: filled(studio.summary) ? studio.summary : code.summary,
    intro: filled(studio.intro) ? studio.intro : code.intro,
    audience: audience.length > 0 ? audience : code.audience,
    focus: {
      title: filled(studio.focus?.title) ? studio.focus.title : code.focus.title,
      lead: filled(studio.focus?.lead) ? studio.focus.lead : code.focus.lead,
      points: points.length > 0 ? points : code.focus.points,
      // The note is optional: once Studio has the section, an empty note means none.
      note: studio.focus ? (filled(studio.focus.note) ? studio.focus.note : undefined) : code.focus.note,
    },
    faqs: faqs.length > 0 ? faqs : code.faqs,
    need: filled(studio.need) ? studio.need : code.need,
    imageAlt: filled(studio.imageAlt) ? studio.imageAlt : code.imageAlt,
  };
}

function studioEntry(id: OfferingId, content: OfferingContent | null | undefined) {
  return content?.find((entry) => entry.offeringId === id);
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
    slug: offeringSlug(id, locale),
    href: offeringPath(id, locale),
    image,
    thumb: source.thumb ? { src: source.thumb, alt: image.alt, quality: 90 } : image,
    hero: source.hero
      ? { ...photo(source.hero.photo, locale), aspect: source.hero.aspect }
      : { ...image, aspect: 4 / 3 },
    featured: typeof studio?.featured === "boolean" ? studio.featured : (source.featured ?? false),
  };
}

/** In Studio's order (its "Sıra" field), else in the order of OFFERING_ROUTES. */
export function getOfferings(locale: Locale, kind?: OfferingKind, content?: OfferingContent | null): Offering[] {
  const rank = (id: OfferingId) => {
    const order = studioEntry(id, content)?.order;
    return typeof order === "number" ? order : (OFFERING_IDS.indexOf(id) + 1) * 10;
  };
  return OFFERING_IDS.filter((id) => !kind || OFFERING_ROUTES[id].kind === kind)
    .map((id, index) => ({ id, index, rank: rank(id) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ id }) => getOffering(id, locale, content));
}

/** The code's text in both languages, for seeding Studio. */
export function offeringSource(id: OfferingId) {
  const { text, featured } = SOURCES[id];
  return { text, featured: featured ?? false, kind: OFFERING_ROUTES[id].kind };
}

/** Turkish title for an offering id, for the e-mail the dietitian reads. */
export function offeringTitleTr(id: string) {
  return id in SOURCES ? SOURCES[id as OfferingId].text.tr.title : undefined;
}
