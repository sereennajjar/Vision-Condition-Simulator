// Content for each condition. Edit text here.
const EN = {
  normal:{n:'Normal vision',cause:'A healthy eye focuses light sharply onto the retina while three cone photoreceptor classes (L, M, and S cones) work in balance with rod cells and visual pathways to perceive fine detail, motion, and accurate color across varying lighting.',sym:'Crisp focus, full central and peripheral visual field, strong contrast sensitivity, and accurate color discrimination.',see:'Have a comprehensive eye exam every 1–2 years (or as advised by your eye care professional), even if your vision feels clear and normal.'},
  myopia:{n:'Myopia (short-sightedness)',cause:'The eye is too long, or the cornea is too curved, so light focuses in front of the retina. Linked to genetics and heavy near work.',sym:'Distant objects look blurry while near objects stay clear. Squinting and headaches are common.',see:'If you need to squint to see the board or read signs, or your vision keeps changing. Glasses or lenses correct myopia.'},
  cataract:{n:'Cataract',cause:'The natural lens becomes cloudy, usually with age, but also from diabetes, steroids, injury, or UV exposure.',sym:'Cloudy, hazy, or yellowed vision, faded colors, glare around lights, and poor night vision.',see:'As soon as vision becomes cloudy or glare affects daily life. Surgery to replace the lens is very effective.'},
  glaucoma:{n:'Glaucoma',cause:'Damage to the optic nerve, often linked to high eye pressure. Peripheral vision is lost first.',sym:'Tunnel vision as side vision slowly disappears. Early stages usually have no symptoms, which is why it is called the silent thief of sight.',see:'Regular eye exams are key, especially with a family history, diabetes, or age over 40. Sudden eye pain with halos and nausea is an emergency.'},
  macular:{n:'Macular degeneration (AMD)',cause:'Damage to the macula, the central part of the retina, mostly age related. Risk is higher with smoking and family history.',sym:'A dark or blurry spot in the center of vision, with wavy lines. Side vision stays normal, but reading and faces become hard.',see:'As soon as you notice central blur or wavy lines. Early treatment can slow some types.'},
  protan:{n:'Red-green color blindness (protan)',cause:'Reduced sensitivity (protanomaly) or absence (protanopia) of long-wavelength-sensitive (L) cones in the retina, typically inherited via the X chromosome and affecting males more often.',sym:'Reds look darker, dimmer, and less bright, while red, green, brown, and dark gray hues are easily confused or merge together.',see:'Consider a color vision test early—especially before choosing color-critical careers or driving tasks—and use clear labels, contrast, and assistive tools.'},
  deutan:{n:'Red-green color blindness (deutan)',cause:'Reduced sensitivity (deuteranomaly) or absence (deuteranopia) of medium-wavelength-sensitive (M) cones; the most common inherited color vision deficiency.',sym:'Greens often look beige, olive, or brownish, and red, green, and brown shades blur together, while red brightness stays closer to normal than in protan.',see:'Ask for a color vision test if you notice trouble separating color-coded information, and rely on shapes, patterns, contrast, and text labels rather than color alone.'},
  tritan:{n:'Blue-yellow color blindness (tritan)',cause:'Reduced sensitivity (tritanomaly) or absence (tritanopia) of short-wavelength-sensitive (S) cones; rare compared to red-green deficiencies, and either inherited or acquired from eye disease, medications, or aging.',sym:'Blues and greens are confused, while yellows, pinks, and light purples look pale, washed out, or shifted toward gray or white.',see:'Get a prompt eye exam if color perception changes suddenly or in one eye, as acquired shifts can signal another ocular or general health issue.'},
  dr:{n:'Diabetic retinopathy',cause:'High blood sugar damages the tiny blood vessels in the retina. Fluid can leak into the macula and cause swelling (diabetic macular edema).',sym:'Early on there may be no symptoms. Later: blurred or fluctuating vision, floaters, dark spots and trouble reading.',see:'People with diabetes need regular retinal screening even when vision seems normal. See a doctor urgently for sudden vision changes, a sudden rise in floaters, or a dark area in your vision.'},
  ntg:{n:'Normal-tension glaucoma',cause:'The optic nerve slowly degenerates even though eye pressure measures in the normal range. Reduced blood flow to the nerve, family history and low night-time blood pressure play a role.',sym:'Painless, with no early symptoms. Side vision slowly narrows, and central vision is often affected later.',see:'A normal pressure reading does not rule out glaucoma. Keep your scheduled reviews and get checked promptly for any new or sudden visual change.'},
  amblyopia:{n:'Amblyopia (lazy eye)',cause:'During childhood the brain does not develop normal vision for one eye, often because of a squint, a big difference in prescription between the eyes, or something blocking vision such as a congenital cataract.',sym:'Reduced vision in one eye, poor depth perception, squinting, closing one eye or tilting the head. A child often does not realize anything is wrong. This simulation blurs one half of the view to show a weaker eye.',see:'Children should have vision screening even if they say they see fine. Treatment (glasses, patching or drops) works best in childhood.'},
  allergic:{n:'Allergic conjunctivitis',cause:'An allergic reaction of the eye surface to pollen, dust mites, mold or pet dander. It is not contagious and is common in people with asthma, eczema or hay fever.',sym:'Itching is the typical sign, along with redness, watery eyes, burning and puffy eyelids, usually in both eyes.',see:'Strong pain, marked light sensitivity, reduced vision, or a red eye on one side only is not typical of allergy and needs prompt assessment. Avoid rubbing your eyes.'},
  foreign:{n:'Corneal foreign body',cause:'A particle such as dust, metal, sand or plant material gets stuck on or in the clear front surface of the eye. Common with grinding, drilling, yard work, or windy weather without eye protection.',sym:'Gritty feeling, pain, tearing, redness, light sensitivity and blurred vision.',see:'Do not rub the eye or try to remove an embedded object yourself. High-speed injuries, severe pain or reduced vision are emergencies.'},
  hzo:{n:'Herpes zoster ophthalmicus',cause:'The chickenpox virus reactivates in the nerve that supplies the forehead and eye. More common after 50 or with a weak immune system.',sym:'A painful one-sided blistering rash on the forehead or around the eye, red and watery eye, light sensitivity and blurred vision.',see:'A painful rash near the eye needs urgent same-day medical care because it can threaten vision. Do not use steroid drops without specialist advice.'},
  rao:{n:'Retinal artery occlusion',cause:'A blockage in an artery that feeds the retina, usually a clot or cholesterol particle from the neck arteries or the heart. Linked to high blood pressure, diabetes, smoking and stroke risk.',sym:'Sudden, painless loss of vision in one eye, complete or in part of the visual field.',see:'This is an emergency, like a stroke. Go to the emergency department immediately and do not drive yourself.'},
  pvd:{n:'Posterior vitreous detachment',cause:'The gel inside the eye separates from the retina, usually with age. More common after 50, with high myopia, or after eye surgery or injury.',sym:'Floaters (spots, specks, cobwebs) and brief flashes of light, mostly at the sides. Some people have no symptoms.',see:'A sudden increase in floaters, new flashes, or a curtain or shadow in your vision needs a same-day eye exam, since it can mean a retinal tear.'},
  papilledema:{n:'Papilledema',cause:'Swelling of the optic disc caused by raised pressure inside the skull. It is a sign of another problem, such as a tumor, bleeding, infection or idiopathic intracranial hypertension.',sym:'Often no early visual symptoms. Headache, brief dimming or loss of vision, double vision, nausea and vomiting.',see:'Needs urgent medical evaluation, especially with a new severe headache, vomiting or repeated visual disturbances. Treating only the eye is not enough.'},
  hyperopia:{n:'Farsightedness (hyperopia)',cause:'Light focuses behind the retina because the eye is shorter than average or the cornea and lens are too flat. Often inherited and present from birth.',sym:'Near objects look blurry while distance is often clearer, with eye strain and headaches after close work. This simulation blurs the near (lower) part of the scene.',see:'If reading is tiring or you get headaches. In children, significant hyperopia can lead to a squint or lazy eye, so early checks matter. An app cannot give you a prescription.'}
};

const AR = {
  normal:{n:'نظر طبيعي (Normal vision)',cause:'العين السليمة تركّز الأشعة الضوئية بدقة على الشبكية، وتعمل الخلايا المخروطية الثلاث (L وM وS) مع الخلايا العصوية والمسارات البصرية بتوازن لتمييز التفاصيل الدقيقة والألوان والتباين في مختلف ظروف الإضاءة.',sym:'وضوح وتفاصيل حادة، مجال رؤية كامل في المركز والأطراف، تباين لوني واضح، وإدراك متوازن للألوان.',see:'افحص نظرك فحصاً شاملاً كل 1–2 سنة (أو حسب توصية أخصائي أو طبيب العيون) حتى لو كنت ترى بوضوح.'},
  myopia:{n:'قصر النظر (Myopia)',cause:'العين أطول من الطبيعي أو القرنية أكثر تحدّباً، فيتركّز الضوء أمام الشبكية. للوراثة والعمل القريب الطويل دور.',sym:'الأشياء البعيدة تبدو ضبابية والقريبة واضحة. التحويش بالعين والصداع شائعان.',see:'إذا بتحوّش لتشوف السبورة أو اللافتات، أو نظرك بتغيّر باستمرار. النظارات أو العدسات تصحّح الحالة.'},
  cataract:{n:'السادّ / المياه البيضاء (Cataract)',cause:'عدسة العين الطبيعية بتصير معتمة، غالباً مع العمر، وأحياناً بسبب السكري أو الكورتيزون أو الإصابات أو الأشعة فوق البنفسجية.',sym:'رؤية غائمة أو مائلة للأصفر، باهتة الألوان، وهجٌ حول الأضواء، وضعف الرؤية ليلاً.',see:'عندما تؤثر الغشاوة على حياتك اليومية. جراحة استبدال العدسة فعّالة جداً.'},
  glaucoma:{n:'الزرق / الجلوكوما (Glaucoma)',cause:'تلف في العصب البصري غالباً مع ارتفاع ضغط العين. الرؤية الجانبية بتضيع أولاً.',sym:'رؤية نفقية مع اختفاء بطيء للرؤية المحيطية. غالباً بلا أعراض في البداية، ولهذا يسمّونه «سارق البصر الصامت».',see:'الفحص الدوري مهم، خاصة مع تاريخ عائلي أو سكري أو عمر فوق الأربعين. ألم مفاجئ بالعين مع هالات وغثيان يحتاج طوارئ.'},
  macular:{n:'التنكس البقعي (AMD)',cause:'تلف في البقعة الصفراء، مركز الشبكية، غالباً مع التقدم بالعمر. التدخين والوراثة يزيدان الخطر.',sym:'بقعة معتمة أو ضبابية في مركز الرؤية مع خطوط متموجة. الرؤية الجانبية سليمة لكن القراءة والوجوه صعبة.',see:'فور ملاحظة ضبابية مركزية أو خطوط متموجة. العلاج المبكر يبطّئ بعض الأنواع.'},
  protan:{n:'عمى الألوان الأحمر–الأخضر: النمط البروتاني (Protan)',cause:'نقص أو خلل جزئي (Protanomaly) أو غياب (Protanopia) في الخلايا المخروطية الحساسة للأطوال الموجية الطويلة (مخاريط L المسؤولة عن الطيف الأحمر)، وهو غالباً وراثي مرتبط بالكروموسوم X وأكثر شيوعاً لدى الذكور.',sym:'يبدو اللون الأحمر أغمق وأقل سطوعاً وباهتاً، وتختلط درجات الأحمر والأخضر والبني والرمادي الداكن بسهولة.',see:'يُفضّل إجراء فحص رؤية الألوان مبكراً خصوصاً قبل اختيار مهن تعتمد على الألوان، والاستعانة بالرموز والتسميات الواضحة وأدوات الإتاحة المساعدة.'},
  deutan:{n:'عمى الألوان الأحمر–الأخضر: النمط الديوتاني (Deutan)',cause:'نقص أو خلل جزئي (Deuteranomaly) أو غياب (Deuteranopia) في الخلايا المخروطية الحساسة للأطوال الموجية المتوسطة (مخاريط M المسؤولة عن الطيف الأخضر)، وهو أشيع أنواع عمى الألوان وغالباً وراثي.',sym:'يبدو الأخضر غالباً مائلاً إلى البيج أو الزيتوني أو البني، وتتداخل درجات الأحمر والأخضر والبني، مع بقاء سطوع الأحمر أقرب للطبيعي مقارنة بالنمط البروتاني.',see:'اطلب فحص رؤية الألوان إذا لاحظت صعوبة في التمييز بين الألوان أو قراءة المؤشرات الملوّنة، واعتمد على التباين والرموز والنصوص بدلاً من اللون وحده.'},
  tritan:{n:'عمى الألوان الأزرق–الأصفر: النمط التريتاني (Tritan)',cause:'نقص أو خلل جزئي (Tritanomaly) أو غياب (Tritanopia) في الخلايا المخروطية الحساسة للأطوال الموجية القصيرة (مخاريط S المسؤولة عن الطيف الأزرق)، وهو نادر مقارنة بعمى الألوان الأحمر–الأخضر وقد يكون وراثياً أو مكتسباً بسبب مرض أو دواء أو تقدم العمر.',sym:'يختلط الأزرق بالأخضر وقد تبدو الدرجات الزرقاء باهتة أو مائلة للرمادي، بينما يبدو الأصفر والوردي أو البنفسجي الفاتح باهتاً أو متغيراً.',see:'راجع طبيب أو أخصائي العيون دون تأخير إذا تغيّرت رؤية الألوان فجأة أو في عين واحدة، لأن التغير المكتسب قد يدل على مشكلة عينية أو صحية أخرى.'},
  dr:{n:'اعتلال الشبكية السكري (Diabetic Retinopathy)',cause:'ارتفاع السكر بالدم بيتلف الأوعية الدموية الدقيقة بالشبكية، وممكن يتسرب سائل للبقعة الصفراء ويسبب تورم (وذمة البقعة السكرية).',sym:'بالبداية غالباً بدون أعراض. بعدين: رؤية ضبابية أو متقلبة، عوّامات، بقع داكنة وصعوبة بالقراءة.',see:'مريض السكري لازم يفحص الشبكية بانتظام حتى لو نظره بيبدو طبيعي. راجع الطبيب فوراً عند تغيّر مفاجئ بالنظر أو زيادة مفاجئة بالعوّامات أو منطقة معتمة بالرؤية.'},
  ntg:{n:'الزرق ذو الضغط الطبيعي (Normal-Tension Glaucoma)',cause:'العصب البصري بيتلف تدريجياً حتى لو ضغط العين ضمن الحدود الطبيعية. لنقص التروية الدموية للعصب والوراثة وانخفاض ضغط الدم ليلاً دور.',sym:'بدون ألم وبدون أعراض بالبداية. الرؤية الجانبية بتضيق ببطء، والرؤية المركزية بتتأثر غالباً بوقت متأخر.',see:'قراءة الضغط الطبيعية ما بتستبعد الجلوكوما. التزم بمواعيد المراجعة وافحص فوراً عند أي تغيّر جديد أو مفاجئ بالرؤية.'},
  amblyopia:{n:'الغمش / العين الكسولة (Amblyopia)',cause:'خلال الطفولة الدماغ ما بيطوّر رؤية طبيعية لعين وحدة، غالباً بسبب الحول أو فرق كبير بالقياس بين العينين أو شي بيمنع الرؤية مثل المياه البيضاء الخلقية.',sym:'ضعف الرؤية بعين وحدة، ضعف إدراك العمق، تحويش، إغلاق عين أو إمالة الراس. الطفل غالباً ما بيعرف إنه في مشكلة. المحاكاة بتغبّش نص المشهد لتمثيل العين الأضعف.',see:'لازم الأطفال يعملوا فحص نظر حتى لو قالوا إنهم بيشوفوا كويس. العلاج (نظارات، تغطية، قطرة) بيكون أنجح بالطفولة.'},
  allergic:{n:'التهاب الملتحمة التحسسي (Allergic Conjunctivitis)',cause:'تحسس بسطح العين من حبوب اللقاح أو عث الغبار أو العفن أو وبر الحيوانات. مش معدي، وبيكثر عند اللي عندهم ربو أو إكزيما أو حساسية أنف.',sym:'الحكة هي العلامة المميزة، مع احمرار ودمع وحرقان وانتفاخ الجفون، وغالباً بالعينين.',see:'الألم الشديد أو حساسية الضوء الواضحة أو ضعف الرؤية أو احمرار بعين وحدة مش من علامات الحساسية العادية وبدها تقييم سريع. تجنّب فرك العين.'},
  foreign:{n:'جسم غريب بالقرنية (Corneal Foreign Body)',cause:'جزيء مثل الغبار أو المعدن أو الرمل أو نبات بيعلق على السطح الشفاف الأمامي للعين أو بداخله. شائع مع الجلخ والحفر وأشغال الحديقة أو الهواء بدون نظارات حماية.',sym:'إحساس بالرمل بالعين، ألم، دمع، احمرار، حساسية للضوء وضبابية.',see:'لا تفرك العين ولا تحاول تشيل جسم مغروس بنفسك. الإصابات عالية السرعة أو الألم الشديد أو ضعف الرؤية حالات طارئة.'},
  hzo:{n:'الهربس النطاقي العيني (Herpes Zoster Ophthalmicus)',cause:'فيروس جدري الماء بيعيد النشاط بالعصب اللي بيغذي الجبين والعين. أشيع بعد عمر 50 أو مع ضعف المناعة.',sym:'طفح مؤلم وفقاعات بجهة وحدة من الجبين أو حول العين، احمرار ودمع وحساسية للضوء وضبابية.',see:'الطفح المؤلم قرب العين بدو تقييم طبي عاجل بنفس اليوم لأنه ممكن يهدد النظر. لا تستخدم قطرات الكورتيزون بدون توجيه الأخصائي.'},
  rao:{n:'انسداد شريان الشبكية (Retinal Artery Occlusion)',cause:'انسداد بشريان بيغذي الشبكية، غالباً بجلطة أو جزيئات كولسترول من شرايين الرقبة أو القلب. مرتبط بضغط الدم والسكري والتدخين وخطر السكتة.',sym:'فقدان مفاجئ وبدون ألم للرؤية بعين وحدة، كلي أو جزئي.',see:'حالة طارئة مثل السكتة. روح فوراً لقسم الطوارئ ولا تسوق بنفسك.'},
  pvd:{n:'انفصال الزجاجي الخلفي (Posterior Vitreous Detachment)',cause:'الجل اللي جوا العين بينفصل عن الشبكية، غالباً مع التقدم بالعمر. أشيع بعد 50 أو مع قصر النظر الشديد أو بعد جراحة أو إصابة بالعين.',sym:'عوّامات (نقاط، بقع، خيوط عنكبوت) وومضات ضوء قصيرة غالباً بالأطراف. بعض الناس بدون أعراض.',see:'زيادة مفاجئة بالعوّامات أو ومضات جديدة أو ستارة أو ظل بالرؤية بدها فحص عين بنفس اليوم، لأنه ممكن يدل على تمزق بالشبكية.'},
  papilledema:{n:'وذمة حليمة العصب البصري (Papilledema)',cause:'تورم بقرص العصب البصري بسبب ارتفاع الضغط داخل الجمجمة. هي علامة على مشكلة تانية مثل ورم أو نزيف أو التهاب أو ارتفاع الضغط داخل القحف مجهول السبب.',sym:'غالباً بدون أعراض بصرية بالبداية. صداع، عتمة أو فقدان رؤية لفترات قصيرة، ازدواج، غثيان وتقيؤ.',see:'بدها تقييم طبي عاجل، خاصة مع صداع جديد شديد أو تقيؤ أو اضطرابات بصرية متكررة. علاج العين وحدها مش كافي.'},
  hyperopia:{n:'طول النظر (Hyperopia)',cause:'الضوء بيتركّز خلف الشبكية لأن العين أقصر من المعتاد أو القرنية والعدسة أكثر تسطحاً. غالباً وراثي وموجود من الولادة.',sym:'الأشياء القريبة ضبابية والبعيدة أوضح غالباً، مع إجهاد بالعين وصداع بعد العمل القريب. المحاكاة بتغبّش الجزء القريب (السفلي) من المشهد.',see:'إذا القراءة بتتعبك أو عندك صداع. عند الأطفال طول النظر الكبير ممكن يسبب حول أو عين كسولة، فالفحص المبكر مهم. التطبيق ما بيعطي وصفة نظارة.'}
};
const UI = {
  ar:{dir:'rtl',lang:'ar',toggle:'English',brand:'محاكي حالات النظر',nav:'عن الحالات ←',eyebrow:'أداة تعليمية تفاعلية',h1:'شوف العالم <em>بعيون مختلفة</em>',sub:'جرّب كيف تغيّر بعض حالات النظر شكل المشهد. ارفع صورتك أو افتح الكاميرا أو ابدأ بالصورة التجريبية.',sev:'الشدة',up:'استخدم صورة',cam:'افتح الكاميرا',flip:'اقلب الكاميرا',cause:'الأسباب',sym:'الأعراض',see:'متى تزور الطبيب',note:'محاكاة تعليمية تقريبية للتوعية فقط، وليست تشخيصاً. إذا عندك مشكلة بالنظر راجع طبيب العيون.',err:'الكاميرا غير متاحة هنا. اسمح بالوصول للكاميرا أو افتح الصفحة في متصفح عادي أو استخدم صورة.',foot:'مشروع تعليمي - المعلومات للتوعية فقط'},
  en:{dir:'ltr',lang:'en',toggle:'العربية',brand:'Vision Conditions<br>Simulator',nav:'About the conditions →',eyebrow:'Interactive learning tool',h1:'See the world through <em>a different lens.</em>',sub:'Explore how common vision conditions can change the way a scene appears. Upload your own image, use the camera, or begin with our sample.',sev:'Severity',up:'Use a photo instead',cam:'Use camera',flip:'Flip camera',cause:'CAUSE',sym:'SYMPTOMS',see:'WHEN TO SEE AN OPTOMETRIST',note:'Educational simulation only. These effects are approximations and not a diagnosis. If you have vision problems, see an optometrist.',err:'Camera is not available here. Allow camera access, open the page in a regular browser tab, or use a photo instead.',foot:'Educational project - information for awareness only'}
};


// Full detailed sections (from Top_10_Eye_Conditions document)
const FULL_EN={
 "normal": {
  "ov": "Normal vision occurs when the optical structures focus light sharply onto the retina and three cone photoreceptor classes (L, M, and S cones) work together with rod cells and visual pathways to produce clear, balanced, full-color perception.",
  "ca": [
   "Balanced focusing power of the cornea and crystalline lens matched to the axial length of the eye",
   "Healthy retina (including the macula), optic nerve, and binocular visual processing in the brain",
   "Functional L (long/red), M (medium/green), and S (short/blue) cones alongside rod photoreceptors for dim-light vision"
  ],
  "pr": [
   "Sharp central and peripheral visual acuity",
   "Accurate color discrimination and natural contrast across lighting conditions",
   "Reliable depth perception and fine detail recognition"
  ],
  "vi": "Acts as the baseline reference in the simulator: scenes appear sharp, evenly exposed, and true to natural color for direct comparison with visual conditions.",
  "dx": [
   "Routine comprehensive eye examination including visual acuity, refraction, color vision check, and ocular health screening"
  ],
  "mg": [
   "Keep up with regular preventive eye exams and healthy visual habits, such as UV protection outdoors and regular breaks during prolonged near or screen work"
  ]
 },
 "protan": {
  "ov": "Protan color vision deficiency is a red-green color vision condition caused by reduced sensitivity (protanomaly) or absence (protanopia) of long-wavelength-sensitive (L) cones in the retina, affecting both red-green discrimination and the perceived brightness of red light.",
  "ca": [
   "Inherited genetic variants in L-cone opsin genes on the X chromosome (most common in males)",
   "Partial reduction in L-cone function (protanomaly) or complete absence of L-cone function (protanopia)",
   "Less commonly acquired from retinal or optic nerve conditions"
  ],
  "pr": [
   "Difficulty distinguishing reds, greens, oranges, browns, and dark grays",
   "Red hues appear noticeably darker and dimmer than they do in normal color vision",
   "Challenges with red indicator/brake lights, color-coded charts or maps, or judging ripeness in certain foods"
  ],
  "vi": "Reds look darker and more muted, and red-green contrasts lose separation so certain reds blend toward dark brown, olive, or gray.",
  "dx": [
   "Pseudoisochromatic plate tests (such as Ishihara plates)",
   "Color arrangement tests or anomaloscope testing to assess severity and distinguish protanomaly from protanopia"
  ],
  "mg": [
   "No cure exists for inherited cone deficiencies, so practical strategies focus on clear labels, icons, patterns, and high-contrast visual cues",
   "Color-filtering lenses or digital filters may shift color appearance for specific tasks, though they do not restore normal trichromatic vision"
  ]
 },
 "deutan": {
  "ov": "Deutan color vision deficiency is the most common form of red-green color vision deficiency, caused by altered sensitivity (deuteranomaly) or absence (deuteranopia) of medium-wavelength-sensitive (M) cones responsible for middle-wavelength (green) sensitivity.",
  "ca": [
   "X-linked inherited variation affecting M-cone photopigment function (most prevalent in males)",
   "Partial reduction (deuteranomaly) or complete absence (deuteranopia) of M-cone response",
   "Less commonly acquired alongside retinal or optic nerve disorders"
  ],
  "pr": [
   "Trouble telling green, red, yellow-green, and brown shades apart",
   "Greens often appear beige, tan, or brownish, while red brightness is less dimmed than in protan deficiency",
   "Difficulty reading color-coded graphs, status indicators, or subtle color shifts in nature and clothing"
  ],
  "vi": "Greens shift toward muted beige or brown tones and overlap with reds and browns, reducing distinction along the red-green axis.",
  "dx": [
   "Color vision screening plates (such as Ishihara) and color arrangement tests",
   "Anomaloscope or specialized testing to classify subtype and severity"
  ],
  "mg": [
   "Inherited deutan deficiency is permanent, so accessibility relies on clear text labels, symbols, distinct patterns, and strong luminance contrast",
   "Simulation tools help check how interfaces and graphics appear to deutan viewers"
  ]
 },
 "tritan": {
  "ov": "Tritan color vision deficiency is a blue-yellow color vision deficiency caused by reduced sensitivity (tritanomaly) or absence (tritanopia) of short-wavelength-sensitive (S) cones, affecting color discrimination along the blue-yellow axis.",
  "ca": [
   "Inherited variations (less common than red-green deficiencies and not linked to the X chromosome in the same way)",
   "Acquired causes such as retinal disease, optic nerve conditions, certain medications, or age-related lens changes"
  ],
  "pr": [
   "Confusion between blue and green hues",
   "Yellow, light pink, or violet shades appearing washed out, pale, or shifted toward gray or white",
   "Variable difficulty distinguishing blue-yellow contrasts under different lighting"
  ],
  "vi": "Blues look closer to green or gray, and yellows and pinks appear desaturated or washed out compared with normal vision.",
  "dx": [
   "Color arrangement tests capturing blue-yellow axis errors (such as Panel D-15 or Farnsworth-Munsell tests)",
   "Comprehensive eye examination to evaluate potential acquired retinal, optic nerve, or lens causes"
  ],
  "mg": [
   "Address any underlying ocular or systemic cause when the deficiency is acquired",
   "Use clear contrast, distinct shapes, and text labels rather than relying solely on blue-yellow or blue-green color differences"
  ]
 },
 "dr": {
  "ov": "Damage to the small blood vessels in the retina caused by diabetes. In some patients, fluid leaks into the macula, the area responsible for detailed central vision, causing diabetic macular edema (DME).",
  "ca": [
   "Chronic high blood sugar damaging the retinal capillaries, leading to microaneurysms, fluid leakage or abnormal new blood vessel growth",
   "Longer duration of diabetes and poor glycemic control (high HbA1c)",
   "High blood pressure and abnormal blood lipid levels",
   "Pregnancy"
  ],
  "pr": [
   "Early disease may cause no noticeable symptoms",
   "Later: blurred or fluctuating vision, floaters, dark spots, difficulty reading",
   "Reduced central vision when the macula is affected",
   "Urgent assessment is needed for sudden vision changes, a sudden increase in floaters, or a dark area in vision"
  ],
  "dx": [
   "Comprehensive dilated eye examination (essential)",
   "Retinal photography and optical coherence tomography (OCT) to document retinal changes and macular swelling",
   "Fluorescein angiography when further assessment of retinal blood flow is needed"
  ],
  "mg": [
   "Good control of blood glucose, blood pressure and cholesterol, with scheduled retinal examinations",
   "Depending on severity: intravitreal anti-VEGF injections, laser treatment, or vitrectomy in selected cases",
   "Treatment is individualized by an eye specialist",
   "People with diabetes need regular retinal screening even when vision seems normal"
  ]
 },
 "ntg": {
  "ov": "A form of glaucoma in which the optic nerve becomes progressively damaged even though the measured intraocular pressure (IOP) is within the statistically normal range. A normal pressure reading does not rule out glaucoma.",
  "ca": [
   "Progressive degeneration of retinal ganglion cells and optic nerve fibers despite IOP of 21 mmHg or less",
   "Multifactorial mechanism: vascular dysregulation, reduced optic nerve head blood flow, structural susceptibility of the lamina cribrosa",
   "Family history",
   "Nocturnal hypotension"
  ],
  "pr": [
   "Usually painless, with no early symptoms",
   "Peripheral (side) vision gradually becomes reduced as damage progresses",
   "Central vision is often affected later"
  ],
  "dx": [
   "IOP measurement",
   "Optic nerve examination and imaging",
   "OCT of the retinal nerve fiber layer",
   "Visual-field testing",
   "Repeated measurements and follow-up to identify progression"
  ],
  "mg": [
   "The aim is to slow or prevent further optic nerve damage",
   "Pressure-lowering eye drops, laser treatment, or surgery in selected cases, even when the starting IOP is not high",
   "Long-term monitoring is important",
   "Do not rely on symptoms or a single pressure measurement; keep scheduled glaucoma reviews and seek prompt assessment for any new or sudden visual change"
  ]
 },
 "amblyopia": {
  "ov": "Reduced vision caused by abnormal visual development during childhood. The brain does not develop normal visual processing for one eye, or sometimes both eyes. It is not simply a refractive error.",
  "ca": [
   "Interrupted or abnormal visual stimulation during the critical period of early childhood brain development, leading the brain to favor one eye",
   "Strabismus (misaligned eyes)",
   "Anisometropia (a significant difference in refractive error between the two eyes)",
   "Visual deprivation (such as congenital cataract or severe ptosis)"
  ],
  "pr": [
   "A child may not recognize that vision is reduced",
   "Squinting, closing one eye, head tilting",
   "Poor depth perception",
   "A noticeable difference in vision between the eyes"
  ],
  "dx": [
   "Visual acuity testing in each eye separately",
   "Assessment of eye alignment and refractive error",
   "Eye examination to identify any structural cause"
  ],
  "mg": [
   "Treat the underlying cause: glasses, or treatment of cataract or strabismus when indicated",
   "Patching the stronger eye or prescribed atropine drops to encourage use of the weaker eye",
   "Treatment must be planned and monitored by an eye-care professional",
   "Early detection matters because treatment is generally more effective during childhood; children should have age-appropriate vision screening even if they report no problem"
  ]
 },
 "allergic": {
  "ov": "Inflammation of the conjunctiva, the thin membrane covering the white of the eye and the inside of the eyelids, caused by an allergic reaction to substances such as pollen, dust mites or animal dander.",
  "ca": [
   "IgE-mediated (Type I) hypersensitivity: airborne or environmental allergens (pollen, dust mites, mold spores, pet dander) contact the ocular surface, triggering mast cell degranulation and histamine release",
   "Personal or family history of atopy (allergic rhinitis, asthma, eczema)",
   "Not contagious"
  ],
  "pr": [
   "Itching is the characteristic symptom",
   "Redness, watery eyes, burning, eyelid swelling",
   "Both eyes are commonly affected",
   "Significant pain, marked light sensitivity, reduced vision or an unusual one-sided red eye is not typical of simple allergy and should be assessed promptly"
  ],
  "dx": [
   "Based on history and eye examination",
   "Consideration of exposure patterns",
   "Distinguishing allergy from viral or bacterial conjunctivitis and other causes of red eye"
  ],
  "mg": [
   "Avoid known triggers and do not rub the eyes",
   "Cool compresses and artificial tears for relief",
   "Anti-allergy eye drops as recommended by a clinician",
   "Steroid eye drops only under specialist supervision"
  ]
 },
 "foreign": {
  "ov": "A particle, such as dust, metal or plant material, that becomes lodged on or in the cornea, the clear front surface of the eye.",
  "ca": [
   "External particulate matter (metal shavings, wood splinters, sand, glass, plant material) striking and adhering to or embedding within the corneal epithelium or stroma",
   "High-risk activities: grinding, drilling, hammering, yard work, sports",
   "Windy outdoor environments without protective eyewear"
  ],
  "pr": [
   "Gritty or foreign-body sensation, pain, tearing, redness",
   "Light sensitivity, difficulty keeping the eye open, blurred vision",
   "High-speed injuries, an embedded object, severe pain or reduced vision require emergency assessment"
  ],
  "dx": [
   "Slit-lamp examination",
   "Fluorescein dye to identify a corneal abrasion",
   "Assessment of the depth and location of the particle",
   "A penetrating injury must be excluded"
  ],
  "mg": [
   "Depends on the particle's location and depth",
   "A trained clinician may remove a superficial particle and assess for abrasion or infection",
   "Follow-up and prescribed treatment depend on the injury",
   "Do not attempt to remove an embedded object yourself, and do not rub or press on the eye"
  ]
 },
 "hzo": {
  "ov": "Occurs when the varicella-zoster virus reactivates in the ophthalmic division of the trigeminal nerve. It can affect the skin around the eye and ocular structures, including the cornea and uvea.",
  "ca": [
   "Reactivation of latent varicella-zoster virus (the chickenpox virus) in the ophthalmic division (V1) of the trigeminal nerve",
   "Advancing age, especially over 50",
   "Immunosuppression",
   "Physical or emotional stress and chronic systemic illness"
  ],
  "pr": [
   "Painful, one-sided blistering rash on the forehead or around the eye",
   "Burning or sensitivity, red eye, tearing, light sensitivity",
   "Blurred vision if the eye is involved",
   "A painful rash near the eye or on the forehead, especially with eye symptoms, needs urgent same-day medical assessment because complications can threaten vision"
  ],
  "dx": [
   "Usually based on the characteristic rash distribution and clinical examination",
   "Eye examination to assess the cornea and other ocular structures",
   "Additional tests when the presentation is atypical"
  ],
  "mg": [
   "Prompt medical assessment",
   "Oral antiviral medication, ideally early in the illness",
   "Additional treatment by an ophthalmologist depending on ocular involvement",
   "Steroid eye drops must not be used without specialist direction and monitoring"
  ]
 },
 "rao": {
  "ov": "Blood flow through an artery supplying the retina is blocked or severely reduced. Acute retinal artery occlusion is an eye and vascular emergency and may be associated with stroke risk.",
  "ca": [
   "Acute obstruction of the central or branch retinal artery, most commonly by a cholesterol, platelet-fibrin or calcific embolus from atherosclerotic carotid arteries or the heart",
   "Less commonly thrombosis or giant cell arteritis (vasculitis)",
   "Hypertension, carotid artery disease, diabetes, hyperlipidemia, smoking, cardiac arrhythmias"
  ],
  "pr": [
   "Classic presentation: sudden, painless loss of vision in one eye",
   "Vision loss may be complete or affect part of the visual field",
   "Sudden loss of vision in one eye is an emergency even when there is no pain"
  ],
  "dx": [
   "Urgent assessment: visual acuity, pupil examination, dilated retinal examination",
   "OCT or retinal imaging to support the diagnosis",
   "Parallel medical and stroke evaluation to investigate the cause and associated vascular risks"
  ],
  "mg": [
   "Immediate referral to an emergency department or stroke center",
   "The treating team determines the appropriate investigations and management",
   "There is no safe home treatment for a suspected retinal artery blockage",
   "Do not wait for a routine appointment or drive yourself to care"
  ]
 },
 "pvd": {
  "ov": "The vitreous gel, the substance filling the eye, separates from the retina at the back of the eye. It is common with aging and is often uncomplicated, but it can sometimes be associated with a retinal tear.",
  "ca": [
   "Natural age-related liquefaction (synchysis) and collapse (syneresis) of the vitreous gel, weakening vitreoretinal adhesions so the posterior vitreous cortex separates from the internal limiting membrane",
   "Increasing age (typically over 50)",
   "Axial myopia (nearsightedness)",
   "Previous intraocular surgery (such as cataract surgery), ocular inflammation or eye trauma"
  ],
  "pr": [
   "Floaters (spots, specks or cobweb-like shapes)",
   "Brief flashes of light, often in peripheral vision",
   "Some people have no symptoms",
   "A sudden increase in floaters, new flashes, a curtain or shadow in the field of vision, or reduced vision requires urgent same-day eye assessment"
  ],
  "dx": [
   "Dilated retinal examination for new flashes or floaters, to rule out a retinal tear or detachment",
   "OCT or ocular ultrasound when clinically indicated"
  ],
  "mg": [
   "If no retinal tear or other complication is found, treatment may not be needed",
   "Follow-up should follow the clinician's advice",
   "A retinal tear may require laser or cryotherapy",
   "Retinal detachment may require surgery"
  ]
 },
 "papilledema": {
  "ov": "Swelling of the optic disc specifically caused by raised pressure inside the skull (intracranial pressure). It is a clinical sign rather than a diagnosis by itself and may indicate a serious underlying condition.",
  "ca": [
   "Elevated intracranial pressure (ICP) transmitted along the optic nerve sheath, impairing axoplasmic transport in optic nerve head axons and leading to disc swelling",
   "Intracranial mass lesions (tumors, hemorrhage, abscess)",
   "Idiopathic intracranial hypertension (IIH)",
   "Cerebral venous sinus thrombosis, meningitis, obstructed cerebrospinal fluid (CSF) outflow"
  ],
  "pr": [
   "There may be no early visual symptoms",
   "Headache, brief episodes of dimming or loss of vision, double vision",
   "Nausea, vomiting, pulsatile tinnitus",
   "Urgent medical evaluation is needed, especially with a new severe headache, vomiting, repeated visual disturbances or neurological symptoms"
  ],
  "dx": [
   "Optic-disc examination, visual-field testing, OCT",
   "Blood-pressure measurement",
   "Brain imaging and venous imaging are often required",
   "Lumbar puncture may be considered by the medical team after imaging when appropriate"
  ],
  "mg": [
   "Depends on the underlying cause and may involve ophthalmology, neurology and emergency services",
   "The cause of raised intracranial pressure must be identified",
   "Treating the eye finding alone is not sufficient"
  ]
 },
 "hyperopia": {
  "ov": "A refractive error in which light focuses behind the retina rather than directly on it. Near objects may be difficult to see clearly; distance vision may be clearer, depending on the degree of hyperopia and the eye's ability to accommodate.",
  "ca": [
   "Optical mismatch: axial length shorter than average, or focusing power of the cornea and crystalline lens too flat",
   "Commonly inherited (family history) and present from birth"
  ],
  "pr": [
   "Blurred near vision",
   "Eye strain and headaches after close work",
   "A tendency to hold reading material farther away",
   "Mild hyperopia may cause no symptoms"
  ],
  "dx": [
   "Comprehensive eye examination with visual-acuity testing and refraction",
   "In children, dilating drops to relax accommodation and obtain an accurate measurement"
  ],
  "mg": [
   "Glasses or contact lenses",
   "Refractive surgery may be considered for selected adults after a full assessment, but it is not suitable for everyone",
   "Significant hyperopia in children may be associated with strabismus or amblyopia, so early childhood vision assessment is important",
   "An app cannot determine a reliable glasses prescription"
  ]
 }
};
const FULL_AR={
 "normal": {
  "ov": "تحدث الرؤية الطبيعية عندما تركّز البنى البصرية الضوء بدقة على الشبكية وتعمل أنواع الخلايا المخروطية الثلاثة (L وM وS) مع الخلايا العصوية والمسارات البصرية لتكوين صورة واضحة ومتوازنة الألوان.",
  "ca": [
   "توازن قوة تركيز القرنية والعدسة البلورية مع الطول المحوري للعين",
   "سلامة الشبكية (بما فيها البقعة الصفراء) والعصب البصري والتكامل البصري في الدماغ",
   "عمل الخلايا المخروطية (L الطويلة/الأحمر، M المتوسطة/الأخضر، S القصيرة/الأزرق) مع الخلايا العصوية للرؤية في الإضاءة المنخفضة"
  ],
  "pr": [
   "حدة إبصار واضحة في الرؤية المركزية والمحيطية",
   "تمييز دقيق للألوان وتباين طبيعي في مختلف ظروف الإضاءة",
   "إدراك سليم للعمق والتفاصيل الدقيقة"
  ],
  "vi": "تمثّل هذه الحالة خط الأساس في المحاكي لمقارنة المشهد الطبيعي بتأثير كل اضطراب بصري أو لوني.",
  "dx": [
   "فحص عين شامل دوري يشمل حدة الإبصار، وقياس الانكسار، وفحص رؤية الألوان، وتقييم صحة العين"
  ],
  "mg": [
   "الالتزام بالفحوصات الدورية للعين، وحماية العين من الأشعة فوق البنفسجية، وأخذ فترات راحة منتظمة أثناء العمل القريب أو استخدام الشاشات"
  ]
 },
 "protan": {
  "ov": "عمى الألوان البروتاني هو اضطراب في رؤية الألوان ضمن محور الأحمر–الأخضر ينتج عن نقص حساس أو غياب الخلايا المخروطية الحساسة للأطوال الموجية الطويلة (L-cones)، مما يؤثر على التمييز اللوني وعلى سطوع اللون الأحمر.",
  "ca": [
   "عوامل وراثية مرتبطة بجينات صبغات مخاريط L على الكروموسوم X (أكثر شيوعاً لدى الذكور)",
   "نقص جزئي في حساسية مخاريط L (Protanomaly) أو غياب وظيفي لها (Protanopia)",
   "حالات مكتسبة أقل شيوعاً مرتبطة بأمراض الشبكية أو العصب البصري"
  ],
  "pr": [
   "صعوبة في التمييز بين الأحمر والأخضر والبرتقالي والبني والرمادي الداكن",
   "يبدو اللون الأحمر أغمق وأقل سطوعاً مقارنة بالرؤية الطبيعية",
   "تحديات في تمييز إشارات التنبيه أو المكابح الحمراء أو الرسوم البيانية أو نضج بعض الأطعمة"
  ],
  "vi": "تبدو الدرجات الحمراء أغمق وأكثر خفوتاً، ويتقارب الأحمر مع الأخضر والبني أو الرمادي الغامق.",
  "dx": [
   "اختبارات اللوحات اللونية (مثل لوحات إيشيهارا Ishihara)",
   "اختبارات ترتيب الألوان أو جهاز الأنومالوسكوب لتقييم الشدة والتمييز بين النقص الجزئي والغياب"
  ],
  "mg": [
   "لا يوجد علاج شافٍ للأنماط الوراثية، لذا يعتمد التعامل العملي على التسميات الواضحة والرموز والأنماط والتباين العالي",
   "قد تغيّر بعض المرشحات أو العدسات شكل الألوان في مهام محددة دون أن تعيد الرؤية اللونية الثلاثية الطبيعية"
  ]
 },
 "deutan": {
  "ov": "عمى الألوان الديوتاني هو أكثر أنواع عمى الألوان الأحمر–الأخضر شيوعاً، وينتج عن خلل جزئي (Deuteranomaly) أو غياب (Deuteranopia) في الخلايا المخروطية الحساسة للأطوال الموجية المتوسطة (M-cones) المسؤولة عن الطيف الأخضر.",
  "ca": [
   "عوامل وراثية مرتبطة بالكروموسوم X تؤثر في مخاريط M (الأكثر انتشاراً بين أنماط عمى الألوان)",
   "نقص أو غياب استجابة مخاريط M في شبكية العين",
   "حالات مكتسبة أقل شيوعاً نتيجة اضطرابات في الشبكية أو العصب البصري"
  ],
  "pr": [
   "صعوبة التفريق بين الأخضر والأحمر والأصفر المخضر والبني",
   "يبدو الأخضر غالباً مائلاً إلى البيج أو البني، بينما يبقى سطوع الأحمر أقرب للطبيعي مقارنة بالبروتاني",
   "ارتباك في قراءة الخرائط أو المؤشرات المعتمدة على التمييز بين الأخضر والأحمر أو التفاصيل اللونية الدقيقة"
  ],
  "vi": "تتقارب درجات الأخضر والأحمر والبني وتبدو متشابهة إلى حد كبير، مما يقلل التباين بينها.",
  "dx": [
   "اختبارات اللوحات اللونية واختبارات ترتيب الألوان",
   "التقييم المتخصص لتحديد نوع وشدة الاضطراب اللوني"
  ],
  "mg": [
   "بما أن النمط الوراثي دائم، فإن الحل العملي يعتمد على وضوح النصوص والأيقونات والأنماط وتباين الإضاءة",
   "تساعد أدوات المحاكاة على اختبار وضوح الواجهات والمحتوى لمستخدمي النمط الديوتاني"
  ]
 },
 "tritan": {
  "ov": "عمى الألوان التريتاني هو اضطراب في رؤية الألوان ضمن محور الأزرق–الأصفر ناتج عن نقص جزئي (Tritanomaly) أو غياب (Tritanopia) في الخلايا المخروطية الحساسة للأطوال الموجية القصيرة (S-cones).",
  "ca": [
   "أسباب وراثية (أقل شيوعاً من عمى الألوان الأحمر–الأخضر ولا ترتبط بالكروموسوم X بالطريقة نفسها)",
   "أسباب مكتسبة مثل أمراض الشبكية أو العصب البصري أو بعض الأدوية أو تغيرات العدسة مع العمر"
  ],
  "pr": [
   "الخلط بين درجات الأزرق والأخضر",
   "ظهور الأصفر والوردي أو البنفسجي الفاتح باهتاً أو مائلاً للرمادي أو الأبيض",
   "تفاوت وضوح الفروق اللونية الزرقاء والصفراء حسب الإضاءة"
  ],
  "vi": "يميل الأزرق نحو الأخضر أو الرمادي، وتبدو الألوان الصفراء والوردية الفاتحة باهتة أو أقل إشباعاً.",
  "dx": [
   "اختبارات ترتيب الألوان المخصصة لمحور الأزرق–الأصفر",
   "فحص شامل للعين لاستبعاد الأسباب المكتسبة في الشبكية أو العصب البصري أو العدسة"
  ],
  "mg": [
   "معالجة السبب الكامن في الحالات المكتسبة بإشراف طبي متخصص",
   "استخدام تباين واضح وأشكال أو تسميات مميزة دون الاعتماد على التباين بين الأزرق والأخضر أو الأصفر والوردي وحده"
  ]
 },
 "dr": {
  "ov": "تلف في الأوعية الدموية الصغيرة في الشبكية بسبب السكري. وعند بعض المرضى يتسرب سائل إلى البقعة الصفراء (الماكولا)، وهي المنطقة المسؤولة عن الرؤية المركزية التفصيلية، فتحدث وذمة البقعة السكرية (DME).",
  "ca": [
   "ارتفاع سكر الدم المزمن يتلف الشعيرات الدموية في الشبكية، ما يؤدي إلى تمدد الأوعية الدقيقة (أمهات الدم الدقيقة)، وتسرب السوائل، أو نمو أوعية دموية جديدة غير طبيعية",
   "طول مدة الإصابة بالسكري وضعف السيطرة على السكر (ارتفاع HbA1c)",
   "ارتفاع ضغط الدم واضطراب دهون الدم",
   "الحمل"
  ],
  "pr": [
   "المرض المبكر قد لا يسبب أي أعراض ملحوظة",
   "لاحقاً: رؤية ضبابية أو متقلبة، عوّامات، بقع داكنة، وصعوبة في القراءة",
   "ضعف الرؤية المركزية عند تأثر البقعة الصفراء",
   "يلزم تقييم عاجل عند حدوث تغيّر مفاجئ في الرؤية، أو زيادة مفاجئة في العوّامات، أو ظهور منطقة معتمة في مجال الرؤية"
  ],
  "dx": [
   "فحص العين الشامل بعد توسيع الحدقة (أساسي)",
   "تصوير الشبكية والتصوير المقطعي البصري (OCT) لتوثيق تغيّرات الشبكية وتورم البقعة",
   "تصوير الأوعية بالفلورسين عند الحاجة لتقييم تدفق الدم في الشبكية"
  ],
  "mg": [
   "ضبط جيد لسكر الدم وضغط الدم والكوليسترول، مع فحوصات دورية للشبكية",
   "حسب الشدة: حقن مضادات VEGF داخل الجسم الزجاجي، أو العلاج بالليزر، أو استئصال الزجاجي في حالات مختارة",
   "يُحدَّد العلاج بشكل فردي من قبل أخصائي العيون",
   "يحتاج مرضى السكري إلى فحص شبكية دوري حتى لو بدت الرؤية طبيعية"
  ],
  "imp": [
 "يحتاج مرضى السكري إلى فحص شبكية دوري منتظم حتى لو بدت الرؤية طبيعية.",
 "أي تغيّر مفاجئ في النظر، أو زيادة مفاجئة في العوّامات، أو ظهور منطقة معتمة في مجال الرؤية يتطلب تقييماً طبياً عاجلاً."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Diabetic Retinopathy & EyeWiki — Diabetic Retinopathy (https://www.aao.org/eye-health/diseases/what-is-diabetic-retinopathy)",
 "National Eye Institute (NEI), “Diabetic Retinopathy” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO BCSC, Section 12: Retina and Vitreous."
]
 },
 "ntg": {
  "ov": "شكل من أشكال الزرق (الجلوكوما) يتضرر فيه العصب البصري تدريجياً رغم أن ضغط العين المقاس (IOP) ضمن المدى الطبيعي إحصائياً. قراءة الضغط الطبيعية لا تستبعد الجلوكوما.",
  "ca": [
   "تنكس تدريجي في الخلايا العقدية الشبكية وألياف العصب البصري رغم أن ضغط العين 21 ملم زئبق أو أقل",
   "آلية متعددة العوامل: اضطراب تنظيم الأوعية، انخفاض تدفق الدم إلى رأس العصب البصري، وقابلية بنيوية في الصفيحة المنخلية (lamina cribrosa)",
   "التاريخ العائلي",
   "انخفاض ضغط الدم الليلي"
  ],
  "pr": [
   "عادةً بلا ألم وبدون أعراض مبكرة",
   "الرؤية المحيطية (الجانبية) تضعف تدريجياً مع تقدم التلف",
   "الرؤية المركزية غالباً تتأثر في مرحلة متأخرة"
  ],
  "dx": [
   "قياس ضغط العين",
   "فحص العصب البصري وتصويره",
   "التصوير المقطعي البصري (OCT) لطبقة ألياف العصب الشبكية",
   "فحص المجال البصري",
   "قياسات ومتابعة متكررة لاكتشاف التقدم"
  ],
  "mg": [
   "الهدف إبطاء أو منع المزيد من تلف العصب البصري",
   "قطرات خافضة للضغط، أو علاج بالليزر، أو جراحة في حالات مختارة، حتى لو كان الضغط الأولي غير مرتفع",
   "المراقبة طويلة الأمد مهمة",
   "لا تعتمد على الأعراض أو على قياس ضغط واحد؛ التزم بمواعيد مراجعات الجلوكوما وراجع بسرعة عند أي تغيّر جديد أو مفاجئ في الرؤية"
  ],
  "imp": [
 "لا تعتمد على غياب الأعراض أو على قياس ضغط عين واحد؛ التزم بمواعيد متابعة الجلوكوما وراجع بسرعة عند أي تغيّر بصري جديد أو مفاجئ."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Primary Open-Angle Glaucoma & EyeWiki — Normal-Tension Glaucoma (https://www.aao.org/eye-health/diseases/what-is-glaucoma)",
 "National Eye Institute (NEI), “Glaucoma” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 10: Glaucoma; AAO BCSC, Section 10: Glaucoma."
]
 },
 "amblyopia": {
  "ov": "ضعف في الرؤية سببه تطور بصري غير طبيعي خلال الطفولة. لا يطوّر الدماغ معالجة بصرية طبيعية لعين واحدة، وأحياناً للعينين. وهو ليس مجرد خطأ انكساري.",
  "ca": [
   "انقطاع أو شذوذ في التحفيز البصري خلال الفترة الحرجة من نمو دماغ الطفل، فيفضّل الدماغ عيناً على الأخرى",
   "الحول (انحراف العينين)",
   "اختلاف الانكسار (فرق كبير في الخطأ الانكساري بين العينين)",
   "الحرمان البصري (مثل المياه البيضاء الخلقية أو تدلّي الجفن الشديد)"
  ],
  "pr": [
   "قد لا يدرك الطفل أن رؤيته ضعيفة",
   "تحويش، إغلاق إحدى العينين، إمالة الرأس",
   "ضعف إدراك العمق",
   "فرق واضح في الرؤية بين العينين"
  ],
  "dx": [
   "فحص حدة البصر في كل عين على حدة",
   "تقييم محاذاة العينين والخطأ الانكساري",
   "فحص العين لاكتشاف أي سبب بنيوي"
  ],
  "mg": [
   "علاج السبب الأساسي: النظارات، أو علاج المياه البيضاء أو الحول عند الحاجة",
   "تغطية العين الأقوى أو قطرات الأتروبين الموصوفة لتشجيع استخدام العين الأضعف",
   "يجب أن يخطط للعلاج ويتابعه مختص برعاية العيون",
   "الاكتشاف المبكر مهم لأن العلاج يكون أكثر فعالية غالباً في الطفولة؛ ينبغي أن يخضع الأطفال لفحص نظر مناسب لأعمارهم حتى لو لم يشتكوا من شيء"
  ],
  "imp": [
 "الاكتشاف المبكر مهم لأن العلاج يكون أكثر فعالية غالباً في مرحلة الطفولة؛ ينبغي أن يخضع الأطفال لفحص نظر مناسب لأعمارهم حتى لو لم يشتكوا من أي مشكلة."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Amblyopia & EyeWiki — Amblyopia (https://www.aao.org/eye-health/diseases/amblyopia-lazy-eye)",
 "National Eye Institute (NEI), “Amblyopia (Lazy Eye)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 18: Strabismus; AAO BCSC, Section 6: Pediatric Ophthalmology and Strabismus."
]
 },
 "allergic": {
  "ov": "التهاب الملتحمة، وهي الغشاء الرقيق الذي يغطي بياض العين وباطن الجفون، بسبب تفاعل تحسسي مع مواد مثل حبوب اللقاح أو عث الغبار أو وبر الحيوانات.",
  "ca": [
   "فرط حساسية بوساطة IgE (النوع الأول): تلامس مواد مثيرة للحساسية موجودة في الهواء أو البيئة (حبوب اللقاح، عث الغبار، أبواغ العفن، وبر الحيوانات) سطح العين، فتحفّز تحلل الخلايا البدينة وإفراز الهيستامين",
   "تاريخ شخصي أو عائلي للتأتّب (التهاب الأنف التحسسي، الربو، الإكزيما)",
   "غير معدٍ"
  ],
  "pr": [
   "الحكة هي العَرَض المميز",
   "احمرار، دمع، حرقان، انتفاخ الجفون",
   "غالباً تتأثر العينان كلتاهما",
   "الألم الشديد أو الحساسية الواضحة للضوء أو ضعف الرؤية أو احمرار غير معتاد في عين واحدة ليست من علامات الحساسية البسيطة وينبغي تقييمها سريعاً"
  ],
  "dx": [
   "يعتمد على التاريخ المرضي وفحص العين",
   "النظر في أنماط التعرّض",
   "التفريق بين الحساسية والتهاب الملتحمة الفيروسي أو البكتيري وأسباب احمرار العين الأخرى"
  ],
  "mg": [
   "تجنب المحفزات المعروفة وعدم فرك العينين",
   "كمادات باردة ودموع اصطناعية للتخفيف",
   "قطرات مضادة للحساسية حسب توصية الطبيب",
   "قطرات الستيرويد فقط تحت إشراف أخصائي"
  ],
  "imp": [
 "الألم الشديد، أو الحساسية الواضحة للضوء، أو ضعف الرؤية، أو الاحمرار غير المعتاد في عين واحدة ليست من علامات الحساسية البسيطة ويجب تقييمها سريعاً."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Conjunctivitis & EyeWiki — Allergic Conjunctivitis (https://www.aao.org/eye-health/diseases/allergies)",
 "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Allergic Conjunctivitis (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 5: Conjunctiva; AAO BCSC, Section 8: External Disease and Cornea."
]
 },
 "foreign": {
  "ov": "جسيم، مثل الغبار أو المعدن أو المادة النباتية، يعلق على القرنية أو داخلها، وهي السطح الأمامي الشفاف للعين.",
  "ca": [
   "جسيمات خارجية (برادة المعدن، شظايا الخشب، الرمل، الزجاج، مواد نباتية) تصطدم بظهارة القرنية أو سدى القرنية وتلتصق بها أو تنغرس فيها",
   "أنشطة عالية الخطورة: الجلخ، الحفر، الطرق، أعمال الحديقة، الرياضة",
   "بيئات خارجية عاصفة بدون نظارات واقية"
  ],
  "pr": [
   "إحساس بالرمل أو بجسم غريب، ألم، دمع، احمرار",
   "حساسية للضوء، صعوبة في إبقاء العين مفتوحة، ضبابية",
   "الإصابات عالية السرعة أو الجسم المنغرس أو الألم الشديد أو ضعف الرؤية تتطلب تقييماً طارئاً"
  ],
  "dx": [
   "فحص بالمصباح الشقي",
   "صبغة الفلورسين لتحديد خدش القرنية",
   "تقييم عمق الجسيم وموقعه",
   "يجب استبعاد الإصابة النافذة"
  ],
  "mg": [
   "يعتمد على موقع الجسيم وعمقه",
   "قد يزيل الطبيب المدرَّب الجسيم السطحي ويقيّم وجود خدش أو عدوى",
   "تعتمد المتابعة والعلاج الموصوف على الإصابة",
   "لا تحاول إزالة جسم منغرس بنفسك، ولا تفرك العين أو تضغط عليها"
  ],
  "imp": [
 "الإصابات عالية السرعة، أو وجود جسم منغرس، أو الألم الشديد، أو ضعف الرؤية تتطلب تقييماً إسعافياً عاجلاً. لا تفرك العين أو تضغط عليها."
],
  "src": [
 "American Academy of Ophthalmology (AAO), EyeWiki — Corneal Foreign Body & Ocular Trauma Guidelines (https://www.aao.org/eye-health/tips-prevention/injuries)",
 "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Corneal or Conjunctival Foreign Body (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 21: Trauma; AAO BCSC, Section 8: External Disease and Cornea."
]
 },
 "hzo": {
  "ov": "يحدث عندما يعاود فيروس الحماق النطاقي (varicella-zoster) نشاطه في الفرع العيني من العصب مثلث التوائم. يمكن أن يصيب الجلد حول العين وبنى العين، ومنها القرنية والعنبية.",
  "ca": [
   "معاودة نشاط فيروس الحماق النطاقي الكامن (فيروس جدري الماء) في الفرع العيني (V1) من العصب مثلث التوائم",
   "التقدم في العمر، خاصة فوق 50",
   "كبت المناعة",
   "الإجهاد الجسدي أو العاطفي والأمراض الجهازية المزمنة"
  ],
  "pr": [
   "طفح مؤلم متقرح في جهة واحدة على الجبين أو حول العين",
   "حرقان أو حساسية، احمرار العين، دمع، حساسية للضوء",
   "ضبابية الرؤية إذا كانت العين مصابة",
   "الطفح المؤلم قرب العين أو على الجبين، خاصة مع أعراض في العين، يحتاج تقييماً طبياً عاجلاً في نفس اليوم لأن المضاعفات قد تهدد البصر"
  ],
  "dx": [
   "يعتمد عادةً على توزع الطفح المميز والفحص السريري",
   "فحص العين لتقييم القرنية وبنى العين الأخرى",
   "فحوصات إضافية عندما يكون العرض غير نمطي"
  ],
  "mg": [
   "تقييم طبي فوري",
   "دواء مضاد للفيروسات عن طريق الفم، ويفضَّل في بداية المرض",
   "علاج إضافي من طبيب العيون حسب إصابة العين",
   "يجب عدم استخدام قطرات الستيرويد بدون توجيه ومتابعة من الأخصائي"
  ],
  "imp": [
 "الطفح المؤلم قرب العين أو على الجبين — خاصة إذا صاحبته أعراض في العين — يحتاج تقييماً طبياً عاجلاً في اليوم نفسه لأن المضاعفات قد تهدد البصر."
],
  "src": [
 "American Academy of Ophthalmology (AAO), EyeWiki — Herpes Zoster Ophthalmicus (https://www.aao.org/eye-health/diseases/herpes-zoster-ophthalmicus)",
 "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Herpes Zoster Ophthalmicus (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 6: Cornea; AAO BCSC, Section 8: External Disease and Cornea."
]
 },
 "rao": {
  "ov": "انسداد أو نقص شديد في تدفق الدم عبر شريان يغذي الشبكية. انسداد شريان الشبكية الحاد حالة طارئة للعين والأوعية الدموية، وقد يرتبط بخطر السكتة الدماغية.",
  "ca": [
   "انسداد حاد في الشريان الشبكي المركزي أو أحد فروعه، وغالباً بسبب صمّة من الكولسترول أو الصفيحات والفيبرين أو الكلس، مصدرها الشرايين السباتية المتصلبة أو القلب",
   "وأقل شيوعاً الخثار أو التهاب الشرايين ذو الخلايا العملاقة (التهاب وعائي)",
   "ارتفاع ضغط الدم، مرض الشريان السباتي، السكري، ارتفاع الدهون، التدخين، اضطرابات نظم القلب"
  ],
  "pr": [
   "العرض الكلاسيكي: فقدان مفاجئ وبدون ألم للرؤية في عين واحدة",
   "قد يكون فقدان الرؤية كاملاً أو يصيب جزءاً من المجال البصري",
   "فقدان الرؤية المفاجئ في عين واحدة حالة طارئة حتى لو لم يصاحبه ألم"
  ],
  "dx": [
   "تقييم عاجل: حدة البصر، فحص الحدقة، فحص الشبكية بعد توسيع الحدقة",
   "OCT أو تصوير الشبكية لدعم التشخيص",
   "تقييم طبي وتقييم للسكتة بالتوازي للبحث عن السبب وعوامل الخطر الوعائية المرتبطة"
  ],
  "mg": [
   "إحالة فورية إلى قسم الطوارئ أو مركز السكتات الدماغية",
   "يحدد الفريق المعالج الفحوصات والعلاج المناسبين",
   "لا يوجد علاج منزلي آمن لاشتباه انسداد شريان الشبكية",
   "لا تنتظر موعداً روتينياً ولا تقد السيارة بنفسك إلى مكان الرعاية"
  ],
  "imp": [
 "فقدان الرؤية المفاجئ في عين واحدة حالة طارئة حتى لو لم يصاحبه ألم. لا تنتظر موعداً روتينياً ولا تقد السيارة بنفسك إلى المستشفى."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Retinal and Ophthalmic Artery Occlusions (https://www.aao.org/education/preferred-practice-pattern/retinal-ophthalmic-artery-occlusions-ppp)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease;",
 "AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
]
 },
 "pvd": {
  "ov": "ينفصل جل الجسم الزجاجي، وهو المادة التي تملأ العين، عن الشبكية في مؤخرة العين. شائع مع التقدم في العمر وغالباً غير مصحوب بمضاعفات، لكنه قد يرتبط أحياناً بتمزق في الشبكية.",
  "ca": [
   "تميّع طبيعي مرتبط بالعمر (synchysis) وانهيار (syneresis) لجل الزجاجي، ما يضعف التصاقاته بالشبكية فتنفصل قشرة الزجاجي الخلفية عن الغشاء الحدّي الداخلي",
   "التقدم في العمر (عادةً فوق 50)",
   "قصر النظر المحوري",
   "جراحة سابقة داخل العين (مثل جراحة المياه البيضاء)، التهاب العين، أو رضوض العين"
  ],
  "pr": [
   "عوّامات (بقع أو نقاط أو أشكال تشبه خيوط العنكبوت)",
   "ومضات ضوء قصيرة، غالباً في الرؤية المحيطية",
   "بعض الناس بلا أعراض",
   "الزيادة المفاجئة في العوّامات، أو الومضات الجديدة، أو ظهور ستارة أو ظل في مجال الرؤية، أو ضعف الرؤية يتطلب فحص عين عاجلاً في نفس اليوم"
  ],
  "dx": [
   "فحص الشبكية بعد توسيع الحدقة عند ظهور ومضات أو عوّامات جديدة، لاستبعاد تمزق الشبكية أو انفصالها",
   "OCT أو الموجات فوق الصوتية للعين عند وجود دواعٍ سريرية"
  ],
  "mg": [
   "إذا لم يوجد تمزق في الشبكية أو مضاعفات أخرى، فقد لا يلزم علاج",
   "تتبع المتابعة نصيحة الطبيب",
   "قد يحتاج تمزق الشبكية إلى الليزر أو العلاج بالتبريد",
   "قد يحتاج انفصال الشبكية إلى جراحة"
  ],
  "imp": [
 "الزيادة المفاجئة في العوّامات، أو ظهور ومضات جديدة، أو ستارة أو ظل في مجال الرؤية، أو ضعف الرؤية يتطلب فحص عين عاجلاً في اليوم نفسه."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (https://www.aao.org/eye-health/diseases/what-is-posterior-vitreous-detachment)",
 "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Posterior Vitreous Detachment (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 16: Retinal Detachment; AAO BCSC, Section 12: Retina and Vitreous."
]
 },
 "papilledema": {
  "ov": "تورم في قرص العصب البصري ناتج تحديداً عن ارتفاع الضغط داخل الجمجمة (الضغط داخل القحف). هو علامة سريرية وليس تشخيصاً بحد ذاته، وقد يدل على حالة كامنة خطيرة.",
  "ca": [
   "ارتفاع الضغط داخل القحف (ICP) ينتقل عبر غمد العصب البصري، فيعيق النقل المحوري في محاور رأس العصب البصري ويؤدي إلى تورم القرص",
   "آفات كتلية داخل القحف (أورام، نزيف، خراج)",
   "ارتفاع الضغط داخل القحف مجهول السبب (IIH)",
   "تخثر الجيوب الوريدية الدماغية، التهاب السحايا، انسداد تصريف السائل الدماغي الشوكي (CSF)"
  ],
  "pr": [
   "قد لا تظهر أعراض بصرية مبكرة",
   "صداع، نوبات قصيرة من خفوت أو فقدان الرؤية، ازدواج الرؤية",
   "غثيان، تقيؤ، طنين نابض",
   "يلزم تقييم طبي عاجل، خاصة مع صداع شديد جديد أو تقيؤ أو اضطرابات بصرية متكررة أو أعراض عصبية"
  ],
  "dx": [
   "فحص قرص العصب البصري، فحص المجال البصري، OCT",
   "قياس ضغط الدم",
   "غالباً يلزم تصوير الدماغ وتصوير الأوردة",
   "قد يفكر الفريق الطبي في البزل القطني بعد التصوير عند الاقتضاء"
  ],
  "mg": [
   "يعتمد على السبب الكامن وقد يشمل طب العيون والأعصاب والطوارئ",
   "يجب تحديد سبب ارتفاع الضغط داخل القحف",
   "علاج ما يظهر في العين وحده غير كافٍ"
  ],
  "imp": [
 "الاشتباه بوذمة حليمة العصب البصري يتطلب تقييماً طبياً عاجلاً، خصوصاً مع صداع شديد جديد أو تقيؤ أو اضطرابات بصرية متكررة أو أعراض عصبية."
],
  "src": [
 "American Academy of Ophthalmology (AAO), EyeWiki — Papilledema (https://www.aao.org/eye-health/diseases/what-is-papilledema)",
 "Merck Manual Professional Edition, “Papilledema” (https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/papilledema)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 19: Neuro-ophthalmology; AAO BCSC, Section 5: Neuro-Ophthalmology."
]
 },
 "hyperopia": {
  "ov": "خطأ انكساري يتركّز فيه الضوء خلف الشبكية بدلاً من أن يتركز عليها مباشرة. قد يصعب رؤية الأشياء القريبة بوضوح، وقد تكون الرؤية البعيدة أوضح، حسب درجة طول النظر وقدرة العين على التكيّف.",
  "ca": [
   "عدم تطابق بصري: طول محوري أقصر من المتوسط، أو قوة تركيز القرنية والعدسة البلورية مسطحة أكثر من اللازم",
   "غالباً وراثي (تاريخ عائلي) وموجود منذ الولادة"
  ],
  "pr": [
   "ضبابية الرؤية القريبة",
   "إجهاد العين وصداع بعد العمل القريب",
   "الميل إلى إبعاد مادة القراءة",
   "طول النظر الخفيف قد لا يسبب أعراضاً"
  ],
  "dx": [
   "فحص عين شامل مع اختبار حدة البصر وقياس الانكسار",
   "عند الأطفال: قطرات موسّعة لإرخاء التكيّف والحصول على قياس دقيق"
  ],
  "mg": [
   "نظارات أو عدسات لاصقة",
   "قد تُدرَس جراحة الانكسار لبعض البالغين المختارين بعد تقييم كامل، لكنها لا تناسب الجميع",
   "قد يرتبط طول النظر الكبير عند الأطفال بالحول أو الغمش، لذا فإن تقييم النظر المبكر في الطفولة مهم",
   "لا يستطيع تطبيق أن يحدد وصفة نظارات موثوقة"
  ],
  "imp": [
 "قد يرتبط طول النظر الملحوظ لدى الأطفال بالحول أو الغمش؛ لذا فإن تقييم النظر المبكر في الطفولة مهم، ولا يمكن للتطبيق تحديد وصفة نظارة طبية موثوقة."
],
  "src": [
 "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/eye-health/diseases/hyperopia-farsightedness)",
 "National Eye Institute (NEI), “Farsightedness (Hyperopia)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia)",
 "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 22: Optics and Refraction; AAO BCSC, Section 3: Clinical Optics and Vision Rehabilitation."
]
 },
 "myopia": {
  "ov": "تتركّز الأشعة الضوئية القادمة من الأجسام البعيدة أمام الشبكية بدلاً من أن تتركّز مباشرة على سطحها، إما بسبب زيادة الطول المحوري لكرة العين (قصر النظر المحوري) أو زيادة قوة الانكسار في القرنية أو العدسة البلورية (قصر النظر الانكساري).",
  "ca": [
   "الاستعداد الوراثي (يزداد الخطر بشكل ملحوظ عند إصابة أحد الوالدين أو كليهما بقصر النظر).",
   "العوامل البيئية والسلوكية: العمل القريب لفترات طويلة (الشاشات والقراءة) ومحدودية التعرّض لأشعة الشمس في الهواء الطلق خلال الطفولة.",
   "في الحالات الشديدة (قصر النظر المرضي): يؤدي التمدد التدريجي للصلبة إلى ترقق وتنكس المشيمية والشبكية."
  ],
  "pr": [
   "رؤية ضبابية وغير واضحة عند النظر إلى الأشياء البعيدة (مثل السبورة، اللوحات الإرشادية، أو التلفاز).",
   "رؤية واضحة وحادة للمهام القريبة (القراءة واستخدام الهاتف الذكي).",
   "تحويش العين بشكل متكرر لتحسين حدة الإبصار عبر تأثير الثقب (pinhole effect).",
   "إجهاد العين وصداع خفيف بعد التركيز البعيد لفترات طويلة."
  ],
  "vi": "تبدو الأجسام البعيدة خارج البؤرة وضبابية مع تداخل حواف الحروف وهالات حول الأضواء ليلاً، بينما تبقى الأجسام القريبة واضحة وحادة.",
  "dx": [],
  "mg": [
   "التصحيح البصري: نظارات طبية أو عدسات لاصقة بعدسات مقعّرة (سالبة) لتوجيه الأشعة الضوئية بدقة نحو الشبكية.",
   "السيطرة على قصر النظر: قطرات الأتروبين بجرعات منخفضة، أو عدسات تقويم القرنية الليلية (Ortho-K)، أو نظارات/عدسات التحكم المحيطي بالانحراف.",
   "جراحة تصحيح النظر (للبالغين ذوي القياسات المستقرة): الليزك (LASIK) أو سمايل (SMILE) أو زراعة العدسات داخل العين (ICL)."
  ]
 },
 "strabismus": {
  "ov": "اضطراب في محاذاة العينين يثبّت فيه أحد العينين نظره على هدف بينما تنحرف العين الأخرى للداخل (الحول الإنسي)، أو للخارج (الحول الوحشي)، أو عمودياً (الحول العلوي/السفلي)، مما يمنع الاندماج البصري الثنائي في القشرة البصرية ويؤدي إلى الكبت الحسي أو ازدواج الرؤية.",
  "ca": [
   "الأخطاء الانكسارية غير المصحّحة (خصوصاً طول النظر المرتفع الذي يثير تقارباً تكيّفياً مفرطاً في الحول الإنسي التكيّفي).",
   "خلل عصبي عضلي في العضلات خارج المقلة.",
   "الحرمان البصري الشديد في عين واحدة (الحول الحسي) مثل المياه البيضاء الخلقية أو عتامة القرنية.",
   "حالات عصبية أو جهازية (شلل الأعصاب القحفية الثالث أو الرابع أو السادس، اعتلال العين الدرقي، أو رضوض الرأس)."
  ],
  "pr": [
   "انحراف ملحوظ في إحدى العينين (مستمر أو متقطع، وغالباً يزداد مع التعب أو شرود الذهن).",
   "ازدواج الرؤية (Diplopia)، خاصة في الحالات الحادة أو التي تبدأ في البلوغ.",
   "إغلاق أو تغطية إحدى العينين في ضوء الشمس الساطع.",
   "وضعية غير طبيعية للرأس (إمالة الرأس أو إدارة الوجه) لتعويض الانحراف وتقليل الازدواج.",
   "ضعف إدراك العمق وتراجع الرؤية المجسمة ثلاثية الأبعاد (3D)."
  ],
  "vi": "في الحالات المكتسبة يرى الشخص صورتين متداخلتين أو منفصلتين للجسم الواحد (ازدواج الرؤية)، بينما في حالات الطفولة يقوم الدماغ بكبت صورة العين المنحرفة مما يؤدي إلى فقدان إدراك العمق ثلاثي الأبعاد.",
  "dx": [],
  "mg": [
   "التصحيح الانكساري الكامل بالنظارات الطبية (العلاج الأساسي للحول الإنسي التكيّفي).",
   "علاج الغمش عند وجوده عبر تغطية العين الأقوى أو قطرات الأتروبين الموصوفة.",
   "إدخال مواشير بصرية ضمن النظارات لمحاذاة الصور البصرية.",
   "تمارين التأهيل البصري لحالات محددة مثل قصور التقارب.",
   "جراحة عضلات العين لاستعادة التوازن الميكانيكي ومحاذاة العينين."
  ]
 },
 "blepharitis": {
  "ov": "التهاب مزمن ومتكرر في حواف الجفون حول جريبات الأهداب، ويُصنّف إلى التهاب جفون أمامي (يصيب جلد الجفن والأهداب) والتهاب جفون خلفي (يرتبط بخلل وظيفة غدد ميبوميوس MGD)، مما يزعزع استقرار الطبقة الدهنية للفيلم الدمعي ويزيد تبخر الدموع.",
  "ca": [
   "فرط نمو البكتيريا الطبيعية على جلد الجفن (مثل أنواع المكورات العنقودية Staphylococcus).",
   "انسداد غدد ميبوميوس وتغيّر لزوجة الإفرازات الدهنية.",
   "حالات جلدية مرافقة مثل التهاب الجلد الدهني (Seborrheic Dermatitis) والعد الوردي العيني (Ocular Rosacea).",
   "تواجد عث الديمودكس (Demodex) في جريبات الأهداب."
  ],
  "pr": [
   "احمرار أو تورم أو حكة أو حرقة في حواف الجفون.",
   "قشور دهنية أو قشور جافة تشبه القشرة عالقة بقاعدة الأهداب (وتكون أسوأ عند الاستيقاظ).",
   "إحساس بخشونة أو جسم غريب ودمع انعكاسي.",
   "تساقط الأهداب (Madarosis) أو نمو الأهداب باتجاه خاطئ (Trichiasis) في الحالات المزمنة غير المعالجة."
  ],
  "vi": "تبقى حدة الإبصار الأساسية محفوظة، لكن يعاني المصاب من تقلب متكرر في وضوح الرؤية (تتحسن للحظة بعد الرمش ثم تغبّش مجدداً) مع وهج خفيف وتشتت للضوء بسبب عدم استقرار الفيلم الدمعي.",
  "dx": [],
  "mg": [
   "العناية اليومية بالجفون: كمادات دافئة لمدة 5–10 دقائق لإذابة الإفرازات المتصلبة، يليها تدليك لطيف للجفن وتنظيف بمحاليل مخصصة للجفون.",
   "دموع اصطناعية خالية من المواد الحافظة لتخفيف أعراض جفاف العين الثانوي.",
   "مراهم أو قطرات مضاد حيوي موضعية (مثل الإريثروميسين أو الأزيثرومايسين) أو تتراسيكلينات فموية (مثل الدوكسيسيكلين) للحالات الخلفية الشديدة.",
   "تجنّب مستحضرات تجميل العين خلال نوبات الالتهاب الحادة."
  ]
 },
 "dryeye": {
  "ov": "اضطراب متعدد العوامل في سطح العين والفيلم الدمعي ناتج عن انخفاض إنتاج الدموع المائية (نقص مائي) أو زيادة تبخر الدموع (تبخري)، مما يؤدي إلى فرط أسمولية الدموع، والتهاب سطح العين، وتلف مجهري في ظهارة القرنية والملتحمة.",
  "ca": [
   "التقدم في العمر والتغيرات الهرمونية (خصوصاً لدى النساء بعد سن اليأس).",
   "الاستخدام المطوّل للشاشات الرقمية الذي يقلل معدل الرمش التلقائي بنسبة تصل إلى 50%.",
   "خلل وظيفة غدد ميبوميوس (MGD) والتهاب حواف الجفون المزمن.",
   "محفزات بيئية (الهواء الجاف، التكييف، الرياح، الدخان) وأدوية جهازية (مضادات الهيستامين، مضادات الاكتئاب، الإيزوتريتينوين).",
   "أمراض مناعية ذاتية جهازية مثل متلازمة شوغرن والتهاب المفاصل الروماتويدي."
  ],
  "pr": [
   "حرقة أو لسع أو حكة وإحساس بالرمل أو الخشونة في العينين.",
   "احمرار العين وسرعة إجهاد النظر أثناء القراءة أو استخدام الشاشات.",
   "دمع انعكاسي متناقض ناتج عن تهيج سطح العين.",
   "حساسية للضوء (Photophobia) وعدم تحمل العدسات اللاصقة.",
   "ضبابية متقطعة في الرؤية تتحسن مؤقتاً بعد الرمش أو وضع قطرات الترطيب."
  ],
  "vi": "تقلب مزعج في الرؤية: تبدو النصوص والأجسام واضحة فور الرمش، ثم تغبّش أو تتفكك خلال ثوانٍ مع تمزق الفيلم الدمعي، مصحوبة بزيادة الحساسية للوهج.",
  "dx": [],
  "mg": [
   "العلاج الأولي: دموع اصطناعية مرطبة (ويُفضّل الخالية من المواد الحافظة) وجل أو مراهم مرطبة ليلاً.",
   "علاج الأسباب الكامنة: الكمادات الدافئة، وعلاج خلل غدد ميبوميوس، وتطبيق قاعدة 20-20-20 للراحة البصرية.",
   "أدوية مضادة للالتهاب موضعية: السيكلوسبورين، الليفيتيغراست، أو كورتيكوستيرويدات موضعية لفترة قصيرة تحت إشراف طبي.",
   "سدادات النقاط الدمعية لتقليل تصريف الدموع والحفاظ على الترطيب الطبيعي على سطح العين."
  ]
 },
 "keratoconus": {
  "ov": "مرض قرني توسّعي غير التهابي مترقٍ يضعف فيه الترابط الكولاجيني في سدى القرنية، مما يسبب ترققاً تدريجياً في القرنية (غالباً مركزياً أو سفلياً صدغياً) وبروزاً مخروطياً للأمام يُحدث لابؤرية (أستغماتيزم) غير منتظمة شديدة وقصر نظر متزايداً.",
  "ca": [
   "استعداد وراثي (يظهر غالباً في المراهقة أو أوائل العشرينات ويستمر في التقدم خلال الثلاثينات).",
   "فرك العين المزمن والقوي، وهو أقوى عامل خطر ميكانيكي لتطور المرض.",
   "ارتباط وثيق بالحساسية العينية المزمنة (التهاب القرنية والملتحمة الربيعي) وبعض اضطرابات النسيج الضام أو الوراثية."
  ],
  "pr": [
   "تراجع تدريجي وسريع في حدة الإبصار يتطلب تغييراً متكرراً لقياس النظارة دون الوصول إلى وضوح حاد.",
   "هالات، وهج، أشعة نجمية (starbursts)، وظلال مزدوجة أو صور متعددة في عين واحدة، خصوصاً في الليل.",
   "زيادة الحساسية للضوء وتهيج مزمن في العين."
  ],
  "vi": "تشوّه بصري معقّد (لابؤرية غير منتظمة): تبدو الحروف ومصادر الضوء النقطية ممتدة أو مشوّهة أو مكررة مع ظلال متداخلة وأشعة متفرعة لا تصحّحها النظارات العادية بالكامل.",
  "dx": [],
  "mg": [
   "إيقاف التقدم: تثبيت القرنية بالأشعة فوق البنفسجية والريبوفلافين (CXL) لتقوية ألياف الكولاجين.",
   "التأهيل البصري: نظارات في المراحل المبكرة جداً، ثم الانتقال إلى العدسات اللاصقة الصلبة المنفذة للغاز (RGP) أو الهجينة أو الصلبية (Scleral) لتغطية عدم انتظام القرنية.",
   "حلقات داخل القرنية (Intacs) لتسطيح المخروط، أو زراعة القرنية في المراحل المتقدمة المتندبة."
  ]
 },
 "clare": {
  "ov": "تفاعل التهابي حاد ومعقم (غير معدٍ) في القرنية والملتحمة ينجم عن ذيفانات بكتيرية محتجزة تحت العدسة اللاصقة — غالباً أثناء ارتدائها ليلاً — مسبباً توسعاً في أوعية الملتحمة وارتشاحات قرنية محيطية تحت الظهارة دون وجود عيب ظهاري فوقها.",
  "ca": [
   "النوم بالعدسات اللاصقة (الارتداء الممتد أو الليلي)، مما يسبب نقص أكسجين القرنية ويوقف تبادل الدموع خلف العدسة.",
   "عدسات ضيقة أو قليلة الحركة تحبس الفضلات الاستقلابية والذيفانات البكتيرية.",
   "استعمار سطح العدسة أو حافظتها ببكتيريا سالبة الغرام (مثل Pseudomonas aeruginosa أو Haemophilus influenzae)."
  ],
  "pr": [
   "الاستيقاظ من النوم بألم حاد ومفاجئ في العين وحرقة واحمرار واضح (غالباً في عين واحدة).",
   "دمع غزير، رهاب ضوء شديد، وتشنج لا إرادي في الجفن (blepharospasm).",
   "عدم القدرة على تحمل ارتداء العدسة اللاصقة مطلقاً."
  ],
  "vi": "تبقى حدة الإبصار المركزية سليمة غالباً لأن الارتشاحات محيطية، لكن يشعر المريض بغشاوة خفيفة من كثرة الدموع مع حساسية شديدة للضوء ووهج مؤلم.",
  "dx": [],
  "mg": [
   "التوقف الفوري عن ارتداء العدسات اللاصقة حتى الشفاء التام، مع فحص بالمصباح الشقي لاستبعاد التهاب القرنية الجرثومي المعدٍ.",
   "قطرات مرطبة خالية من المواد الحافظة لتهدئة سطح العين.",
   "مضادات حيوية موضعية وقائية وأحياناً كورتيكوستيرويد موضعي خفيف بإشراف وثيق بعد التأكد من سلامة الظهارة.",
   "إعادة ضبط مقاس العدسات بنفاذية أعلى للأكسجين، وتجنب النوم بها تماماً، واستبدال العدسات والحافظات."
  ]
 },
 "cataract": {
  "ov": "عتامة تدريجية في العدسة البلورية الشفافة الطبيعية نتيجة تجمّع البروتينات وتغيّر الترطيب داخل ألياف العدسة. تشمل الأنواع النووي (اصفرار وتصلب مركزي)، والقشري (عتامات محيطية شعاعية)، وتحت المحفظة الخلفي (PSC، عتامة قرب المحور البصري تسبب وهجاً شديداً).",
  "ca": [
   "التقدم الطبيعي في العمر (السبب الأكثر شيوعاً بسبب الإجهاد التأكسدي التراكمي على بروتينات العدسة).",
   "التعرّض المزمن للأشعة فوق البنفسجية (UV) والتدخين.",
   "داء السكري أو الاستخدام المطوّل للكورتيكوستيرويدات الجهازية أو الموضعية (يرتبط بقوة بعتامة تحت المحفظة الخلفي).",
   "رضوض العين، التهاب العنبية، أو عوامل خلقية."
  ],
  "pr": [
   "ضبابية أو غشاوة تدريجية غير مؤلمة في الرؤية (كالنظر عبر نافذة ضبابية أو مغبرة).",
   "بهتان الألوان وميلها للصفرة وضعف حساسية التباين.",
   "وهج شديد وهالات حول المصابيح ليلاً مما يجعل القيادة الليلية صعبة.",
   "تحسن مؤقت في الرؤية القريبة في السادّ النووي بسبب زيادة معامل انكسار العدسة."
  ],
  "vi": "تبدو الصور باهتة وضبابية ومنخفضة الإضاءة كما لو كانت تُرى عبر طبقة ضبابية مائلة للصفرة، مع تشتت قوي للضوء (وهج) وانخفاض واضح في التباين في الإضاءة الخافتة والشديدة.",
  "dx": [],
  "mg": [
   "المراحل المبكرة: تحديث قياس النظارة، زيادة إضاءة القراءة، وارتداء نظارات شمسية مضادة للوهج.",
   "العلاج الجراحي النهائي (عندما تعيق المياه البيضاء الأنشطة اليومية): استحلاب العدسة المعتمة بالموجات فوق الصوتية وزراعة عدسة داخل العين شفافة (IOL)."
  ]
 },
 "glaucoma": {
  "ov": "اعتلال عصبي بصري مزمن ومترقٍ يتميز بموت مبرمج تدريجي للخلايا العقدية الشبكية وتقعّر قرص العصب البصري، ويرتبط عادةً بضعف تصريف الخلط المائي عبر الشبكة التربيقية وارتفاع ضغط العين (IOP) رغم انفتاح زاوية الحجرة الأمامية تشريحياً.",
  "ca": [
   "زيادة مقاومة تصريف الخلط المائي داخل الشبكة التربيقية مما يرفع ضغط العين فوق قدرة رأس العصب البصري على التحمّل.",
   "عوامل الخطر الرئيسية: العمر فوق 40–60 سنة، وجود تاريخ عائلي للجلوكوما، الأصول الأفريقية، قصر النظر الشديد، رقة سماكة القرنية المركزية (CCT)، والسكري."
  ],
  "pr": [
   "يُعرف باسم «سارق البصر الصامت» لأنه غير مؤلم وبدون أعراض في المراحل المبكرة إلى المتوسطة.",
   "فقدان تدريجي وغير ملحوظ للمجال البصري المحيطي، يبدأ غالباً بعتامات قوسية.",
   "المراحل المتقدمة: تضيق شديد في المجال البصري («الرؤية النفقية») يليه فقدان الرؤية المركزية إذا لم يُعالج."
  ],
  "vi": "في البداية تبدو الرؤية طبيعية تماماً لأن الدماغ يملأ النقاط العمياء المحيطية، ومع تقدم فقدان الألياف العصبية يتلاشى المحيط تدريجياً حتى يرى المصاب وكأنه ينظر عبر أنبوب ضيق مع بقاء حدة المركز حتى مراحل متأخرة.",
  "dx": [],
  "mg": [
   "الهدف الأساسي هو خفض ضغط العين لإيقاف المزيد من تلف العصب البصري (فقدان البصر القائم غير قابل للاسترجاع):",
   "قطرات عينية خافضة للضغط: نظائر البروستاغلاندين (مثل اللاتانوبروست)، حاصرات بيتا (مثل التيمولول)، مثبطات الأنهيدراز الكربوني، أو ناهضات ألفا.",
   "العلاج بالليزر: رأب التربيق بالليزر الانتقائي (SLT) لتحسين تصريف السائل.",
   "الجراحة: استئصال التربيق أو صمامات تصريف الجلوكوما للحالات المقاومة."
  ]
 },
 "macular": {
  "ov": "تدهور تنكسي في البقعة الصفراء (الماكولا)، وهي الجزء المركزي من الشبكية المسؤول عن الرؤية المباشرة الحادة، ويظهر كتنكس بقعي جاف (تراكم ترسبات صفراء تحت الشبكية تُسمّى البراريق drusen وضمور الظهارة الصباغية) أو تنكس بقعي رطب/وعائي (نمو أوعية غير طبيعية تسرب السوائل والدم تحت البقعة).",
  "ca": [
   "التقدم في العمر (السبب الرئيسي لفقدان الرؤية المركزية لدى البالغين فوق 55–60 عاماً).",
   "تدخين السجائر (يضاعف خطر الإصابة إلى مرتين أو ثلاث مرات).",
   "الاستعداد الوراثي، التعرّض التراكمي للأشعة فوق البنفسجية/الضوء الأزرق، ارتفاع ضغط الدم، السمنة، وانخفاض مضادات الأكسدة في الغذاء."
  ],
  "pr": [
   "بقعة عمياء ضبابية أو رمادية أو داكنة في وسط المجال البصري (عتامة مركزية).",
   "تشوّه الخطوط المستقيمة لتبدو متموجة أو منحنية (Metamorphopsia)، مثل إطارات الأبواب أو أسطر النص.",
   "صعوبة كبيرة في القراءة وتمييز الوجوه والقيادة، مع بقاء الرؤية المحيطية للتنقل سليمة."
  ],
  "vi": "يبقى المحيط الجانبي واضحاً، لكن بقعة ضبابية أو داكنة تقع مباشرة في مركز الرؤية فتحجب الوجوه أو الكلمات المقروءة، بينما تبدو الحواف المستقيمة معوجة ومتموجة بوضوح.",
  "dx": [],
  "mg": [
   "التنكس البقعي الجاف: لا يوجد علاج يعكس ضمور الأنسجة، لكن مكملات AREDS2 المضادة للأكسدة والمعادن (فيتامينات C وE، الزنك، النحاس، اللوتين، الزياكسانثين) تبطئ التطور في المراحل المتوسطة؛ وتُستخدم مثبطات المتممة في حالات مختارة من الضمور الجغرافي.",
   "التنكس البقعي الرطب: حقن مضادات VEGF داخل الجسم الزجاجي (مثل الرانيبيزوماب، الأفليرسيبت، الفاريسيماب) لإيقاف التسرب الوعائي والحفاظ على النظر.",
   "تأهيل ضعف البصر باستخدام المكبرات البصرية والإلكترونية."
  ]
 },
 "opticneuritis": {
  "ov": "إزالة الميالين الالتهابية الحادة في ألياف العصب البصري، مما يعطل انتقال جهد الفعل من الشبكية إلى القشرة البصرية، ويرتبط بقوة بالتصلب المتعدد (MS) واضطرابات إزالة الميالين المناعية الذاتية الأخرى.",
  "ca": [
   "أمراض إزالة الميالين المناعية الذاتية، وفي مقدمتها التصلب المتعدد (MS) أو التهاب النخاع والعصب البصري (NMO).",
   "عدوى تالية للفيروسات أو البكتيريا (مثل الحصبة، النكاف، داء لايم، أو التهاب الجيوب الأنفية الشديد).",
   "حالات مجهولة السبب دون محفز جهازي واضح."
  ],
  "pr": [
   "فقدان حاد وسريع للرؤية في عين واحدة يتطور خلال ساعات إلى بضعة أيام.",
   "ألم خلف المقلة يزداد بصورة مميزة مع حركة العين.",
   "فقدان ملحوظ في تشبع الألوان، خاصة ظهور الأجسام الحمراء باهتة أو مائلة للوردي (عدم تشبع الأحمر).",
   "خلل حدقي وارد نسبي (RAPD) وعتامة في المجال البصري المركزي."
  ],
  "vi": "تبدو الرؤية في العين المصابة خافتة وباهتة مركزياً كما لو تم خفض السطوع، مع بهتان الألوان (خصوصاً الأحمر) وزيادة مؤقتة في الضبابية أثناء المجهود البدني أو ارتفاع حرارة الجسم (ظاهرة يوتهوف).",
  "dx": [],
  "mg": [
   "كورتيكوستيرويدات وريدية بجرعات عالية (ميثيل بريدنيزولون) لتسريع التعافي البصري وتخفيف التهاب العصب الحاد، يتبعها خفض تدريجي بالستيرويد الفموي.",
   "تصوير بالرنين المغناطيسي (MRI) للدماغ والحجاج لتقييم آفات المادة البيضاء وبدء علاج التصلب المتعدد المعدِّل للمرض عند الحاجة.",
   "متابعة منتظمة لحدة الإبصار، ورؤية الألوان، والمجالات البصرية."
  ]
 }
};
Object.keys(FULL_EN).forEach(k=>{EN[k].full=FULL_EN[k];AR[k].full=FULL_AR[k];});
UI.en.sec=['Comprehensive Overview','Causes & Risk Factors','Clinical Presentation','Diagnosis','Management'];
UI.ar.sec=['نظرة عامة شاملة','الأسباب وعوامل الخطر','الأعراض والعلامات السريرية','التشخيص','العلاج'];


// Hadeel's 10 conditions (Top_10_Optometry_Conditions). Overlapping modes get this text instead of the old one.
// New modes get a simulation filter in app.js. Arabic text falls back to English until translated.
const HAD={
 "myopia": {
  "full": {
   "ov": "Light rays entering the eye from distant objects focus in front of the retina rather than directly on its surface. This occurs either due to excessive axial elongation of the eyeball (Axial Myopia) or increased refractive power of the cornea or crystalline lens (Refractive Myopia).",
   "ca": [
    "Genetic predisposition (having one or both parents with myopia significantly increases risk).\n• Environmental and behavioral factors: prolonged near work (screens, reading) and limited outdoor sunlight exposure during childhood.\n• In severe cases (Pathological Myopia), progressive scleral stretching causes chorioretinal thinning and degeneration."
   ],
   "pr": [
    "Blurred and indistinct vision when viewing distant objects (e.g., whiteboards, road signs, television).\n• Clear and sharp vision for near tasks (reading, smartphone use).\n• Frequent squinting to improve visual acuity via the pinhole effect.\n• Eye strain and mild headaches after prolonged distance focusing."
   ],
   "vi": "Distant objects appear out-of-focus and blurry with overlapping letter edges and halos around lights at night, whereas near objects remain crisp and completely clear.",
   "dx": [],
   "mg": [
    "Optical Correction: Spectacles or contact lenses with concave (minus) lenses to diverge incoming light rays onto the retina.\n• Myopia Control: Low-dose atropine eye drops, overnight Orthokeratology (Ortho-K) lenses, or peripheral defocus spectacles/contact lenses.\n• Refractive Surgery (for adults with stable prescriptions): LASIK, SMILE, or Implantable Collamer Lens (ICL)."
   ]
  }
 },
 "strabismus": {
  "full": {
   "ov": "An ocular alignment disorder in which one eye fixates on a target while the fellow eye deviates inward (Esotropia), outward (Exotropia), or vertically (Hypertropia/Hypotropia). This prevents binocular fusion in the visual cortex, leading to sensory suppression or diplopia.",
   "ca": [
    "Uncorrected refractive errors (especially high hyperopia triggering excessive accommodative convergence in Accommodative Esotropia).\n• Neuromuscular dysfunction of the extraocular muscles.\n• Severe unilateral vision deprivation (Sensory Strabismus) such as congenital cataract or corneal opacity.\n• Neurological or systemic conditions (Cranial Nerve III, IV, or VI palsies, thyroid eye disease, or head trauma)."
   ],
   "pr": [
    "Noticeable misalignment of one eye (constant or intermittent, often worsening with fatigue or daydreaming).\n• Double vision (Diplopia), particularly in acute or adult-onset cases.\n• Closing or covering one eye in bright sunlight.\n• Abnormal head posture (head tilt or face turn) to compensate for misalignment and minimize diplopia.\n• Reduced depth perception and impaired stereopsis (3D vision)."
   ],
   "vi": "In acquired cases, the patient perceives two overlapping or separated images of a single object (diplopia). In childhood-onset cases, the brain suppresses the deviating eye's image, resulting in loss of 3D depth perception (monocular viewing).",
   "dx": [],
   "mg": [
    "Full refractive correction with spectacles (primary treatment for accommodative esotropia).\n• Amblyopia therapy when present, using occlusion patching or atropine penalization.\n• Optical prisms incorporated into glasses to align visual images.\n• Vision therapy exercises for specific conditions such as convergence insufficiency.\n• Extraocular muscle surgery to restore mechanical balance and ocular alignment."
   ]
  },
  "n": [
   "Strabismus (eye misalignment)",
   "الحول (Strabismus)"
  ]
 },
 "blepharitis": {
  "full": {
   "ov": "Chronic, recurrent inflammation of the eyelid margins along the eyelash follicles. It is classified into anterior blepharitis (affecting eyelid skin and lashes) and posterior blepharitis (driven by Meibomian Gland Dysfunction – MGD), which destabilizes the tear film lipid layer and accelerates tear evaporation.",
   "ca": [
    "Overgrowth of normal eyelid skin bacteria (such as Staphylococcus species).\n• Blockage of the meibomian glands and altered lipid secretion viscosity.\n• Associated dermatological conditions including Seborrheic Dermatitis and Ocular Rosacea.\n• Infestation of eyelash follicles by Demodex mites."
   ],
   "pr": [
    "Red, swollen, itchy, or burning eyelid margins.\n• Greasy scales or dry, dandruff-like crusts clinging to the base of the eyelashes (worst upon waking).\n• Gritty, foreign-body sensation and reflex tearing.\n• Eyelash loss (Madarosis) or misdirected lash growth (Trichiasis) in chronic, untreated cases."
   ],
   "vi": "Baseline visual acuity remains intact, but patients experience frequent fluctuating vision (clearing momentarily after blinking, then blurring again) accompanied by mild glare and light scatter due to an unstable tear film.",
   "dx": [],
   "mg": [
    "Daily Lid Hygiene: Warm compresses for 5–10 minutes to liquefy hardened secretions, followed by gentle lid massage and cleansing with dedicated eyelid scrubs.\n• Preservative-free artificial tears to relieve secondary dry eye symptoms.\n• Topical antibiotic ointments/drops (Erythromycin, Azithromycin) or oral tetracyclines (Doxycycline) for severe posterior disease.\n• Avoiding eye makeup during acute inflammatory flare-ups."
   ]
  },
  "n": [
   "Blepharitis",
   "التهاب حواف الجفن (Blepharitis)"
  ]
 },
 "dryeye": {
  "full": {
   "ov": "A multifactorial disorder of the ocular surface and tear film caused by reduced aqueous tear production (Aqueous-Deficient) or excessive tear evaporation (Evaporative). This leads to tear hyperosmolarity, ocular surface inflammation, and microscopic epithelial damage to the cornea and conjunctiva.",
   "ca": [
    "Advancing age and hormonal changes (particularly in postmenopausal women).\n• Prolonged digital screen use, which reduces spontaneous blink rate by up to 50%.\n• Meibomian Gland Dysfunction (MGD) and chronic blepharitis.\n• Environmental triggers (dry air, air conditioning, wind, smoke) and systemic medications (antihistamines, antidepressants, isotretinoin).\n• Autoimmune systemic diseases such as Sjögren's syndrome and rheumatoid arthritis."
   ],
   "pr": [
    "Burning, stinging, itching, and a gritty or sandy sensation in the eyes.\n• Ocular redness and rapid visual fatigue during reading or digital screen use.\n• Paradoxical reflex tearing triggered by surface irritation.\n• Light sensitivity (Photophobia) and contact lens intolerance.\n• Intermittent blurry vision that temporarily clears after blinking or instilling lubricating drops."
   ],
   "vi": "Annoying visual fluctuation: text and objects appear clear immediately after a blink, then blur or break up within seconds as the tear film ruptures (rapid Tear Film Breakup Time), accompanied by increased glare sensitivity.",
   "dx": [],
   "mg": [
    "First-Line Therapy: Lubricating artificial tears (preferably preservative-free) and nighttime lubricating gels or ointments.\n• Treating Underlying Causes: Warm compresses, MGD management, and visual ergonomics (20-20-20 rule).\n• Topical Anti-inflammatory Medications: Cyclosporine, Lifitegrast, or short-term topical corticosteroids.\n• Punctal plugs to block tear drainage and retain natural tears on the ocular surface."
   ]
  },
  "n": [
   "Dry eye disease",
   "جفاف العين (Dry Eye)"
  ]
 },
 "keratoconus": {
  "full": {
   "ov": "A progressive, non-inflammatory ectatic corneal disease in which weakened stromal collagen cross-links cause gradual thinning of the cornea (typically central or inferotemporal) and forward conical protrusion, inducing severe irregular astigmatism and progressive myopia.",
   "ca": [
    "Genetic predisposition (typically presenting in adolescence or early twenties and progressing into the thirties).\n• Chronic, vigorous eye rubbing, which is the strongest mechanical risk factor for disease progression.\n• Strong association with chronic ocular allergy (Vernal Keratoconjunctivitis) and certain connective tissue or genetic disorders."
   ],
   "pr": [
    "Progressive, rapid decline in visual acuity requiring frequent spectacle prescription updates without achieving crisp vision.\n• Halos, glare, starbursts, and monocular ghosting or multiple images (Monocular Polyopia), especially at night.\n• Heightened light sensitivity and chronic ocular irritation."
   ],
   "vi": "Complex optical distortion (irregular astigmatism): letters and point light sources appear smeared, stretched, or duplicated with overlapping ghost images and radiating starburst streaks that standard glasses cannot fully correct.",
   "dx": [],
   "mg": [
    "Halting Progression: Corneal Collagen Cross-Linking (CXL) using riboflavin (Vitamin B2) and UV-A light to strengthen stromal collagen fibers.\n• Visual Rehabilitation: Glasses in very early stages, transitioning to Rigid Gas Permeable (RGP), hybrid, or Scleral contact lenses to vault over the irregular cornea.\n• Intracorneal ring segments (Intacs) to flatten the cone, or corneal transplantation (Keratoplasty) in advanced scarred stages."
   ]
  },
  "n": [
   "Keratoconus",
   "القرنية المخروطية (Keratoconus)"
  ]
 },
 "clare": {
  "full": {
   "ov": "An acute, sterile (non-infectious) inflammatory reaction of the cornea and conjunctiva triggered by bacterial endotoxins trapped beneath a contact lens—most commonly during overnight wear—resulting in conjunctival vasodilation and peripheral subepithelial corneal infiltrates without an overlying epithelial defect.",
   "ca": [
    "Sleeping in contact lenses (extended/overnight wear), which induces corneal hypoxia and halts post-lens tear exchange.\n• Tight-fitting or poorly moving contact lenses that trap metabolic debris and bacterial toxins.\n• Colonization of the lens surface or storage case by Gram-negative bacteria (e.g., Pseudomonas aeruginosa, Haemophilus influenzae)."
   ],
   "pr": [
    "Waking up from sleep with sudden, severe ocular pain, burning, and marked redness (typically unilateral).\n• Profuse tearing, intense photophobia, and involuntary eyelid spasm (blepharospasm).\n• Complete inability to tolerate contact lens wear."
   ],
   "vi": "Central visual acuity usually remains intact because corneal infiltrates are peripheral, but the patient experiences mild haziness from excessive tearing alongside severe light sensitivity and painful glare.",
   "dx": [],
   "mg": [
    "Immediate discontinuation of contact lens wear until complete resolution, with slit-lamp examination to rule out infectious microbial keratitis.\n• Preservative-free lubricating drops to soothe the ocular surface.\n• Prophylactic topical antibiotics and occasionally a mild topical steroid under close supervision once epithelial integrity is confirmed.\n• Refitting with higher oxygen-transmissible lenses, strict avoidance of overnight wear, and replacing lenses and cases."
   ]
  },
  "n": [
   "Contact lens red eye (CLARE)",
   "احمرار العين الحاد بسبب العدسات (CLARE)"
  ]
 },
 "cataract": {
  "full": {
   "ov": "Progressive opacification of the normally transparent crystalline lens caused by protein aggregation and hydration changes within lens fibers. Subtypes include Nuclear (central yellowing and hardening), Cortical (spoke-like peripheral opacities), and Posterior Subcapsular (PSC, plaque-like opacity near the visual axis causing severe glare).",
   "ca": [
    "Natural aging (the most common cause due to cumulative oxidative stress on lens proteins).\n• Chronic ultraviolet (UV) radiation exposure and smoking.\n• Systemic diabetes mellitus or prolonged systemic/topical corticosteroid use (strongly linked to PSC cataracts).\n• Ocular trauma, uveitis, or congenital factors."
   ],
   "pr": [
    "Painless, gradual clouding or blurring of vision (like looking through a foggy or dusty window).\n• Faded, yellowed colors and reduced contrast sensitivity.\n• Severe glare and halos around headlights at night, making night driving difficult.\n• Temporary improvement in near vision ('Second Sight') in nuclear cataracts due to increased lens refractive index."
   ],
   "vi": "Images look washed out, hazy, and dimmed as if viewed through a yellowish foggy film, with intense light scatter (glare) and markedly reduced contrast in both dim and very bright lighting.",
   "dx": [],
   "mg": [
    "Early Stages: Updating spectacle prescriptions, increasing reading illumination, and wearing anti-glare sunglasses.\n• Definitive Surgical Treatment (when cataracts impair daily activities): Phacoemulsification ultrasound extraction of the cloudy lens followed by implantation of a clear Intraocular Lens (IOL)."
   ]
  }
 },
 "glaucoma": {
  "full": {
   "ov": "A chronic, progressive optic neuropathy characterized by gradual apoptosis of retinal ganglion cells and optic disc cupping. It is typically associated with impaired aqueous humor outflow through the trabecular meshwork and elevated intraocular pressure (IOP), despite an anatomically open anterior chamber angle.",
   "ca": [
    "Increased resistance to aqueous humor outflow within the trabecular meshwork raising IOP beyond the optic nerve head's tolerance.\n• Key Risk Factors: Age over 40–60 years, positive family history of glaucoma, African ancestry, high myopia, thin central corneal thickness (CCT), and diabetes."
   ],
   "pr": [
    "Known as the 'Silent Thief of Sight' because it is completely painless and asymptomatic in early-to-moderate stages.\n• Gradual, unnoticed loss of peripheral visual field, classically starting as arcuate scotomas.\n• Advanced stages: severe constriction of the visual field ('Tunnel Vision') followed by central vision loss if untreated."
   ],
   "vi": "Initially, vision appears completely normal because the brain fills in peripheral blind spots. As nerve fiber loss progresses, peripheral surroundings fade away until the patient sees as if looking through a narrow tube (Tunnel Vision), with central sharpness preserved until late stages.",
   "dx": [],
   "mg": [
    "Primary goal is lowering IOP to halt further optic nerve damage (existing vision loss is irreversible):\n• Topical IOP-lowering eye drops: Prostaglandin analogs (Latanoprost), beta-blockers (Timolol), carbonic anhydrase inhibitors, or alpha-agonists.\n• Laser Therapy: Selective Laser Trabeculoplasty (SLT) to enhance aqueous drainage.\n• Surgery: Trabeculectomy or glaucoma drainage implants (tube shunts) for refractory cases."
   ]
  }
 },
 "macular": {
  "full": {
   "ov": "Degenerative deterioration of the macula, the central retina responsible for sharp straight-ahead vision. It presents as Dry AMD (accumulation of yellow subretinal deposits called drusen and retinal pigment epithelium atrophy) or Wet/Neovascular AMD (abnormal choroidal neovascularization leaking fluid and blood under the macula).",
   "ca": [
    "Advancing age (the leading cause of central vision loss in adults over 55–60 years).\n• Cigarette smoking (doubles to triples disease risk).\n• Genetic susceptibility, cumulative UV/blue light exposure, hypertension, obesity, and low dietary antioxidant intake."
   ],
   "pr": [
    "Blurred, gray, or dark blind spot in the center of the visual field (Central Scotoma).\n• Distortion of straight lines appearing wavy or bent (Metamorphopsia), such as door frames or lines of text.\n• Severe difficulty reading, recognizing faces, and driving, while peripheral navigation vision remains intact."
   ],
   "vi": "Peripheral surroundings remain clear, but a blurry or dark smudge sits directly in the center of vision—obscuring faces or words being read—while straight edges appear noticeably warped and wavy.",
   "dx": [],
   "mg": [
    "Dry AMD: No cure reverses tissue atrophy, but AREDS2 antioxidant/mineral supplements (Vitamins C & E, zinc, copper, lutein, zeaxanthin) slow intermediate progression; complement inhibitors are used for select geographic atrophy cases.\n• Wet AMD: Intravitreal Anti-VEGF injections (Ranibizumab, Aflibercept, Faricimab) to halt neovascular leakage and preserve vision.\n• Low vision rehabilitation using optical and electronic magnifiers."
   ]
  }
 },
 "opticneuritis": {
  "full": {
   "ov": "Acute inflammatory demyelination of the optic nerve fibers, disrupting action potential conduction from the retina to the visual cortex. It is strongly associated with Multiple Sclerosis (MS) and other autoimmune demyelinating disorders.",
   "ca": [
    "Autoimmune demyelinating diseases, predominantly Multiple Sclerosis (MS) or Neuromyelitis Optica (NMO).\n• Post-viral or bacterial infections (measles, mumps, Lyme disease, severe sinusitis).\n• Idiopathic cases with no identifiable systemic trigger."
   ],
   "pr": [
    "Acute, rapid monocular vision loss progressing over hours to a few days.\n• Retrobulbar eye pain that characteristically worsens with eye movement.\n• Marked loss of color saturation, especially red objects appearing washed-out or pinkish (Red Desaturation).\n• Relative Afferent Pupillary Defect (RAPD) and a central visual field scotoma."
   ],
   "vi": "Vision in the affected eye appears dimmed and centrally washed-out as if brightness were turned down, with faded colors (especially reds) and temporary worsening of blur during exercise or elevated body temperature (Uhthoff's phenomenon).",
   "dx": [],
   "mg": [
    "High-dose intravenous corticosteroids (IV Methylprednisolone) to accelerate visual recovery and reduce acute nerve inflammation, followed by an oral steroid taper.\n• Brain and orbital MRI to evaluate demyelinating white-matter lesions and initiate disease-modifying MS therapy when indicated.\n• Regular follow-up of visual acuity, color vision, and visual fields."
   ]
  },
  "n": [
   "Optic neuritis",
   "التهاب العصب البصري (Optic Neuritis)"
  ]
 }
};
Object.keys(HAD).forEach(k=>{
  const h=HAD[k];
  if(!EN[k]){EN[k]={n:h.n[0],cause:'',sym:'',see:''};AR[k]={n:h.n[1],cause:'',sym:'',see:''};}
  EN[k].full=h.full;AR[k].full=FULL_AR[k]||h.full;
});
UI.en.vi='How Vision Looks';UI.ar.vi='كيف تبدو الرؤية';


// Rahaf's 10 conditions (updated Top 10 Eye Conditions PDF). Replaces the earlier text; adds Important note + sources.
// Arabic falls back to English until the new text is translated.
const RAH={
 "dr": {
  "ov": "Diabetic retinopathy is damage to the small blood vessels in the retina caused by diabetes. In some patients, fluid leaks into the macula—the area responsible for detailed central vision—causing diabetic macular edema (DME).",
  "ca": "Caused by chronic high blood sugar levels damaging the tiny blood vessels (capillaries) of the retina, leading to microaneurysms, fluid leakage, or abnormal new blood vessel growth. Longer duration of diabetes, poor glycemic control (high HbA1c), high blood pressure, abnormal blood lipid levels, and pregnancy increase risk.",
  "pr": "Early disease may cause no noticeable symptoms. Later symptoms can include blurred or fluctuating vision, floaters, dark spots, difficulty reading, and reduced central vision when the macula is affected.",
  "dx": "A comprehensive dilated eye examination is essential. Retinal photography and optical coherence tomography (OCT) help document retinal changes and macular swelling. Fluorescein angiography may be used when further assessment of retinal blood flow is needed.",
  "mg": "Management includes good control of blood glucose, blood pressure, and cholesterol, together with scheduled retinal examinations. Depending on severity, treatment may include intravitreal anti-VEGF injections, laser treatment, or vitrectomy in selected cases. Treatment is individualized by an eye specialist.",
  "imp": "People with diabetes need regular retinal screening even when vision seems normal. Sudden changes in vision, a sudden increase in floaters, or a dark area in vision require urgent assessment.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Diabetic Retinopathy & EyeWiki — Diabetic Retinopathy (https://www.aao.org/eye-health/diseases/what-is-diabetic-retinopathy);",
   "National Eye Institute (NEI), “Diabetic Retinopathy” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
  ]
 },
 "ntg": {
  "ov": "Normal-tension glaucoma is a form of glaucoma in which the optic nerve becomes progressively damaged even though measured intraocular pressure (IOP) is within the statistically normal range. A normal pressure reading does not rule out glaucoma.",
  "ca": "Caused by progressive degeneration of retinal ganglion cells and optic nerve fibers despite intraocular pressure (IOP) remaining within the statistically normal range (≤21 mmHg). The exact mechanism is multifactorial, involving vascular dysregulation, reduced optic nerve head blood flow, structural susceptibility of the lamina cribrosa, family history, and nocturnal hypotension.",
  "pr": "The condition is usually painless and may have no early symptoms. As damage progresses, peripheral (side) vision may gradually become reduced. Central vision is often affected later.",
  "dx": "Assessment may include IOP measurement, optic nerve examination and imaging, OCT of the retinal nerve fiber layer, and visual-field testing. Repeated measurements and follow-up help identify progression.",
  "mg": "The aim is to slow or prevent further optic nerve damage. An ophthalmologist may recommend pressure-lowering eye drops, laser treatment, or surgery in selected cases—even when the starting IOP is not high. Long-term monitoring is important.",
  "imp": "Do not rely on symptoms or a single pressure measurement. Keep scheduled glaucoma reviews and seek prompt assessment for any new or sudden visual change.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Primary Open-Angle Glaucoma & EyeWiki — Normal-Tension Glaucoma (https://www.aao.org/eye-health/diseases/what-is-glaucoma);",
   "National Eye Institute (NEI), “Glaucoma” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 10: Glaucoma; AAO Basic and Clinical Science Course (BCSC), Section 10: Glaucoma."
  ]
 },
 "amblyopia": {
  "ov": "Amblyopia is reduced vision caused by abnormal visual development during childhood. The brain does not develop normal visual processing for one eye, or sometimes both eyes. It is not simply a refractive error.",
  "ca": "Caused by interrupted or abnormal visual stimulation during the critical period of early childhood brain development, leading the brain to favor one eye over the other. Primary causes include strabismus (misaligned eyes), anisometropia (a significant difference in refractive error between the two eyes), and visual deprivation (such as congenital cataract or severe ptosis).",
  "pr": "A child may not recognize that vision is reduced. Possible signs include squinting, closing one eye, head tilting, poor depth perception, or a noticeable difference in vision between the eyes.",
  "dx": "An eye-care professional checks visual acuity in each eye separately, assesses eye alignment and refractive error, and examines the eyes to identify any structural cause.",
  "mg": "Treatment addresses the underlying cause, such as glasses or treatment of cataract or strabismus when indicated. Patching the stronger eye or prescribed atropine drops may encourage use of the weaker eye. Treatment must be planned and monitored by an eye-care professional.",
  "imp": "Early detection matters because treatment is generally more effective during childhood. Children should have age-appropriate vision screening, even if they do not report a problem.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Amblyopia & EyeWiki — Amblyopia (https://www.aao.org/eye-health/diseases/amblyopia-lazy-eye);",
   "National Eye Institute (NEI), “Amblyopia (Lazy Eye)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 18: Strabismus; AAO Basic and Clinical Science Course (BCSC), Section 6: Pediatric Ophthalmology and Strabismus."
  ]
 },
 "allergic": {
  "ov": "Allergic conjunctivitis is inflammation of the conjunctiva—the thin membrane covering the white of the eye and the inside of the eyelids—caused by an allergic reaction to substances such as pollen, dust mites, or animal dander.",
  "ca": "Caused by an IgE-mediated (Type I) hypersensitivity immune reaction when airborne or environmental allergens—such as pollen, dust mites, mold spores, or pet dander— contact the ocular surface, triggering mast cell degranulation and histamine release. Personal or family history of atopy (allergic rhinitis, asthma, or eczema) increases risk. It is not contagious.",
  "pr": "Itching is the characteristic symptom. Other symptoms may include redness, watery eyes, burning, and eyelid swelling. Both eyes are commonly affected.",
  "dx": "Diagnosis is based on the history and eye examination. The clinician considers exposure patterns and distinguishes allergy from viral or bacterial conjunctivitis and other causes of red eye.",
  "mg": "Avoiding known triggers and not rubbing the eyes may help. Cool compresses and artificial tears can provide relief. A clinician may recommend anti-allergy eye drops. Steroid eye drops should only be used under specialist supervision.",
  "imp": "Significant pain, marked light sensitivity, reduced vision, or an unusual one-sided red eye is not typical of simple allergy and should be assessed promptly.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Conjunctivitis & EyeWiki — Allergic Conjunctivitis (https://www.aao.org/eye-health/diseases/allergies);",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Allergic Conjunctivitis (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 5: Conjunctiva; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
  ]
 },
 "foreign": {
  "ov": "A corneal foreign body is a particle—such as dust, metal, or plant material —that becomes lodged on or in the cornea, the clear front surface of the eye.",
  "ca": "Caused by external particulate matter—such as metal shavings, wood splinters, sand, glass, or plant material—striking and adhering to or embedding within the corneal epithelium or stroma. High-risk activities include grinding, drilling, hammering, yard work, sports, and windy outdoor environments without protective eyewear.",
  "pr": "Symptoms may include a gritty or foreign-body sensation, pain, tearing, redness, light sensitivity, difficulty keeping the eye open, and blurred vision.",
  "dx": "An eye professional examines the eye using a slit lamp and may apply fluorescein dye to identify a corneal abrasion. The depth and location of the particle must be assessed, and a penetrating injury must be excluded.",
  "mg": "Management depends on the particle’s location and depth. A trained clinician may remove a superficial particle and assess for abrasion or infection. Follow-up and prescribed treatment depend on the injury. Do not attempt to remove an embedded object yourself.",
  "imp": "High-speed injuries, an embedded object, severe pain, or reduced vision require emergency assessment. Do not rub or press on the eye.",
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Corneal Foreign Body & Ocular Trauma Guidelines (https://www.aao.org/eye-health/tips-prevention/injuries);",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Corneal or Conjunctival Foreign Body (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 21: Trauma; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
  ]
 },
 "hzo": {
  "ov": "Herpes zoster ophthalmicus occurs when the varicella-zoster virus reactivates in the ophthalmic division of the trigeminal nerve. It can affect the skin around the eye and ocular structures, including the cornea and uvea.",
  "ca": "Caused by reactivation of latent varicella-zoster virus (VZV)—the virus responsible for chickenpox—within the ophthalmic division (V1) of the trigeminal cranial nerve. Advancing age (especially over 50), immunosuppression, physical or emotional stress, and chronic systemic illness increase the risk of viral reactivation.",
  "pr": "Symptoms may include a painful, one-sided blistering rash on the forehead or around the eye, burning or sensitivity, red eye, tearing, light sensitivity, and blurred vision if the eye is involved.",
  "dx": "Diagnosis is usually based on the characteristic rash distribution and clinical examination. An eye examination is needed to assess the cornea and other ocular structures; additional tests may be considered when the presentation is atypical.",
  "mg": "Prompt medical assessment is important. Oral antiviral medication is commonly used, ideally early in the illness. An ophthalmologist may prescribe additional treatment depending on ocular involvement. Steroid eye drops must not be used without specialist direction and monitoring.",
  "imp": "A painful rash near the eye or on the forehead, especially with eye symptoms, needs urgent same-day medical assessment because complications can threaten vision.",
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Herpes Zoster Ophthalmicus (https://www.aao.org/eye-health/diseases/herpes-zoster-ophthalmicus);",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Herpes Zoster Ophthalmicus (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 6: Cornea; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
  ]
 },
 "rao": {
  "ov": "Retinal artery occlusion occurs when blood flow through an artery supplying the retina is blocked or severely reduced. Acute retinal artery occlusion is an eye and vascular emergency and may be associated with stroke risk.",
  "ca": "Caused by acute obstruction of the central or branch retinal artery, most commonly due to a cholesterol, platelet-fibrin, or calcific embolus originating from atherosclerotic carotid arteries or the heart, or less commonly due to thrombosis or giant cell arteritis (vasculitis). Major risk factors include hypertension, carotid artery disease, diabetes, hyperlipidemia, smoking, and cardiac arrhythmias.",
  "pr": "The classic presentation is sudden, painless loss of vision in one eye. Vision loss may be complete or affect part of the visual field.",
  "dx": "Urgent assessment includes visual acuity, pupil examination, and a dilated retinal examination. OCT or retinal imaging may support diagnosis. A parallel medical and stroke evaluation is needed to investigate the cause and associated vascular risks.",
  "mg": "The person should be referred immediately to an emergency department or stroke center. The treating team determines the appropriate investigations and management. There is no safe home treatment for a suspected retinal artery blockage.",
  "imp": "Sudden loss of vision in one eye is an emergency, even when there is no pain. Do not wait for a routine appointment or drive yourself to care.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Retinal and Ophthalmic Artery Occlusions (https://www.aao.org/education/preferred-practice-pattern/retinal-ophthalmic-artery-occlusions-ppp);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease;",
   "AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
  ]
 },
 "pvd": {
  "ov": "Posterior vitreous detachment occurs when the vitreous gel—the substance filling the eye—separates from the retina at the back of the eye. It is common with aging and is often uncomplicated, but it can sometimes be associated with a retinal tear.",
  "ca": "Caused by natural age-related liquefaction (synchysis) and collapse (syneresis) of the vitreous gel, which weakens vitreoretinal adhesions and causes the posterior vitreous cortex to separate from the internal limiting membrane of the retina. Risk increases with age (typically over 50), axial myopia (nearsightedness), previous intraocular surgery (such as cataract surgery), ocular inflammation, or eye trauma.",
  "pr": "Typical symptoms include floaters (spots, specks, or cobweb-like shapes) and brief flashes of light, often in peripheral vision. Some people have no symptoms.",
  "dx": "New flashes or floaters require a dilated retinal examination to rule out a retinal tear or detachment. OCT or ocular ultrasound may be used when clinically indicated.",
  "mg": "If no retinal tear or other complication is found, treatment may not be needed, but follow- up should follow the clinician’s advice. A retinal tear may require laser or cryotherapy; retinal detachment may require surgery.",
  "imp": "A sudden increase in floaters, new flashes, a curtain or shadow in the field of vision, or reduced vision requires urgent same-day eye assessment.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (https://www.aao.org/eye-health/diseases/what-is-posterior-vitreous-detachment);",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Posterior Vitreous Detachment (https://aci.health.nsw.gov.au/__data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 16: Retinal Detachment; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
  ]
 },
 "papilledema": {
  "ov": "Papilledema is swelling of the optic disc specifically caused by raised pressure inside the skull (intracranial pressure). It is a clinical sign rather than a diagnosis by itself and may indicate a serious underlying condition.",
  "ca": "Caused by elevated intracranial pressure (ICP) transmitted along the optic nerve sheath, which impairs axoplasmic transport in optic nerve head axons and leads to optic disc swelling. Underlying causes include intracranial mass lesions (tumors, hemorrhage, abscess), idiopathic intracranial hypertension (IIH), cerebral venous sinus thrombosis, meningitis, and obstructed cerebrospinal fluid (CSF) outflow.",
  "pr": "There may be no early visual symptoms. Possible symptoms include headache, brief episodes of dimming or loss of vision, double vision, nausea, vomiting, or pulsatile tinnitus.",
  "dx": "Assessment includes optic-disc examination, visual-field testing, OCT, and blood-pressure measurement. Brain imaging and venous imaging are often required. A lumbar puncture may be considered by the medical team after imaging when appropriate.",
  "mg": "Treatment depends on the underlying cause and may involve ophthalmology, neurology, and emergency services. The cause of raised intracranial pressure must be identified; treating the eye finding alone is not sufficient.",
  "imp": "Suspected papilledema requires urgent medical evaluation, especially with a new severe headache, vomiting, repeated visual disturbances, or neurological symptoms.",
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Papilledema (https://www.aao.org/eye-health/diseases/what-is-papilledema);",
   "Merck Manual Professional Edition, “Papilledema” (https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/papilledema);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 19: Neuro-ophthalmology; AAO Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology."
  ]
 },
 "hyperopia": {
  "ov": "Hyperopia is a refractive error in which light focuses behind the retina rather than directly on it. Near objects may be difficult to see clearly; distance vision may be clearer, depending on the degree of hyperopia and the eye’s ability to accommodate.",
  "ca": "Caused by an optical mismatch in which the eye’s axial length is shorter than average or the focusing power of the cornea and crystalline lens is too flat, causing parallel light rays to focus behind the retina rather than directly on it. It is commonly inherited (family history) and present from birth.",
  "pr": "Possible symptoms include blurred near vision, eye strain, headaches after close work, and a tendency to hold reading material farther away. Mild hyperopia may cause no symptoms.",
  "dx": "A comprehensive eye examination includes visual-acuity testing and refraction. In children, the clinician may use dilating drops to relax accommodation and obtain an accurate measurement.",
  "mg": "Glasses or contact lenses can correct hyperopia. Refractive surgery may be considered for selected adults after a full assessment, but it is not suitable for everyone.",
  "imp": "Significant hyperopia in children may be associated with strabismus or amblyopia. Early childhood vision assessment is important; an app cannot determine a reliable glasses prescription.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/eye-health/diseases/hyperopia-farsightedness);",
   "National Eye Institute (NEI), “Farsightedness (Hyperopia)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia);",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 22: Optics and Refraction; AAO Basic and Clinical Science Course (BCSC), Section 3: Clinical Optics and Vision Rehabilitation."
  ]
 }
};
Object.keys(RAH).forEach(k=>{EN[k].full=RAH[k];AR[k].full=FULL_AR[k]||RAH[k];});
UI.en.imp='Important for the app';UI.ar.imp='مهم للتطبيق';UI.en.src='Educational sources & references';UI.ar.src='المصادر والمراجع';
