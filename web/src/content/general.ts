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
        "Bebeklikten ileri yaşa her dönemde: gebeliğe hazırlık, gebelik ve emzirme, ek gıdaya geçiş, okul çağı, ergenlik, kadın sağlığı ve menopoz. Diyabet, insülin direnci, sindirim sorunları ve besin alerjileri gibi sağlık durumlarında, sporcu ve bitkisel beslenmede de kişiye özel plan hazırlıyorum.",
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
        "Every stage from infancy to later life: preparing for pregnancy, pregnancy and breastfeeding, starting solids, school age, adolescence, women's health and menopause. I also prepare personal plans for health conditions such as diabetes, insulin resistance, digestive problems and food allergies, and for sports and plant-based nutrition.",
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
    "Bebeklikten ileri yaşa, her dönem ve ihtiyaç için ayrı yaklaşım",
  ],
  en: [
    "No ready-made lists: your programme is prepared for you alone",
    "An assessment that starts with measurements, blood tests and body composition analysis",
    "A plan updated together at every session",
    "A separate approach for every stage and need, from infancy to later life",
  ],
};

/** "Merhaba, ben Elif…" on Hakkımda, in her own words from her first blog post. Sanity overrides it. */
export const STORY: Localized<string[]> = {
  tr: [
    "Mutfakta başlayan merakım beni Beslenme ve Diyetetik'e getirdi. Bir şeyi yalnızca öyle olduğu için kabul etmek bana hiç yetmedi; bugün de her önerinin nedenini güncel araştırmalarla sorguluyorum.",
    "Bir insanın beslenmesini yalnızca tabağına bakarak anlayamazsınız. Bu yüzden önce sizi tanıyorum: işinizi, uykunuzu, stresinizi, vazgeçemediklerinizi. Programınızı hazır bir listeden değil, sıfırdan ve size göre yazıyorum.",
    "Kontrol görüşmeleri hesap verme günü değil. Amacım, bir gün listeye ihtiyaç duymadan kendi tabağınızı kurabilmeniz.",
  ],
  en: [
    "My curiosity started in the kitchen and led me to Nutrition and Dietetics. Accepting something just because that's how it is was never enough for me; I still question the reason behind every recommendation with current research.",
    "You can't understand someone's nutrition just by looking at their plate. So I get to know you first: your work, your sleep, your stress, the things you can't give up. I write your programme from scratch, for you, not from a ready-made list.",
    "Follow-up sessions aren't a day of reckoning. My aim is that one day you can build your own plate without needing a list.",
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
