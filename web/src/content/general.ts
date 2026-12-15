import type { Localized } from "@/i18n/config";

/**
 * Site-wide copy in both languages. Everything here was confirmed by the client (CV and
 * practice notes); English follows the Turkish meaning, not a looser marketing version.
 */
export type Term = { term: string; detail: string };
export type FaqItem = { question: string; answer: string };

export const SITE_COPY: Localized<{ description: string; headline: string; intro: string; titleSuffix: string }> = {
  tr: {
    description:
      "Diyetisyen Elif Sude Özkan ile kişiye özel beslenme danışmanlığı: Nilüfer, Bursa'da yüz yüze, Türkiye'nin her yerinden online. Ölçümle başlayan, takiple kalıcı olan programlar.",
    headline: "Beslenmenizi hayatınıza göre tasarlayalım.",
    intro:
      "Ölçümle başlayan, size özel kurulan ve düzenli takiple alışkanlığa dönüşen bir beslenme danışmanlığı. Nilüfer'de yüz yüze ya da Türkiye'nin her yerinden online.",
    titleSuffix: "Diyetisyen, Nilüfer Bursa",
  },
  en: {
    description:
      "Personal nutrition counselling with dietitian Elif Sude Özkan: in person in Nilüfer, Bursa, and online from anywhere in Türkiye. Programmes that start with measurements and last through follow-up.",
    headline: "Let's design your nutrition around your life.",
    intro:
      "Nutrition counselling that starts with measurements, is built around you and becomes habit through regular follow-up. In person in Nilüfer, or online from anywhere in Türkiye.",
    titleSuffix: "Dietitian in Nilüfer, Bursa",
  },
};

/** How a consultation unfolds, in the order it happens (from the CV's practice notes). */
export const PROCESS: Localized<Term[]> = {
  tr: [
    {
      term: "Ön görüşme",
      detail: "Beslenme alışkanlıklarınızı ve geçmişinizi konuşuruz; boy, kilo ve çevre ölçümleri alınır.",
    },
    { term: "Değerlendirme", detail: "Kan tahlili ve vücut analizi sonuçlarınızı birlikte yorumlarız." },
    {
      term: "Kişiye özgü plan",
      detail: "Yaşamınıza, yaş döneminize ve varsa sağlık durumunuza göre uygulanabilir bir program hazırlanır.",
    },
    { term: "Düzenli takip", detail: "Görüşmelerle plan güncellenir; kalıcı alışkanlıklar adım adım oturur." },
  ],
  en: [
    {
      term: "First consultation",
      detail: "We talk about your eating habits and history; height, weight and circumference measurements are taken.",
    },
    { term: "Assessment", detail: "We interpret your blood test and body composition results together." },
    {
      term: "Personal plan",
      detail: "A practical programme is prepared to suit your life, your stage of life and any health conditions.",
    },
    {
      term: "Regular follow-up",
      detail: "The plan is updated at each session; lasting habits settle in step by step.",
    },
  ],
};

/** Questions a first-time visitor asks, answered only with confirmed facts. Sanity overrides the Turkish list. */
export const DEFAULT_FAQS: Localized<FaqItem[]> = {
  tr: [
    {
      question: "İlk görüşmede neler yapılıyor?",
      answer:
        "Beslenme alışkanlıklarınızı ve sağlık geçmişinizi konuşuruz; boy, kilo ve çevre ölçümleriniz alınır. Varsa kan tahlili ve vücut analizi sonuçlarınızı birlikte değerlendiririz.",
    },
    {
      question: "Görüşmeler yüz yüze mi, online mı?",
      answer:
        "İkisi de mümkün. Yüz yüze görüşmeler Nilüfer'de, Mossa Rooms Özlüce'de yapılır. Online görüşmelerle Türkiye'nin her yerinden aynı süreci görüntülü olarak yürütürüz.",
    },
    {
      question: "Randevu talebi gönderince randevum kesinleşiyor mu?",
      answer:
        "Hayır. Talebiniz e-postayla bana ulaşır; size seçtiğiniz kanaldan dönüp uygun gün ve saati birlikte belirleriz. Randevunuz o zaman kesinleşir.",
    },
    {
      question: "Hangi gruplarla çalışıyorsunuz?",
      answer:
        "Yetişkinler, anne ve çocuk, gebelik ve emzirme dönemi ile ileri yaş. Ayrıca hastalık durumlarında bireysel gereksinimlere uygun beslenme planlaması yapıyorum.",
    },
    {
      question: "Hazır bir diyet listesi mi veriyorsunuz?",
      answer:
        "Hayır. Program yaşamınıza, alışkanlıklarınıza ve sağlık durumunuza göre hazırlanır; güncel kılavuzlara dayanır ve düzenli takiple birlikte güncellenir.",
    },
    {
      question: "Online görüşme nasıl yapılıyor?",
      answer:
        "Görüntülü görüşmeyle. Ön değerlendirme, kişiye özgü plan ve düzenli takip yüz yüze görüşmeyle aynı şekilde ilerler.",
    },
  ],
  en: [
    {
      question: "What happens at the first session?",
      answer:
        "We talk about your eating habits and health history, and take your height, weight and circumference measurements. If you have blood test or body composition results, we review them together.",
    },
    {
      question: "Are sessions in person or online?",
      answer:
        "Both are possible. In-person sessions take place in Nilüfer, at Mossa Rooms Özlüce. Online, we follow the same process by video from anywhere in Türkiye.",
    },
    {
      question: "Is my appointment confirmed once I send a request?",
      answer:
        "No. Your request reaches me by email; I get back to you on the channel you chose and we set a suitable day and time together. Your appointment is confirmed then.",
    },
    {
      question: "Which groups do you work with?",
      answer:
        "Adults, mothers and children, pregnancy and breastfeeding, and later life. I also plan nutrition around individual needs in health conditions.",
    },
    {
      question: "Do you hand out a ready-made diet list?",
      answer:
        "No. Your programme is prepared around your life, habits and health; it is based on current guidelines and updated with regular follow-up.",
    },
    {
      question: "How does an online session work?",
      answer:
        "By video call. The first assessment, personal plan and regular follow-up work the same way as in person.",
    },
  ],
};

/** Home page, beside her portrait. */
export const FACTS: Localized<string[]> = {
  tr: [
    "Hazır liste yok: program yalnızca size göre hazırlanır",
    "Ölçüm, tahlil ve vücut analiziyle başlayan değerlendirme",
    "Her görüşmede birlikte güncellenen plan",
    "Yetişkin, anne ve çocuk, gebelik ve ileri yaş dönemleri için ayrı yaklaşım",
  ],
  en: [
    "No ready-made lists: your programme is prepared for you alone",
    "An assessment that starts with measurements, blood tests and body composition analysis",
    "A plan updated together at every session",
    "A separate approach for adults, mother and child, pregnancy and later life",
  ],
};

/** "Merhaba, ben Elif…" on Hakkımda. */
export const STORY: Localized<string[]> = {
  tr: [
    "Acıbadem Üniversitesi Beslenme ve Diyetetik bölümünden mezun oldum. Hastane polikliniklerinden özel bir diyetisyen kliniğine uzanan stajlarım boyunca, beslenmenin her insanda farklı bir hikâye olduğunu gördüm.",
    "Bugün yetişkinlerden anne ve çocuklara, gebelik döneminden ileri yaşa kadar farklı ihtiyaçlarla çalışıyorum. Her süreç sizi dinlemekle başlıyor; ölçümleriniz, tahlilleriniz ve alışkanlıklarınız birlikte değerlendiriliyor.",
    "Amacım kısa süreli bir diyet değil. Sevdiğiniz yemeklerle, gündelik hayatınıza uyan ve yıllarca sürdürebileceğiniz bir düzeni birlikte kurmak.",
  ],
  en: [
    "I graduated from the Department of Nutrition and Dietetics at Acıbadem University. During my internships, from hospital outpatient clinics to a private dietitian's practice, I saw that nutrition tells a different story for every person.",
    "Today I work with a wide range of needs, from adults to mothers and children, and from pregnancy to later life. Every process starts with listening to you; your measurements, blood tests and habits are assessed together.",
    "My aim isn't a short-term diet. It's to build, together, a routine with the food you love that fits your everyday life and that you can keep for years.",
  ],
};

export const PRINCIPLES: Localized<{ title: string; text: string }[]> = {
  tr: [
    {
      title: "Size özel",
      text: "Hazır liste yok. Planınız; yaşınıza, işinize, alışkanlıklarınıza ve damak zevkinize göre kurulur.",
    },
    {
      title: "Ölçülebilir",
      text: "Ölçümler, vücut analizi ve tahlil sonuçlarıyla ilerlemenizi tahminle değil, verilerle izleriz.",
    },
    {
      title: "Sürdürülebilir",
      text: "Yasaklar yerine küçük ve kalıcı adımlar. Her görüşmede planı birlikte güncelleriz.",
    },
  ],
  en: [
    { title: "Personal", text: "No ready-made lists. Your plan is built around your age, work, habits and tastes." },
    {
      title: "Measurable",
      text: "With measurements, body composition analysis and blood test results, we track your progress with data, not guesswork.",
    },
    {
      title: "Sustainable",
      text: "Small, lasting steps instead of bans. We update the plan together at every session.",
    },
  ],
};

/** What every consultation includes, from the CV's practice notes; true for each specialty and service. */
export const INCLUDED: Localized<string[]> = {
  tr: [
    "Beslenme alışkanlıklarınızın ve sağlık geçmişinizin konuşulduğu ön görüşme",
    "Boy, kilo ve çevre ölçümleri",
    "Kan tahlili ve vücut analizi sonuçlarının birlikte yorumlanması",
    "Yaşamınıza ve sağlık durumunuza uygun, kişiye özgü program",
    "Düzenli takip görüşmeleriyle planın güncellenmesi",
  ],
  en: [
    "A first consultation about your eating habits and health history",
    "Height, weight and circumference measurements",
    "Blood test and body composition results interpreted together",
    "A personal programme suited to your life and health",
    "Plan updates at regular follow-up sessions",
  ],
};

/** Outputs shown on the standalone body-analysis report; this service does not include a diet plan. */
export const BODY_ANALYSIS_REPORT: Localized<string[]> = {
  tr: [
    "Ağırlık, ideal kilo aralığı ve beden kitle indeksi (BMI)",
    "Vücut yağ oranı, yağ kütlesi, yağsız kütle ve kas değerleri",
    "Toplam vücut suyu ile hücre içi ve hücre dışı sıvı değerleri",
    "Bazal metabolizma hızı, metabolik yaş, obezite derecesi ve iç yağlanma",
    "Kol, bacak ve gövde için bölgesel yağ ve kas dağılımı",
    "Tekrarlanan ölçümlerde ağırlık, yağ, yağsız kütle ve su değişim grafikleri",
  ],
  en: [
    "Weight, ideal-weight range and body mass index (BMI)",
    "Body-fat percentage, fat mass, lean mass and muscle values",
    "Total body water plus intracellular and extracellular fluid values",
    "Basal metabolic rate, metabolic age, degree of obesity and visceral fat",
    "Segmental fat and muscle distribution for the arms, legs and trunk",
    "Weight, fat, lean-mass and body-water trend charts across repeat measurements",
  ],
};

/** "Nasıl ilerler?" beside the appointment form. */
export const APPOINTMENT_STEPS: Localized<Term[]> = {
  tr: [
    { term: "Talep", detail: "Formu gönderirsiniz; bilgileriniz e-postayla bana ulaşır." },
    { term: "Dönüş", detail: "Seçtiğiniz kanaldan size dönüş yaparım." },
    { term: "Zaman", detail: "Görüşme gününü ve saatini birlikte belirleriz." },
    { term: "Görüşme", detail: "Ön görüşme, ölçüm ve değerlendirmeyle başlarız." },
  ],
  en: [
    { term: "Request", detail: "You send the form; your details reach me by email." },
    { term: "Reply", detail: "I get back to you on the channel you chose." },
    { term: "Time", detail: "We set the day and time of the session together." },
    { term: "Session", detail: "We begin with a first consultation, measurements and an assessment." },
  ],
};

/** "Ön görüşmeye hazırlık": what to bring, in the order a visitor gathers it. */
export const VISIT_PREP: Localized<Term[]> = {
  tr: [
    {
      term: "Tahlil sonuçları",
      detail: "Varsa güncel kan tahlili sonuçlarınız; online görüşmede önceden iletebilirsiniz.",
    },
    { term: "İlaç ve takviyeler", detail: "Düzenli kullandığınız ilaçların ve takviyelerin adları." },
    {
      term: "Birkaç günlük not",
      detail: "İsterseniz son birkaç günde ne yediğinizi kısaca yazın; değerlendirmeyi kolaylaştırır.",
    },
    { term: "Hedef ve sorular", detail: "Neyi değiştirmek istediğiniz ve aklınızdaki sorular." },
    {
      term: "Ölçüm için",
      detail: "Rahat kıyafetler. Vücut analizinden önceki birkaç saat ağır yemek ve yoğun egzersizden kaçının.",
    },
    { term: "Online görüşmede", detail: "Kameralı bir cihaz, sessiz bir ortam; varsa evdeki tartınız ve bir mezura." },
  ],
  en: [
    {
      term: "Blood tests",
      detail: "Your recent blood test results, if you have them; for online sessions you can send them in advance.",
    },
    { term: "Medicines and supplements", detail: "The names of the medicines and supplements you take regularly." },
    {
      term: "A few days' notes",
      detail: "If you like, jot down what you've eaten over the last few days; it makes the assessment easier.",
    },
    { term: "Goals and questions", detail: "What you'd like to change and any questions on your mind." },
    {
      term: "For measurements",
      detail:
        "Comfortable clothes. Avoid heavy meals and intense exercise for a few hours before body composition analysis.",
    },
    {
      term: "For online sessions",
      detail: "A device with a camera and a quiet room; your bathroom scale and a tape measure, if you have them.",
    },
  ],
};
