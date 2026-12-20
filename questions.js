/* =====================================================================
   بنك الأسئلة — عدّل هنا فقط، لا تحتاج تلمس index.html
   ---------------------------------------------------------------------
   القسم:  { id, title, icon, explanation:[سطور], mockup, questions:[] }
   السؤال: { id, type, text, hint, options, def, showIf }
     type    : yesno | single | multi | number | open
     options : { key: 'النص الظاهر' }   (للـ single و multi)
     def     : مفتاح الخيار «الأشيع في السوق» (أو مصفوفة مفاتيح في multi)
     unit    : وحدة الرقم (للـ number)
     showIf  : دالة ترجع true لو السؤال ينطبق
   لا تغيّر id بعد ما يبدأ العميل الإجابة، لأن إجابته محفوظة عليه.
   ===================================================================== */

/* chose: اختار العميل هذا الخيار صراحةً */
function chose(a, id, value) {
  return [].concat((a[id] && a[id].choice) || []).includes(value);
}

/* may: السؤال يظهر إلا إذا اختار العميل صراحةً شيئاً يستبعده
   (لو ما جاوب، أو جاوب بالصوت أو «غير ذلك»، نعرض السؤال) */
function may(a, id, ...values) {
  const c = a[id] && a[id].choice;
  const list = Array.isArray(c) ? c : (c ? [c] : []);
  return !list.length || list.includes('__other') || values.some(v => list.includes(v));
}
const REC    = a => may(a, 'services', 'recruit');
const RENT   = a => may(a, 'services', 'rent');
const TRANS  = a => may(a, 'services', 'transfer');
const HOURLY = a => RENT(a) && may(a, 'rent-types', 'hour');
const DAILY  = a => RENT(a) && may(a, 'rent-types', 'day');
const MONTHLY= a => RENT(a) && may(a, 'rent-types', 'month');
const COMPANY= a => may(a, 'customers', 'company');
const BNPL   = a => may(a, 'pay-methods', 'tabby', 'tamara');
const VAT    = a => may(a, 'vat-registered', 'yes');

const SECTIONS = [

/* 1 */ {
  id: 'business', title: 'عن شغلكم', icon: '🏢', mockup: 'home',
  explanation: [
    'التطبيق يخلي العميل يشوف العمالة المتاحة من جواله بدل ما يزوركم.',
    'يختار، ويطلب، ويدفع، ويعرف طلبه وين وصل.',
    'أول شي نبغى نفهم شغلكم وإيش يهمكم.'
  ],
  questions: [
    { id:'goals', type:'multi', text:'إيش أهم شي تبغونه من التطبيق؟', hint:'عشان نعطي الأهم أكبر مساحة وأفضل تصميم.',
      options:{ orders:'نزيد الطلبات والمبيعات', less_calls:'نقلل الاتصالات والسؤال عن الطلب', online_pay:'العميل يدفع أونلاين', image:'صورة أقوى للشركة', control:'تنظيم شغل الموظفين' } },
    { id:'customers', type:'multi', text:'مين عملاؤكم؟', hint:'الشركات تحتاج بيانات ومستندات مختلفة عن الأفراد.',
      options:{ individual:'أفراد وعائلات', company:'شركات ومؤسسات' }, def:'individual' },
    { id:'cities', type:'open', text:'أي مدن تخدمونها الآن؟', hint:'التطبيق يعرض للعميل المدن اللي تخدمونها فقط.' },
    { id:'branches', type:'number', unit:'فرع', text:'كم فرع عندكم؟', hint:'عشان نعرض العناوين. ولو كل فرع له موظفين وطلبات لحاله قولوها بالصوت.' },
    { id:'edge', type:'open', text:'ليش العميل يختاركم أنتم وما يروح لغيركم؟', hint:'عشان نبرز ميزتكم داخل التطبيق.' },
    { id:'competitor', type:'open', text:'إيش اللي ما عجبكم في تطبيق «فن الفيصل»؟ وإيش اللي عجبكم؟', hint:'عشان نتجنب العيوب ونطلع بشي أحسن.' },
    { id:'success', type:'multi', text:'بعد ٦ شهور، كيف تعرفون إن التطبيق نجح؟', hint:'عشان نضيف الأرقام اللي تقيسون بها داخل لوحة التحكم.',
      options:{ orders:'عدد الطلبات من التطبيق', revenue:'المبلغ المحصّل أونلاين', downloads:'عدد المسجلين', calls:'قلة الاتصالات', rating:'تقييم العملاء' } }
  ]
},

/* 2 */ {
  id: 'services', title: 'الخدمات وخطواتها', icon: '🧳', mockup: 'services',
  explanation: [
    'الاستقدام: عامل جديد يجي من برا المملكة.',
    'الإيجار: عامل يشتغل عند العميل بالساعة أو اليوم أو الشهر.',
    'نقل الكفالة: عامل موجود بالمملكة تنتقل كفالته للعميل.',
    'كل طلب يمر بمراحل، والعميل يشوفها خطوة خطوة.'
  ],
  questions: [
    { id:'services', type:'multi', text:'أي خدمات تبغونها في أول نسخة من التطبيق؟', hint:'كل خدمة لها شاشات وخطوات خاصة. الأسئلة الجاية تتغير حسب اختياركم.',
      options:{ recruit:'الاستقدام من الخارج', rent:'الإيجار', transfer:'نقل الكفالة' }, def:['recruit','rent','transfer'] },
    { id:'professions', type:'multi', text:'أي مهن تقدمونها؟', hint:'عشان نجهز قائمة المهن اللي يفلتر بها العميل.',
      options:{ maid:'عاملة منزلية', driver:'سائق خاص', nanny:'مربية', cook:'طباخ', nurse:'ممرضة منزلية', pro:'عمالة مهنية للشركات' }, def:['maid','driver'] },
    { id:'nationalities', type:'multi', text:'من أي جنسيات تجيبون العمالة؟', hint:'تظهر في فلتر الجنسية. تقدرون تضيفون غيرها لاحقاً من لوحة التحكم.',
      options:{ et:'إثيوبيا', id:'إندونيسيا', lk:'سريلانكا', ke:'كينيا', bi:'بوروندي', in:'الهند', pk:'باكستان', bd:'بنغلاديش', ph:'الفلبين', ug:'أوغندا' } },
    { id:'recruit-steps', type:'yesno', text:'مراحل الاستقدام: السداد ← الوكالة ← السفارة ← التأشيرة ← التصريح ← التذكرة ← الوصول ← الاستلام. هل هذي صحيحة؟', hint:'هذي اللي بيشوفها العميل في «وين وصل طلبي». لو فيه زيادة أو نقص قولوه بالصوت.', showIf: REC },
    { id:'recruit-durations', type:'open', text:'كم تاخذ كل مرحلة من مراحل الاستقدام تقريباً؟', hint:'نعرض للعميل موعد متوقع، وننبهكم لو طلب تأخر.', showIf: REC },
    { id:'recruit-conditions', type:'multi', text:'إيش الشروط اللي لازم تتوفر في العميل عشان يستقدم؟', hint:'التطبيق ينبه العميل قبل ما يطلب، فما يدفع ثم يترفض.',
      options:{ visa:'عنده تأشيرة جاهزة', salary:'حد أدنى للراتب', age:'حد أدنى للعمر', family:'سجل الأسرة', none:'ما فيه شروط خاصة' }, def:'visa', showIf: REC },
    { id:'transfer-steps', type:'open', text:'اشرحوا خطوات نقل الكفالة من أول الطلب لين يستلم العميل العامل، وكم تاخذ كل خطوة.', hint:'عشان نعرض للعميل نفس مراحلكم الحقيقية.', showIf: TRANS },
    { id:'transfer-conditions', type:'open', text:'إيش شروط نقل الكفالة على العميل وعلى العامل؟', hint:'التطبيق يعرضها قبل الطلب.', showIf: TRANS },
    { id:'musaned', type:'single', text:'«مساند» إيش دوره في شغلكم؟', hint:'«مساند» منصة وزارة الموارد البشرية للعمالة المنزلية. نبغى نعرف أي خطوة تتم فيها وأي خطوة عندكم.',
      options:{ all:'العقد والدفع كله في مساند', contract:'العقد في مساند والدفع عندنا', follow:'للمتابعة فقط', none:'ما نستخدمها' } },
    { id:'musaned-steps', type:'open', text:'في أي خطوة بالضبط العميل أو الموظف يدخل مساند؟', hint:'عشان التطبيق يوجّه العميل في الوقت الصح وما يتكرر الشغل.',
      showIf: a => may(a, 'musaned', 'all', 'contract', 'follow') },
    { id:'review-time', type:'single', text:'بعد ما العميل يرسل الطلب، متى يرد عليه موظفكم؟', hint:'نعرض للعميل مدة الرد، وننبه الإدارة لو تأخر.',
      options:{ h1:'خلال ساعة', h4:'خلال ساعات', d1:'خلال يوم', d3:'خلال ٢-٣ أيام' }, def:'d1' }
  ]
},

/* 3 */ {
  id: 'rental', title: 'الإيجار', icon: '🕒', mockup: 'rent',
  explanation: [
    'العميل يستأجر عامل لمدة محددة.',
    'يختار المدة والتاريخ والموقع على الخريطة.',
    'ويشوف السعر قبل ما يأكد.'
  ],
  questions: [
    { id:'rent-types', type:'multi', text:'أي أنواع إيجار تقدمون؟', hint:'كل نوع له طريقة حجز مختلفة.',
      options:{ hour:'بالساعة', day:'يومي', month:'شهري' }, def:['month'], showIf: RENT },
    { id:'rent-min-hours', type:'number', unit:'ساعة', text:'إيش أقل عدد ساعات للحجز؟', hint:'التطبيق ما يسمح بحجز أقل منه. الأشيع في السوق ٤ ساعات.', showIf: HOURLY },
    { id:'rent-min-days', type:'number', unit:'يوم', text:'إيش أقل عدد أيام للإيجار اليومي؟', hint:'التطبيق ما يسمح بحجز أقل منه.', showIf: DAILY },
    { id:'rent-months', type:'multi', text:'إيش مدد الإيجار الشهري المتاحة؟', hint:'العميل يختار منها مباشرة.',
      options:{ m1:'شهر', m3:'٣ شهور', m6:'٦ شهور', m12:'سنة' }, def:['m1','m3'], showIf: MONTHLY },
    { id:'rent-renew', type:'single', text:'لما يقرب عقد الإيجار ينتهي، كيف يتجدد؟', hint:'يحدد التذكيرات والدفع المتكرر.',
      options:{ manual:'تذكير، والعميل يجدد بنفسه', auto:'يتجدد ويخصم تلقائياً', staff:'الموظف يتصل عليه' }, def:'manual', showIf: MONTHLY },
    { id:'rent-home', type:'single', text:'العامل المؤجَّر يروح لبيت العميل، ولا العميل يستلمه من عندكم؟', hint:'لو يروح للبيت نحتاج موقع العميل على الخريطة.',
      options:{ home:'نوصله لبيت العميل', pickup:'العميل يستلمه من الفرع', both:'الاثنين' }, def:'home', showIf: RENT },
    { id:'rent-tracking', type:'yesno', text:'هل تبغون العميل يعرف إن العامل في الطريق ووصل؟', hint:'يعني إشعار «العامل في الطريق». التتبع المباشر على الخريطة أغلى وأطول.',
      def:'yes', showIf: a => RENT(a) && may(a, 'rent-home', 'home', 'both') },
    { id:'rent-unserved', type:'single', text:'لو العميل في حي أو منطقة ما تخدمونها، إيش يصير؟', hint:'عشان ما يدفع على شي ما تقدرون تقدمونه.',
      options:{ block:'نمنع الطلب ونبلغه', request:'يرسل طلب ونرد عليه', fee:'نخدمه برسوم توصيل' }, def:'block',
      showIf: a => RENT(a) && may(a, 'rent-home', 'home', 'both') },
    { id:'rent-hours', type:'open', text:'إيش أوقات عمل الإيجار؟ وهل الجمعة والأعياد متاحة؟', hint:'التطبيق يعرض الأوقات المتاحة فقط.', showIf: RENT },
    { id:'rent-conditions', type:'open', text:'إيش شروط الإيجار على العميل؟ (مثلاً: راحة العامل، السكن، ساعات العمل)', hint:'العميل يوافق عليها قبل الدفع.', showIf: RENT }
  ]
},

/* 4 */ {
  id: 'workers', title: 'العمالة والسير الذاتية', icon: '👤', mockup: 'worker',
  explanation: [
    'كل عامل له بطاقة صغيرة في القائمة، وصفحة كاملة لما تفتحها.',
    'العميل يفلتر حسب الجنسية والمهنة والعمر والسعر وغيرها.',
    'البيانات الخاصة تبقى عندكم ولا يشوفها أحد من العملاء.'
  ],
  questions: [
    { id:'card-fields', type:'multi', text:'إيش يظهر في بطاقة العامل بالقائمة؟', hint:'البطاقة صغيرة، فنعرض فيها الأهم فقط.',
      options:{ photo:'الصورة', name:'الاسم', nat:'الجنسية', job:'المهنة', age:'العمر', price:'السعر', exp:'الخبرة', city:'المدينة', rating:'التقييم' }, def:['photo','name','nat','job','age','price'] },
    { id:'detail-fields', type:'multi', text:'وإيش يظهر في صفحة التفاصيل؟', hint:'كل ما زادت المعلومات قلّت أسئلة العملاء. لو تختلف بين الاستقدام والإيجار ونقل الكفالة قولوا الفرق بالصوت.',
      options:{ exp:'سنوات الخبرة وأين اشتغل', skills:'المهارات', lang:'اللغات', religion:'الديانة', marital:'الحالة الاجتماعية', kids:'عدد الأبناء', edu:'المؤهل', size:'الطول والوزن', salary:'الراتب الشهري' }, def:['exp','skills','lang','religion','salary'] },
    { id:'private-fields', type:'multi', text:'إيش اللي لازم ما يشوفه العميل أبداً؟', hint:'حماية لخصوصية العامل ولشغلكم.',
      options:{ passport:'رقم الجواز أو الإقامة', phone:'رقم جوال العامل', fullname:'الاسم الكامل', health:'الملف الصحي', office:'اسم المكتب الخارجي', cost:'التكلفة عليكم' }, def:['passport','phone','fullname','health','office','cost'] },
    { id:'photos', type:'single', text:'صور العمالة كيف تكون؟', hint:'الصور الحقيقية الواضحة ترفع ثقة العميل.',
      options:{ real:'صور حقيقية واضحة', blur:'حقيقية مع إخفاء الوجه', avatar:'رسمة بدل الصورة' }, def:'real' },
    { id:'video', type:'yesno', text:'هل يكون فيه فيديو تعريفي قصير للعامل؟', hint:'الفيديو اختياري لكل عامل.' },
    { id:'who-adds', type:'single', text:'مين يضيف العمالة في النظام؟', hint:'يحدد هل نحتاج مراجعة قبل النشر.',
      options:{ one:'موظف عندكم وينشر مباشرة', review:'موظف يضيف ومدير يوافق', office:'المكتب الخارجي يرسل ونحن ندخلها' }, def:'review' },
    { id:'consent', type:'single', text:'كيف تاخذون موافقة العامل على نشر صوره وبياناته؟', hint:'النشر بدون موافقة ممكن يسبب مشكلة قانونية.',
      options:{ paper:'ورقة موقعة', msg:'رسالة واتساب أو تسجيل', office:'المكتب الخارجي مسؤول', none:'ما نوثقها حالياً' }, def:'paper' },
    { id:'unavailable', type:'single', text:'لو العامل صار غير متاح بعد ما العميل طلبه، إيش تسوون؟', hint:'التطبيق ينبه العميل ويتصرف حسب سياستكم.',
      options:{ alt:'نعرض بديل، ولو رفض نرجع فلوسه', refund:'نرجع المبلغ مباشرة', call:'الموظف يتصل ويتفاهم' }, def:'alt' },
    { id:'reserve', type:'yesno', text:'أول ما العميل يطلب عامل، هل يختفي عن باقي العملاء؟', hint:'عشان ما يطلبه شخصين في نفس الوقت.', def:'yes' },
    { id:'custom-request', type:'yesno', text:'لو العميل ما لقى اللي يبغاه، هل يقدر يرسل «أبغى عامل بهذي المواصفات»؟', hint:'بدل ما يطلع من التطبيق، يوصلكم طلبه.', def:'yes' }
  ]
},

/* 5 */ {
  id: 'orders', title: 'الطلب والمستندات', icon: '📝', mockup: 'order',
  explanation: [
    'العميل يضغط «اطلب الآن» ويعبي نموذج قصير.',
    'ويصور المستندات المطلوبة ويرفقها.',
    'ويقدر يعدل أو يلغي خلال ساعة.'
  ],
  questions: [
    { id:'fields-recruit', type:'multi', text:'في طلب الاستقدام، إيش لازم يكتب العميل؟', hint:'كل ما قلّت الخانات زاد عدد اللي يكملون الطلب.',
      options:{ visa_no:'رقم التأشيرة', id_no:'رقم الهوية', family:'عدد أفراد الأسرة', house:'نوع السكن', salary:'الراتب المعروض', notes:'ملاحظات' }, def:['visa_no','id_no','notes'], showIf: REC },
    { id:'fields-rent', type:'multi', text:'في طلب الإيجار، إيش لازم يكتب العميل؟', hint:'نعرف نرتب الزيارة صح.',
      options:{ date:'تاريخ البداية', duration:'المدة', location:'الموقع على الخريطة', tasks:'المهام المطلوبة', house:'حجم البيت', notes:'ملاحظات' }, def:['date','duration','location'], showIf: RENT },
    { id:'fields-transfer', type:'multi', text:'في طلب نقل الكفالة، إيش لازم يكتب العميل؟', hint:'عشان الطلب يوصلكم كامل من أول مرة.',
      options:{ id_no:'رقم الهوية', job:'العمل المطلوب', date:'موعد الاستلام المناسب', notes:'ملاحظات' }, def:['id_no','notes'], showIf: TRANS },
    { id:'documents', type:'multi', text:'أي مستندات يرفعها العميل؟', hint:'التطبيق ما يقبل الطلب بدون المطلوب. قولوا بالصوت أي مستند لأي خدمة.',
      options:{ id_card:'صورة الهوية', visa:'التأشيرة', salary:'تعريف بالراتب', family:'سجل الأسرة', address:'العنوان الوطني', cr:'السجل التجاري (للشركات)', none:'ما نحتاج مستندات' }, def:['id_card','visa'] },
    { id:'doc-format', type:'yesno', text:'هل نقبل صورة من الجوال أو ملف PDF بحجم لين ١٠ ميجا؟', hint:'يكفي لصورة واضحة أو ملف من عدة صفحات.', def:'yes', showIf: a => !a.documents || may(a, 'documents', 'id_card','visa','salary','family','address','cr') },
    { id:'edit-hour', type:'multi', text:'خلال الساعة الأولى بعد الإرسال، إيش يقدر العميل يسوي؟', hint:'بعد الساعة يصير الإلغاء بموافقة الموظف.',
      options:{ edit_data:'يعدل بياناته ومستنداته', change_worker:'يغير العامل', change_date:'يغير التاريخ أو المدة', cancel:'يلغي الطلب' }, def:['edit_data','cancel'] },
    { id:'edit-after-pay', type:'yesno', text:'لو العميل دفع، هل تبقى مهلة الساعة شغالة؟', hint:'لو لا، يصير الدفع نهاية التعديل.' }
  ]
},

/* 6 */ {
  id: 'contracts', title: 'العقود', icon: '📄', mockup: 'contract',
  explanation: [
    'العقد يحفظ حقكم وحق العميل.',
    'ممكن يشوفه العميل في جواله ويوافق عليه، أو يوقعه عندكم.'
  ],
  questions: [
    { id:'contract-view', type:'single', text:'هل العميل يشوف العقد من التطبيق؟', hint:'فهمنا مبدئياً إنه ما يستلم نسخة من العقد. نبغى نتأكد.',
      options:{ none:'لا، ما يشوفه', view:'يشوفه فقط', download:'يشوفه وينزّله' } },
    { id:'contract-sign', type:'single', text:'كيف يتم توقيع العقد؟', hint:'التوقيع من الجوال يوفر على العميل زيارة الفرع.',
      options:{ app:'يوافق ويوقع من الجوال', musaned:'في مساند', branch:'ورقي في الفرع', call:'يوافق بالتليفون' }, def:'app' },
    { id:'contract-template', type:'yesno', text:'هل عندكم نموذج عقد جاهز لكل خدمة تقدرون ترسلونه لنا؟', hint:'نحتاج نعرف البيانات اللي تتعبى فيه.' },
    { id:'contract-terms', type:'open', text:'إيش أهم الشروط اللي لازم العميل يقرأها ويوافق عليها؟', hint:'نعرضها له واضحة قبل الدفع.' }
  ]
},

/* 7 */ {
  id: 'payment', title: 'الأسعار والدفع', icon: '💳', mockup: 'pay',
  explanation: [
    'العميل يشوف تفاصيل المبلغ قبل ما يدفع.',
    'ويدفع ببطاقة مدى أو فيزا أو Apple Pay أو أقساط.',
    'الفلوس تدخل حساب شركتكم عن طريق «بوابة دفع»، وهي خدمة تستقبل الدفع أونلاين.'
  ],
  questions: [
    { id:'price-basis', type:'multi', text:'السعر يختلف حسب إيش؟', hint:'عشان لوحة التحكم تسمح لكم تحددون السعر صح.',
      options:{ worker:'كل عامل له سعر', nat:'الجنسية', job:'المهنة', exp:'الخبرة', city:'المدينة', speed:'سرعة الإجراءات', season:'الموسم (مثل رمضان)' }, def:['nat','job','exp'] },
    { id:'rent-prices', type:'open', text:'إيش أسعار باقات الإيجار حالياً؟', hint:'أمثلة حقيقية تساعدنا نصمم شاشة السعر.', showIf: RENT },
    { id:'fees-shown', type:'multi', text:'إيش المبالغ اللي تظهر للعميل في التفاصيل؟', hint:'الوضوح يقلل الاعتراضات بعد الدفع.',
      options:{ service:'قيمة الخدمة', gov:'الرسوم الحكومية', insurance:'التأمين', vat:'الضريبة', transport:'التوصيل', salary:'راتب العامل الشهري (للعلم)' }, def:['service','gov','insurance','vat'] },
    { id:'payment-timing', type:'single', text:'متى يدفع العميل؟', hint:'يحدد خطوات الطلب كلها.',
      options:{ full:'كامل المبلغ مرة واحدة', deposit:'عربون ثم الباقي', stages:'دفعات مع مراحل الطلب', differs:'يختلف حسب الخدمة' }, def:'full' },
    { id:'payment-percents', type:'open', text:'كم نسبة كل دفعة؟ ومتى تستحق؟', hint:'مثال: ٣٠٪ عند الطلب و٧٠٪ عند وصول العامل.',
      showIf: a => may(a, 'payment-timing', 'deposit', 'stages', 'differs') },
    { id:'pay-after-accept', type:'single', text:'العميل يدفع قبل ما يراجع الموظف الطلب ولا بعده؟', hint:'الدفع بعد الموافقة يقلل عمليات إرجاع الفلوس.',
      options:{ after:'بعد موافقة الموظف', before:'فوراً مع الطلب' }, def:'after' },
    { id:'pay-methods', type:'multi', text:'أي طرق دفع تبغونها يوم الإطلاق؟', hint:'كل طريقة تحتاج تفعيل، وبعضها تحتاج عقد منفصل.',
      options:{ mada:'مدى', visa:'فيزا وماستركارد', apple:'Apple Pay', stc:'STC Pay', tabby:'تابي (أقساط)', tamara:'تمارا (أقساط)', bank:'تحويل بنكي', cash:'نقداً في الفرع' }, def:['mada','visa','apple'] },
    { id:'bnpl-contract', type:'single', text:'هل عندكم تعاقد مع تابي أو تمارا؟', hint:'الموافقة منهم تاخذ وقت. ولو الأقساط لخدمات معينة فقط قولوها بالصوت.',
      options:{ yes:'عندنا عقد', applied:'قدّمنا وننتظر', no:'لا' }, showIf: BNPL },
    { id:'gateway', type:'single', text:'هل عندكم حساب في «بوابة دفع»؟', hint:'بوابة الدفع هي اللي تخلي التطبيق يستقبل الفلوس، مثل «ميسر» أو «هايبر باي».',
      options:{ yes:'عندنا حساب (قولوا اسمه)', no:'لا، ساعدونا نختار', unsure:'مش متأكد' }, def:'no' },
    { id:'foreign-cards', type:'yesno', text:'هل نقبل بطاقات صادرة من خارج السعودية؟', hint:'لها رسوم أعلى واحتمال احتيال أكبر.', showIf: a => may(a, 'pay-methods', 'visa', 'apple') },
    { id:'pay-fail-hold', type:'single', text:'لو الدفع ما تم، كم يبقى العامل محجوز للعميل؟', hint:'بعدها يرجع متاح للباقين.',
      options:{ m30:'٣٠ دقيقة', h2:'ساعتين', h24:'٢٤ ساعة', h48:'يومين' }, def:'h24' },
    { id:'pay-retries', type:'single', text:'كم مرة يقدر يعيد محاولة الدفع؟', hint:'بعدها يتواصل معكم.',
      options:{ n3:'٣ مرات', n5:'٥ مرات', free:'بدون حد خلال مدة الحجز' }, def:'free' },
    { id:'cancel-policy', type:'open', text:'لو العميل ألغى، كم يرجع له من فلوسه في كل مرحلة؟', hint:'أهم سؤال لتجنب الخلافات. مثال: قبل التأشيرة يرجع كامل ناقص رسوم.' },
    { id:'refund-approver', type:'single', text:'مين يوافق على إرجاع الفلوس؟', hint:'نعطي الصلاحية لهذا الشخص فقط.',
      options:{ owner:'المالك أو المدير العام', manager:'مدير الفرع', accountant:'المحاسب' }, def:'owner' }
  ]
},

/* 8 */ {
  id: 'vat', title: 'الضريبة والفواتير', icon: '🧾', mockup: 'invoice',
  explanation: [
    'بعد كل دفعة يوصل العميل إيصال أو فاتورة.',
    'لو شركتكم مسجلة بالضريبة، فيه نظام رسمي للفواتير لازم نلتزم فيه.'
  ],
  questions: [
    { id:'vat-registered', type:'yesno', text:'هل الشركة مسجلة في ضريبة القيمة المضافة؟', hint:'يحدد شكل الفاتورة وحساب المبلغ.', def:'yes' },
    { id:'vat-included', type:'single', text:'الأسعار المعروضة شاملة الضريبة؟', hint:'عشان ما يتفاجأ العميل وقت الدفع.',
      options:{ incl:'شاملة الضريبة', excl:'تنضاف عند الدفع' }, def:'incl', showIf: VAT },
    { id:'zatca', type:'single', text:'بالنسبة للفوترة الإلكترونية من «هيئة الزكاة والضريبة»، وين وصلتم؟', hint:'الفوترة الإلكترونية تعني إن فواتيركم ترتبط بنظام الهيئة.',
      options:{ linked:'مربوطين فعلاً', notified:'وصلنا إشعار بالربط', software:'برنامج المحاسبة يتولاها', unsure:'ما ندري' }, showIf: VAT },
    { id:'accountant', type:'open', text:'مين المحاسب اللي نرجع له (الاسم والجوال)؟ وأي برنامج محاسبة تستخدمون؟', hint:'لازم يعتمد طريقة حساب الضريبة والفاتورة.' },
    { id:'invoice-sample', type:'yesno', text:'هل تقدرون ترسلون لنا نموذج من فاتورتكم الحالية؟', hint:'نطلع فاتورة التطبيق بنفس البيانات. أرسلوها مع ملف الإجابات.' }
  ]
},

/* 9 */ {
  id: 'guarantee', title: 'الضمان وخدمة ما بعد البيع', icon: '🛡️', mockup: 'guarantee',
  explanation: [
    'بعد ما يستلم العميل العامل ممكن تصير مشكلة.',
    'التطبيق يخليه يبلغكم بسهولة ويتابع الحل.'
  ],
  questions: [
    { id:'guarantee-period', type:'single', text:'كم مدة الضمان أو التجربة بعد الاستلام؟', hint:'التطبيق يعرض للعميل كم باقي من الضمان.',
      options:{ d90:'٩٠ يوم', m6:'٦ شهور', y2:'سنتين', none:'ما فيه ضمان' }, def:'d90' },
    { id:'runaway', type:'single', text:'لو العامل هرب أو رفض الشغل خلال الضمان، إيش تسوون؟', hint:'عشان تكون السياسة واضحة قبل ما يطلب العميل.',
      options:{ replace:'نبدله بعامل ثاني', refund:'نرجع جزء من المبلغ', choose:'العميل يختار: بديل أو استرجاع', case:'حسب الحالة' }, def:'choose' },
    { id:'guarantee-exclusions', type:'open', text:'متى الضمان ما ينطبق؟', hint:'مثل سوء المعاملة أو تأخر الراتب.', showIf: a => !chose(a, 'guarantee-period', 'none') },
    { id:'complaints', type:'multi', text:'كيف يرفع العميل الشكوى؟', hint:'نضيف الطرق اللي تقدرون تتابعونها فعلاً.',
      options:{ ticket:'نموذج شكوى برقم متابعة', chat:'محادثة داخل التطبيق', whatsapp:'واتساب', call:'اتصال' }, def:['ticket','whatsapp','call'] },
    { id:'complaint-time', type:'single', text:'خلال كم تردون على الشكوى؟', hint:'نعرضها للعميل وننبه المدير لو تأخرت.',
      options:{ same:'نفس اليوم', d1:'خلال يوم', d3:'خلال ٣ أيام' }, def:'d1' },
    { id:'ratings', type:'single', text:'هل العميل يقيّم بعد الخدمة؟', hint:'التقييم يبني الثقة. قولوا بالصوت هل يكون على العامل أو على خدمة الشركة أو الاثنين.',
      options:{ public:'نعم ويظهر للعملاء', private:'نعم وتشوفه الإدارة فقط', no:'لا' }, def:'private' }
  ]
},

/* 10 */ {
  id: 'accounts', title: 'التسجيل والحساب', icon: '🔐', mockup: 'login',
  explanation: [
    'العميل لازم يسجل قبل ما يشوف أي شي.',
    'غالباً برقم جواله: يوصله رمز برسالة عشان نتأكد إنه رقمه.',
    'وله صفحة فيها طلباته وفواتيره وعناوينه.'
  ],
  questions: [
    { id:'login-method', type:'single', text:'كيف يدخل العميل حسابه؟', hint:'الرمز برسالة أسهل لأن الناس تنسى كلمة المرور.',
      options:{ otp:'رقم الجوال + رمز برسالة', password:'كلمة مرور', both:'الاثنين' }, def:'otp' },
    { id:'otp-length', type:'single', text:'الرمز اللي يوصل بالرسالة كم رقم؟', hint:'٤ أسهل، و٦ أأمن.',
      options:{ n4:'٤ أرقام', n6:'٦ أرقام' }, def:'n4' },
    { id:'otp-validity', type:'single', text:'الرمز يبقى صالح كم؟', hint:'بعدها يطلب العميل رمز جديد.',
      options:{ m2:'دقيقتين', m5:'٥ دقائق', m10:'١٠ دقائق' }, def:'m5' },
    { id:'social-login', type:'multi', text:'هل نضيف الدخول بحساب Apple أو Google؟', hint:'أسرع للعميل، لكن بعدها نطلب منه رقم الجوال والهوية.',
      options:{ apple:'Apple', google:'Google', none:'لا، الجوال يكفي' }, def:'none' },
    { id:'complete-profile', type:'yesno', text:'بعد الدخول بـ Apple أو Google نعرض شاشة «أكمل بياناتك». موافقين؟', hint:'لأن Apple وGoogle ما يعطوننا رقم الهوية ولا الجوال.', def:'yes', showIf: a => may(a, 'social-login', 'apple', 'google') },
    { id:'signup-fields', type:'multi', text:'إيش البيانات المطلوبة وقت التسجيل؟', hint:'كل خانة زيادة تخلي ناس تترك التسجيل.',
      options:{ name:'الاسم', phone:'الجوال', phone2:'جوال ثاني', idno:'رقم الهوية أو الإقامة', birth:'تاريخ الميلاد', nat:'الجنسية', city:'المدينة', email:'البريد الإلكتروني' }, def:['name','phone','city'] },
    { id:'nafath', type:'single', text:'هل تبغون التأكد من هوية العميل عن طريق «نفاذ»؟', hint:'«نفاذ» هو تطبيق الدخول الوطني. يتأكد من الشخص، لكنه برسوم واشتراك.',
      options:{ signup:'نعم عند التسجيل', order:'نعم قبل أول طلب', no:'لا، حالياً' }, def:'no' },
    { id:'company-data', type:'multi', text:'إيش بيانات الشركات اللي تسجل عندكم؟', hint:'الشركات لها فاتورة ومستندات مختلفة.',
      options:{ cr:'السجل التجاري', vatno:'الرقم الضريبي', contact:'اسم الشخص المسؤول', address:'العنوان الوطني' }, def:['cr','vatno','contact'], showIf: COMPANY },
    { id:'delete-active', type:'single', text:'لو العميل طلب حذف حسابه وعنده طلب شغال؟', hint:'أبل وجوجل يشترطون وجود زر «حذف الحساب».',
      options:{ after:'ما ينحذف لين يخلص الطلب', staff:'الموظف يراجع الطلب', now:'ينحذف فوراً' }, def:'after' },
    { id:'retention', type:'open', text:'بعد حذف الحساب، إيش البيانات اللي لازم تحتفظون فيها؟ ولكم سنة؟', hint:'الفواتير والعقود غالباً لها مدة حفظ نظامية. اسألوا المحاسب أو المستشار.' }
  ]
},

/* 11 */ {
  id: 'contact', title: 'التنبيهات والتواصل', icon: '💬', mockup: 'chat',
  explanation: [
    'التطبيق ينبه العميل كل ما طلبه تحرك.',
    'والعميل يكلمكم من داخل التطبيق أو واتساب أو اتصال.'
  ],
  questions: [
    { id:'notify-channels', type:'multi', text:'كيف نبلغ العميل بالجديد؟', hint:'الرسائل النصية والواتساب لها تكلفة على كل رسالة.',
      options:{ push:'تنبيه من التطبيق على الجوال', sms:'رسالة نصية', whatsapp:'واتساب', email:'بريد إلكتروني' }, def:['push','sms'] },
    { id:'sms-provider', type:'single', text:'هل عندكم اشتراك في شركة رسائل نصية باسم الشركة؟', hint:'نحتاجه لإرسال رمز الدخول، واسم المرسل يحتاج تسجيل.',
      options:{ yes:'نعم (قولوا اسمها)', no:'لا، ساعدونا' }, def:'no' },
    { id:'chat-type', type:'single', text:'المحادثة تكون كيف؟', hint:'المحادثة داخل التطبيق تنحفظ مع الطلب، والواتساب أسهل وأرخص.',
      options:{ inapp:'داخل التطبيق', whatsapp:'زر يفتح واتساب', both:'الاثنين' }, def:'whatsapp' },
    { id:'cs-hours', type:'open', text:'خدمة العملاء تشتغل من متى لمتى؟ وأي أيام؟', hint:'خارج الدوام نعرض رسالة «بنرد عليكم بكرة».' },
    { id:'cs-numbers', type:'open', text:'إيش أرقام الاتصال والواتساب اللي نحطها؟', hint:'تظهر للعملاء، وتقدرون تغيرونها لاحقاً.' }
  ]
},

/* 12 */ {
  id: 'marketing', title: 'العروض والتسويق', icon: '🎁', mockup: 'offer',
  explanation: [
    'فوق الصفحة الرئيسية صورة إعلانية متحركة.',
    'وصفحة للعروض وأكواد الخصم.'
  ],
  questions: [
    { id:'offers', type:'yesno', text:'هل تسوون عروض وخصومات؟', hint:'لو لا، نأجل شاشة العروض.', def:'yes' },
    { id:'offer-types', type:'multi', text:'إيش أنواع العروض؟', hint:'كل نوع له طريقة حساب مختلفة.',
      options:{ percent:'خصم نسبة', amount:'خصم مبلغ', code:'كود خصم', season:'عرض موسمي', package:'باقة إيجار مخفضة' }, def:['percent','code'], showIf: a => may(a, 'offers', 'yes') },
    { id:'offer-creator', type:'single', text:'مين يضيف العروض والإعلانات؟', hint:'عشان نحدد الصلاحية.',
      options:{ owner:'المدير فقط', marketing:'موظف التسويق', approve:'التسويق يضيف والمدير يوافق' }, def:'owner', showIf: a => may(a, 'offers', 'yes') },
    { id:'loyalty', type:'yesno', text:'هل تبغون نقاط ولاء للعملاء؟', hint:'غالباً تتأجل للنسخة الثانية. لو نعم، قولوا بالصوت كيف يكسبها ويستخدمها.', def:'no' },
    { id:'referral', type:'yesno', text:'هل تبغون «ادعُ صديقك» بمكافأة؟', hint:'العميل يشارك رابط، ولو صديقه طلب ياخذ مكافأة. لو نعم، قولوا بالصوت إيش المكافأة ولمين.', def:'no' }
  ]
},

/* 13 */ {
  id: 'dashboard', title: 'لوحة التحكم والموظفين', icon: '🖥️', mockup: 'dashboard',
  explanation: [
    'لوحة التحكم موقع خاص بكم تديرون منه كل شي.',
    'تضيفون العمالة، تغيرون الأسعار، وتتابعون الطلبات.',
    'وكل موظف يشوف اللي يخصه فقط.'
  ],
  questions: [
    { id:'staff-count', type:'number', unit:'موظف', text:'كم موظف بيستخدم لوحة التحكم؟', hint:'يساعدنا نرتب الصلاحيات.' },
    { id:'roles', type:'multi', text:'إيش أنواع الموظفين عندكم؟', hint:'كل نوع نعطيه صلاحيات مناسبة.',
      options:{ admin:'مدير عام', data:'إدخال بيانات العمالة', sales:'مبيعات وطلبات', follow:'متابعة الإجراءات', acc:'محاسب', cs:'خدمة عملاء', branch:'مدير فرع' }, def:['admin','data','sales','acc'] },
    { id:'roles-detail', type:'open', text:'لكل نوع موظف: إيش يقدر يشوف؟ وإيش يقدر يغير؟', hint:'مثلاً: المحاسب يشوف المدفوعات ولا يعدل العمالة.' },
    { id:'approvals', type:'multi', text:'أي أشياء تحتاج موافقة المدير قبل ما تتم؟', hint:'حماية من الأخطاء.',
      options:{ publish:'نشر عامل جديد', price:'تغيير الأسعار', refund:'إرجاع الفلوس', cancel:'إلغاء طلب', offer:'نشر عرض', none:'ولا شي' }, def:['refund','price'] },
    { id:'assign', type:'single', text:'الطلب الجديد يروح لمين؟', hint:'عشان كل طلب يكون له مسؤول. ينبه الموظف في اللوحة وبالبريد، ولو تبغون طريقة ثانية قولوها.',
      options:{ manual:'المدير يوزعه', auto:'يتوزع تلقائياً على الموظفين', grab:'أول موظف ياخذه' }, def:'manual' },
    { id:'reports', type:'multi', text:'إيش التقارير اللي تبغاها الإدارة؟', hint:'نجهزها لكم بضغطة.',
      options:{ sales:'المبيعات والإيرادات', orders:'الطلبات حسب الخدمة والحالة', late:'الطلبات المتأخرة', staff:'أداء الموظفين', nat:'أكثر الجنسيات طلباً', city:'حسب المدينة' }, def:['sales','orders','late'] },
    { id:'dashboard-mobile', type:'single', text:'لوحة التحكم تستخدمونها من وين؟', hint:'تطبيق خاص للموظفين يزيد الوقت والتكلفة.',
      options:{ web:'من الكمبيوتر', webm:'كمبيوتر ومتصفح الجوال', app:'نحتاج تطبيق للموظفين' }, def:'webm' }
  ]
},

/* 14 */ {
  id: 'brand', title: 'الشكل والمحتوى', icon: '🎨', mockup: 'brand',
  explanation: [
    'هنا ألوان التطبيق وشعاركم واسمه في المتجر.',
    'وصفحات مثل «من نحن» و«الأسئلة الشائعة» و«الشروط».'
  ],
  questions: [
    { id:'app-name-ar', type:'open', text:'إيش اسم التطبيق في المتجر بالعربي وبالإنجليزي؟', hint:'اكتبوا الإنجليزي كتابةً عشان ما يصير خطأ في الحروف. والترجمة الإنجليزية لباقي المحتوى علينا، إلا لو تبغون تترجمونها أنتم.' },
    { id:'yellow', type:'single', text:'أي درجة أصفر أقرب للي تبغونه؟', hint:'لو عندكم كود اللون من المصمم اكتبوه في الخانة.',
      options:{ '#FFC928':'أصفر زاهي ■ #FFC928', '#F4C542':'أصفر ذهبي ■ #F4C542', '#E6A817':'أصفر غامق ■ #E6A817', logo:'نفس أصفر الشعار' } },
    { id:'yellow-use', type:'single', text:'وين يُستخدم الأصفر؟', hint:'الأصفر الكثير يتعب العين.',
      options:{ buttons:'للأزرار والأشياء المهمة فقط', big:'خلفيات ومساحات كبيرة' }, def:'buttons' },
    { id:'logo', type:'yesno', text:'هل عندكم ملف الشعار الأصلي من المصمم؟', hint:'ملف أصلي (SVG أو AI) يطلع واضح بأي حجم. أرسلوه مع الإجابات.' },
    { id:'pages', type:'multi', text:'أي صفحات محتواها جاهز عندكم؟', hint:'الناقص نساعدكم في كتابته.',
      options:{ about:'من نحن', branches:'الفروع والعناوين', faq:'الأسئلة الشائعة', terms:'الشروط والأحكام', privacy:'سياسة الخصوصية', license:'التراخيص' } },
    { id:'media', type:'multi', text:'إيش تقدرون ترسلون لنا الآن؟', hint:'بيانات حقيقية تخلي التصميم دقيق.',
      options:{ photos:'صور عمالة حقيقية', banners:'صور إعلانات', office:'صور الشركة', none:'ما عندنا شي جاهز' } }
  ]
},

/* 15 */ {
  id: 'legal', title: 'الخصوصية والقانون', icon: '⚖️', mockup: 'privacy',
  explanation: [
    'التطبيق يحفظ بيانات عملاء وعمال.',
    'وفيه نظام سعودي لحماية البيانات لازم نلتزم فيه.'
  ],
  questions: [
    { id:'privacy-policy', type:'yesno', text:'هل عندكم سياسة خصوصية مكتوبة؟', hint:'يعني صفحة تشرح إيش تجمعون من بيانات وليش. المتاجر تشترطها.' },
    { id:'legal-advisor', type:'open', text:'هل عندكم مستشار قانوني؟ (الاسم ورقم الجوال)', hint:'يراجع الشروط والعقود وسياسة الخصوصية.' },
    { id:'data-location', type:'single', text:'هل تشترطون تكون البيانات محفوظة داخل السعودية؟', hint:'البيانات تنحفظ على أجهزة شركة استضافة. داخل المملكة أأمن نظاماً.',
      options:{ yes:'نعم داخل السعودية', advise:'اللي يوصي به المستشار', any:'ما يفرق' }, def:'yes' },
    { id:'worker-data-access', type:'single', text:'مين يشوف وثائق العامل الخاصة (الجواز، الصحي)؟', hint:'أقل عدد ممكن أأمن.',
      options:{ admin:'المدير فقط', some:'موظفين محددين', all:'كل الموظفين' }, def:'some' }
  ]
},

/* 16 */ {
  id: 'existing', title: 'نظامكم الحالي', icon: '🗂️', mockup: 'data',
  explanation: [
    'ممكن عندكم الآن ملف أو برنامج فيه العمالة والطلبات.',
    'نبغى ننقلها بدل ما تدخلونها من جديد.'
  ],
  questions: [
    { id:'current-system', type:'single', text:'كيف تسجلون العمالة والطلبات الآن؟', hint:'يحدد طريقة النقل.',
      options:{ excel:'ملف Excel', system:'برنامج خاص', paper:'ورق', whatsapp:'واتساب', musaned:'مساند فقط' }, def:'excel' },
    { id:'system-name', type:'open', text:'إيش اسم البرنامج؟ وهل يقدر يتربط مع التطبيق؟', hint:'عشان ما تدخلون البيانات مرتين.', showIf: a => may(a, 'current-system', 'system') },
    { id:'worker-count', type:'number', unit:'عامل', text:'كم عامل تقريباً عندكم متاح الآن؟', hint:'يحدد هل نحتاج رفع جماعي من ملف.' },
    { id:'migration', type:'multi', text:'إيش تبغون ننقله للنظام الجديد؟', hint:'النقل له وقت وشغل، فنحدده من الآن.',
      options:{ workers:'العمالة', customers:'العملاء', orders:'الطلبات الشغالة', old:'الطلبات القديمة', none:'نبدأ من الصفر' }, def:['workers'] },
    { id:'musaned-link', type:'single', text:'حالة طلب مساند كيف تتحدث في التطبيق؟', hint:'الربط المباشر مع مساند يعتمد على موافقتهم وقد لا يكون متاح.',
      options:{ manual:'الموظف يحدثها يدوياً', auto:'نبغى ربط مباشر لو متاح' }, def:'manual', showIf: a => may(a, 'musaned', 'all', 'contract', 'follow') }
  ]
},

/* 17 */ {
  id: 'ownership', title: 'الحسابات والملكية', icon: '🔑', mockup: 'store',
  explanation: [
    'عشان ينزل التطبيق في متجر أبل وجوجل نحتاج حسابات باسم شركتكم.',
    'كذا يكون التطبيق ملككم أنتم.'
  ],
  questions: [
    { id:'store-accounts', type:'multi', text:'أي حسابات مطورين عندكم باسم الشركة؟', hint:'حساب المطور هو اللي ينزّل التطبيق في المتجر، وله رسوم.',
      options:{ apple:'متجر أبل (App Store)', google:'متجر جوجل (Google Play)', none:'ما عندنا، ساعدونا' }, def:'none' },
    { id:'cr', type:'yesno', text:'هل السجل التجاري وترخيص نشاطكم ساريين وتقدرون ترسلونها؟', hint:'مطلوب للمتاجر وبوابة الدفع.', def:'yes' },
    { id:'duns', type:'single', text:'هل عندكم رقم D-U-N-S للشركة؟', hint:'رقم دولي مجاني يعرّف الشركات، وأبل تطلبه. استخراجه ياخذ أيام.',
      options:{ yes:'نعم', no:'لا، ساعدونا', unsure:'ما ندري' }, def:'no' },
    { id:'domain', type:'open', text:'هل عندكم موقع أو اسم نطاق، وبريد رسمي للشركة؟ (اكتبوها)', hint:'اسم النطاق هو عنوان الموقع، مثل example.com.' },
    { id:'payer', type:'single', text:'الاشتراكات الشهرية (استضافة، رسائل، خرائط) مين يدفعها؟', hint:'عشان تكون الفاتورة واضحة من البداية.',
      options:{ company:'الشركة مباشرة ببطاقتها', us:'المطور ويحاسبكم' }, def:'company' }
  ]
},

/* 18 */ {
  id: 'project', title: 'الموعد والأولويات', icon: '🚀', mockup: 'plan',
  explanation: [
    'آخر قسم.',
    'نبغى نعرف متى تبغون التطبيق، وإيش أهم شي فيه.',
    'النسخة الأولى: الأساسيات. الثانية: الإضافات.'
  ],
  questions: [
    { id:'launch-date', type:'open', text:'متى تبغون التطبيق ينزل؟ وهل فيه مناسبة مرتبطة بالموعد؟', hint:'مثل رمضان أو العيد أو افتتاح فرع، عشان نرتب الشغل عليها.' },
    { id:'must-five', type:'open', text:'إيش أهم ٥ أشياء لازم تكون جاهزة يوم الإطلاق؟', hint:'هذي نبدأ فيها أولاً.' },
    { id:'later', type:'multi', text:'أي أشياء تقبلون تتأجل للنسخة الثانية؟', hint:'كذا ينزل التطبيق أسرع.',
      options:{ bnpl:'الأقساط', social:'الدخول بـ Apple وGoogle', video:'فيديو العامل', compare:'مقارنة العمال', loyalty:'النقاط ودعوة صديق', rating:'التقييم', chat:'المحادثة داخل التطبيق', none:'ولا شي، نبغى الكل' }, def:['video','compare','loyalty'] },
    { id:'decision-maker', type:'open', text:'مين صاحب القرار النهائي، ومين نتواصل معه يومياً؟ (الأسماء والجوالات)', hint:'واحد يعتمد التصاميم، وواحد للأسئلة السريعة.' },
    { id:'support', type:'single', text:'كم مدة الدعم والصيانة بعد الإطلاق؟', hint:'لإصلاح الأخطاء ومتابعة تحديثات أبل وجوجل.',
      options:{ m3:'٣ شهور', m6:'٦ شهور', y1:'سنة', monthly:'عقد شهري مستمر' }, def:'y1' },
    { id:'force-update', type:'yesno', text:'لو فيه تعديل مهم، هل نلزم العميل يحدّث التطبيق؟', hint:'كذا ما يبقى أحد على نسخة قديمة فيها مشكلة.', def:'yes' },
    { id:'anything-else', type:'open', text:'هل فيه أي شي ثاني تبغونه أو ما سألنا عنه؟', hint:'تكلموا براحتكم.' }
  ]
}

];
