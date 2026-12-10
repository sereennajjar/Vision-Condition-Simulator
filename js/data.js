const EN = {
  normal:{n:'Normal vision',cause:'A healthy eye focuses light sharply on the retina, and the brain combines both eyes into a clear, colorful picture.',sym:'Sharp detail, full field of view and accurate color.',see:'Have an eye exam every 1–2 years, even if your vision feels fine.'},
  myopia:{n:'Myopia (short-sightedness)',cause:'The eye is too long, or the cornea is too curved, so light focuses in front of the retina. Linked to genetics and heavy near work.',sym:'Distant objects look blurry while near objects stay clear. Squinting and headaches are common.',see:'If you need to squint to see the board or read signs, or your vision keeps changing. Glasses or lenses correct myopia.'},
  cataract:{n:'Cataract',cause:'The natural lens becomes cloudy, usually with age, but also from diabetes, steroids, injury, or UV exposure.',sym:'Cloudy, hazy, or yellowed vision, faded colors, glare around lights, and poor night vision.',see:'As soon as vision becomes cloudy or glare affects daily life. Surgery to replace the lens is very effective.'},
  glaucoma:{n:'Glaucoma',cause:'Damage to the optic nerve, often linked to high eye pressure. Peripheral vision is lost first.',sym:'Tunnel vision as side vision slowly disappears. Early stages usually have no symptoms, which is why it is called the silent thief of sight.',see:'Regular eye exams are key, especially with a family history, diabetes, or age over 40. Sudden eye pain with halos and nausea is an emergency.'},
  macular:{n:'Macular degeneration (AMD)',cause:'Damage to the macula, the central part of the retina, mostly age related. Risk is higher with smoking and family history.',sym:'A dark or blurry spot in the center of vision, with wavy lines. Side vision stays normal, but reading and faces become hard.',see:'As soon as you notice central blur or wavy lines. Early treatment can slow some types.'},
  protan:{n:'Red-green color blindness (protan)',cause:'Missing or faulty red-sensitive cones. It is inherited and mostly affects males.',sym:'Reds look darker and dull, and red and green are easily confused.',see:'A color vision test is worth doing before choosing careers that depend on color. There is no cure, but special lenses and apps can help.'},
  deutan:{n:'Red-green color blindness (deutan)',cause:'Missing or faulty green-sensitive cones. It is the most common form and is inherited.',sym:'Greens look beige or brownish, and reds, greens and browns blur together.',see:'If you notice trouble telling colors apart, ask for a color vision test. There is no cure, but tools can help.'},
  tritan:{n:'Blue-yellow color blindness (tritan)',cause:'Missing or faulty blue-sensitive cones. It is rare. It can be inherited, or acquired from disease, medication, or aging.',sym:'Blues and greens are confused, and yellows and pinks look washed out.',see:'If color vision changes suddenly, since acquired changes can signal another eye or health problem.'},
  dr:{n:'Diabetic retinopathy',cause:'High blood sugar damages the tiny blood vessels in the retina. Fluid can leak into the macula and cause swelling (diabetic macular edema).',sym:'Early on there may be no symptoms. Later: blurred or fluctuating vision, floaters, dark spots and trouble reading.',see:'People with diabetes need regular retinal screening even when vision seems normal. See a doctor urgently for sudden vision changes, a sudden rise in floaters, or a dark area in your vision.'},
  amblyopia:{n:'Amblyopia (lazy eye)',cause:'During childhood the brain does not develop normal vision for one eye, often because of a squint, a big difference in prescription between the eyes, or something blocking vision such as a congenital cataract.',sym:'Reduced vision in one eye, poor depth perception, squinting, closing one eye or tilting the head. A child often does not realize anything is wrong. This simulation blurs one half of the view to show a weaker eye.',see:'Children should have vision screening even if they say they see fine. Treatment (glasses, patching or drops) works best in childhood.'},
  allergic:{n:'Allergic conjunctivitis',cause:'An allergic reaction of the eye surface to pollen, dust mites, mold or pet dander. It is not contagious and is common in people with asthma, eczema or hay fever.',sym:'Itching is the typical sign, along with redness, watery eyes, burning and puffy eyelids, usually in both eyes.',see:'Strong pain, marked light sensitivity, reduced vision, or a red eye on one side only is not typical of allergy and needs prompt assessment. Avoid rubbing your eyes.'},
  foreign:{n:'Corneal foreign body',cause:'A particle such as dust, metal, sand or plant material gets stuck on or in the clear front surface of the eye. Common with grinding, drilling, yard work, or windy weather without eye protection.',sym:'Gritty feeling, pain, tearing, redness, light sensitivity and blurred vision.',see:'Do not rub the eye or try to remove an embedded object yourself. High-speed injuries, severe pain or reduced vision are emergencies.'},
  hzo:{n:'Herpes zoster ophthalmicus',cause:'The chickenpox virus reactivates in the nerve that supplies the forehead and eye. More common after 50 or with a weak immune system.',sym:'A painful one-sided blistering rash on the forehead or around the eye, red and watery eye, light sensitivity and blurred vision.',see:'A painful rash near the eye needs urgent same-day medical care because it can threaten vision. Do not use steroid drops without specialist advice.'},
  rao:{n:'Retinal artery occlusion',cause:'A blockage in an artery that feeds the retina, usually a clot or cholesterol particle from the neck arteries or the heart. Linked to high blood pressure, diabetes, smoking and stroke risk.',sym:'Sudden, painless loss of vision in one eye, complete or in part of the visual field.',see:'This is an emergency, like a stroke. Go to the emergency department immediately and do not drive yourself.'},
  pvd:{n:'Posterior vitreous detachment',cause:'The gel inside the eye separates from the retina, usually with age. More common after 50, with high myopia, or after eye surgery or injury.',sym:'Floaters (spots, specks, cobwebs) and brief flashes of light, mostly at the sides. Some people have no symptoms.',see:'A sudden increase in floaters, new flashes, or a curtain or shadow in your vision needs a same-day eye exam, since it can mean a retinal tear.'},
  papilledema:{n:'Papilledema',cause:'Swelling of the optic disc caused by raised pressure inside the skull. It is a sign of another problem, such as a tumor, bleeding, infection or idiopathic intracranial hypertension.',sym:'Often no early visual symptoms. Headache, brief dimming or loss of vision, double vision, nausea and vomiting.',see:'Needs urgent medical evaluation, especially with a new severe headache, vomiting or repeated visual disturbances. Treating only the eye is not sufficient.'},
  hyperopia:{n:'Farsightedness (hyperopia)',cause:'Light focuses behind the retina because the eye is shorter than average or the cornea and lens are too flat. Often inherited and present from birth.',sym:'Near objects look blurry while distance is often clearer, with eye strain and headaches after close work. This simulation blurs the near (lower) part of the scene.',see:'If reading is tiring or you get headaches. In children, significant hyperopia can lead to a squint or lazy eye, so early checks matter. An app cannot give you a prescription.'}
};

const AR = {
  normal:{n:'نظر طبيعي',cause:'العين السليمة تركّز الضوء بدقة على الشبكية، والدماغ يدمج صورة العينين في صورة واضحة وملوّنة.',sym:'تفاصيل حادّة، مجال رؤية كامل، وألوان دقيقة.',see:'افحص نظرك كل سنة أو سنتين حتى لو شايف كويس.'},
  myopia:{n:'قصر النظر (Myopia)',cause:'العين أطول من الطبيعي أو القرنية أكثر تحدّباً، فيتركّز الضوء أمام الشبكية. للوراثة والعمل القريب الطويل دور.',sym:'الأشياء البعيدة تبدو ضبابية والقريبة واضحة. التحويش بالعين والصداع شائعان.',see:'إذا بتحوّش لتشوف السبورة أو اللافتات، أو نظرك بتغيّر باستمرار. النظارات أو العدسات تصحّح الحالة.'},
  cataract:{n:'السادّ / المياه البيضاء (Cataract)',cause:'عدسة العين الطبيعية بتصير معتمة، غالباً مع العمر، وأحياناً بسبب السكري أو الكورتيزون أو الإصابات أو الأشعة فوق البنفسجية.',sym:'رؤية غائمة أو مائلة للأصفر، باهتة الألوان، وهجٌ حول الأضواء، وضعف الرؤية ليلاً.',see:'عندما تؤثر الغشاوة على حياتك اليومية. جراحة استبدال العدسة فعّالة جداً.'},
  glaucoma:{n:'الزرق / الجلوكوما (Glaucoma)',cause:'تلف في العصب البصري غالباً مع ارتفاع ضغط العين. الرؤية الجانبية بتضيع أولاً.',sym:'رؤية نفقية مع اختفاء بطيء للرؤية المحيطية. غالباً بلا أعراض في البداية، ولهذا يسمّونه «سارق البصر الصامت».',see:'الفحص الدوري مهم، خاصة مع تاريخ عائلي أو سكري أو عمر فوق الأربعين. ألم مفاجئ بالعين مع هالات وغثيان يحتاج طوارئ.'},
  macular:{n:'التنكس البقعي (AMD)',cause:'تلف في البقعة الصفراء، مركز الشبكية، غالباً مع التقدم بالعمر. التدخين والوراثة يزيدان الخطر.',sym:'بقعة معتمة أو ضبابية في مركز الرؤية مع خطوط متموجة. الرؤية الجانبية سليمة لكن القراءة والوجوه صعبة.',see:'فور ملاحظة ضبابية مركزية أو خطوط متموجة. العلاج المبكر يبطّئ بعض الأنواع.'},
  protan:{n:'عمى الألوان الأحمر-الأخضر (Protan)',cause:'نقص أو خلل في المخاريط الحساسة للأحمر. وراثي ويصيب الذكور أكثر.',sym:'الأحمر يبدو داكناً وباهتاً، ويسهل الخلط بين الأحمر والأخضر.',see:'يُفضّل فحص الألوان قبل اختيار مهن تعتمد عليها. لا علاج، لكن هناك عدسات وتطبيقات مساعدة.'},
  deutan:{n:'عمى الألوان الأحمر-الأخضر (Deutan)',cause:'نقص أو خلل في المخاريط الحساسة للأخضر. أشيع أنواع عمى الألوان وراثي.',sym:'الأخضر يبدو بيجاً أو بنياً، وتتداخل الأحمر والأخضر والبني.',see:'إذا لاحظت صعوبة بالتمييز بين الألوان اطلب فحص رؤية الألوان. لا علاج لكن توجد وسائل مساعدة.'},
  tritan:{n:'عمى الألوان الأزرق-الأصفر (Tritan)',cause:'نقص أو خلل في المخاريط الحساسة للأزرق. نادر، وقد يكون وراثياً أو مكتسباً بسبب مرض أو دواء أو العمر.',sym:'يختلط الأزرق بالأخضر، ويبدو الأصفر والوردي باهتين.',see:'إذا تغيّرت رؤية الألوان فجأة، فقد يدل ذلك على مشكلة بالعين أو الصحة العامة.'},
  dr:{n:'اعتلال الشبكية السكري (Diabetic Retinopathy)',cause:'ارتفاع السكر بالدم بيتلف الأوعية الدموية الدقيقة بالشبكية، وممكن يتسرب سائل للبقعة الصفراء ويسبب تورم (وذمة البقعة السكرية).',sym:'بالبداية غالباً بدون أعراض. بعدين: رؤية ضبابية أو متقلبة، عوّامات، بقع داكنة وصعوبة بالقراءة.',see:'مريض السكري لازم يفحص الشبكية بانتظام حتى لو نظره بيبدو طبيعي. راجع الطبيب فوراً عند تغيّر مفاجئ بالنظر أو زيادة مفاجئة بالعوّامات أو منطقة معتمة بالرؤية.'},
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

const FULL_EN={
 "normal": {
  "ov": "Normal vision occurs when the optical components of the eye focus light sharply onto the retina and all three types of cone cells (red-, green-, and blue-sensitive) function properly, allowing the brain to perceive sharp detail, a full visual field, and accurate color.",
  "ca": [
   "Healthy ocular anatomy and clear optical media (cornea, lens, and vitreous) focusing light accurately on the retina",
   "Normal function of long-wavelength (L/red), medium-wavelength (M/green), and short-wavelength (S/blue) retinal cone photoreceptors (trichromacy)",
   "Healthy optic nerve and visual pathways transmitting signals to the visual cortex"
  ],
  "pr": [
   "Sharp visual acuity, full peripheral and central visual fields, and normal color discrimination",
   "Even when vision feels normal, silent or early eye conditions can develop without noticeable symptoms"
  ],
  "dx": [
   "Comprehensive eye examination including visual acuity testing, refraction, pupil and ocular motility checks, eye pressure (IOP) measurement, slit-lamp exam, and dilated retinal and optic nerve evaluation"
  ],
  "mg": [
   "Routine comprehensive eye exams as recommended by an eye-care professional (every 5–10 years for adults under 40 with no risk factors, every 1–2 years for older adults or as advised by your doctor, and regular screenings for children or people with risk factors such as diabetes)"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — Eye Exam and Vision Testing Basics (https://www.aao.org/eye-health/tips-prevention/eye-exams-101)"
  ]
 },
 "protan": {
  "ov": "Protan color vision deficiency is a form of red-green color deficiency caused by absent or altered long-wavelength (L) cone photoreceptors in the retina, which are primarily sensitive to red light.",
  "ca": [
   "Most commonly an inherited X-linked genetic condition (affecting males much more often than females)",
   "Can occasionally be acquired later in life due to retinal or optic nerve disease, trauma, or medications"
  ],
  "pr": [
   "Reds appear darker, dimmer, or more brownish/blackish, and reds, oranges, browns, and greens can be difficult to distinguish",
   "Usually does not reduce sharpness of vision (visual acuity) in congenital cases"
  ],
  "dx": [
   "Color vision testing (such as pseudoisochromatic plate tests or specialized color matching/anomaloscope and hue tests) performed by an eye-care professional"
  ],
  "mg": [
   "There is no cure for inherited protan color deficiency, though tinted lenses/glasses or digital tools may help some individuals in specific tasks",
   "Any sudden or new change in color vision should be evaluated promptly by an ophthalmologist"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
  ]
 },
 "deutan": {
  "ov": "Deutan color vision deficiency is a form of red-green color deficiency caused by absent or altered medium-wavelength (M) cone photoreceptors in the retina, which are primarily sensitive to green light.",
  "ca": [
   "Most commonly an inherited X-linked genetic condition (the most common form of inherited color deficiency, predominantly affecting males)",
   "Less commonly acquired later in life from retinal or optic nerve disorders or certain medications"
  ],
  "pr": [
   "Difficulty distinguishing between greens, reds, browns, and oranges, without the characteristic dimming of red light seen in protanopia",
   "Visual sharpness (acuity) is typically normal in inherited cases"
  ],
  "dx": [
   "Color vision testing by an optometrist or ophthalmologist to identify the type and severity of color deficiency"
  ],
  "mg": [
   "Inherited deutan deficiency has no cure, though specialized filters/lenses or assistive apps may assist in certain settings",
   "Seek prompt eye evaluation if color perception changes suddenly or affects one eye differently"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
  ]
 },
 "tritan": {
  "ov": "Tritan color vision deficiency is a blue-yellow color deficiency caused by absent or altered short-wavelength (S) cone photoreceptors in the retina, which are primarily sensitive to blue light.",
  "ca": [
   "Can be inherited (autosomal, affecting males and females equally, and much rarer than red-green deficiency)",
   "Can be acquired later in life due to eye disease, aging, systemic conditions, or certain medications"
  ],
  "pr": [
   "Difficulty telling blues from greens and yellows/oranges from lighter shades or pinks/purples, with yellows sometimes appearing pale or washed out",
   "Sudden changes in color vision can point to an underlying eye or health issue"
  ],
  "dx": [
   "Color vision testing along with a comprehensive eye examination by an eye-care specialist"
  ],
  "mg": [
   "Inherited tritan deficiency has no cure, though assistive tools may help with daily tasks",
   "Acquired tritan changes require prompt medical/ophthalmological assessment to address any underlying cause or medication effect"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Diabetic Retinopathy & EyeWiki — Diabetic Retinopathy (https://www.aao.org/eye-health/diseases/what-is-diabetic-retinopathy)",
   "National Eye Institute (NEI), “Diabetic Retinopathy” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Amblyopia & EyeWiki — Amblyopia (https://www.aao.org/eye-health/diseases/amblyopia-lazy-eye)",
   "National Eye Institute (NEI), “Amblyopia (Lazy Eye)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 18: Strabismus; AAO Basic and Clinical Science Course (BCSC), Section 6: Pediatric Ophthalmology and Strabismus."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Conjunctivitis & EyeWiki — Allergic Conjunctivitis (https://www.aao.org/eye-health/diseases/allergies)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Allergic Conjunctivitis (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 5: Conjunctiva; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Corneal Foreign Body & Ocular Trauma Guidelines (https://www.aao.org/eye-health/tips-prevention/injuries)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Corneal or Conjunctival Foreign Body (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 21: Trauma; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Herpes Zoster Ophthalmicus (https://www.aao.org/eye-health/diseases/herpes-zoster-ophthalmicus)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Herpes Zoster Ophthalmicus (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 6: Cornea; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Retinal and Ophthalmic Artery Occlusions (https://www.aao.org/education/preferred-practice-pattern/retinal-ophthalmic-artery-occlusions-ppp)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (https://www.aao.org/eye-health/diseases/what-is-posterior-vitreous-detachment)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Posterior Vitreous Detachment (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 16: Retinal Detachment; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
   "Headache, brief dimming or loss of vision, double vision",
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Papilledema (https://www.aao.org/eye-health/diseases/what-is-papilledema)",
   "Merck Manual Professional Edition — Papilledema (https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/papilledema)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 19: Neuro-ophthalmology; AAO Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology."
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
  ],
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/eye-health/diseases/hyperopia-farsightedness)",
   "National Eye Institute (NEI), “Farsightedness (Hyperopia)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 22: Optics and Refraction; AAO Basic and Clinical Science Course (BCSC), Section 3: Clinical Optics and Vision Rehabilitation."
  ]
 }
};

const FULL_AR={
 "normal": {
  "ov": "تحدث الرؤية الطبيعية عندما تركّز الأجزاء البصرية للعين الضوء بدقة على الشبكية وتعمل الأنواع الثلاثة من الخلايا المخروطية (الحساسة للأحمر والأخضر والأزرق) بشكل سليم، ما يتيح للدماغ إدراك التفاصيل الحادّة ومجال الرؤية الكامل والألوان بدقة.",
  "ca": [
   "سلامة تشريح العين وشفافية الأوساط البصرية (القرنية والعدسة والجسم الزجاجي) لتركيز الضوء على الشبكية",
   "الوظيفة الطبيعية للخلايا المخروطية الطويلة الموجة (الأحمر) والمتوسطة الموجة (الأخضر) والقصيرة الموجة (الأزرق) في الشبكية",
   "سلامة العصب البصري والمسارات البصرية الناقلة للإشارات إلى القشرة البصرية"
  ],
  "pr": [
   "حدة بصر واضحة، مجال رؤية مركزي ومحيطي كامل، وتمييز طبيعي للألوان",
   "حتى عندما تبدو الرؤية طبيعية، قد تبدأ بعض أمراض العين بصمت أو دون أعراض واضحة في مراحلها الأولى"
  ],
  "dx": [
   "فحص عين شامل يشمل اختبار حدة البصر، قياس الانكسار، فحص الحدقة وحركة العين، قياس ضغط العين، الفحص بالمصباح الشقي، وفحص الشبكية والعصب البصري بعد توسيع الحدقة"
  ],
  "mg": [
   "إجراء فحوصات عين دورية شاملة حسب توصية طبيب العيون (مثلاً كل 5 إلى 10 سنوات للبالغين تحت سن 40 عند عدم وجود عوامل خطر، وكل سنة إلى سنتين لكبار السن أو حسب إرشادات الطبيب، وفحوصات منتظمة للأطفال ولمن لديهم عوامل خطر مثل السكري)"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — Eye Exam and Vision Testing Basics (https://www.aao.org/eye-health/tips-prevention/eye-exams-101)"
  ]
 },
 "protan": {
  "ov": "نقص رؤية الألوان من نوع Protan هو أحد أشكال عمى الألوان الأحمر-الأخضر، وينتج عن غياب أو خلل في الخلايا المخروطية طويلة الموجة (L) في الشبكية المسؤولة أساساً عن تمييز الضوء الأحمر.",
  "ca": [
   "غالباً حالة وراثية مرتبطة بالكروموسوم X (وتصيب الذكور بنسبة أعلى بكثير من الإناث)",
   "قد يظهر أحياناً بشكل مكتسب لاحقاً بسبب أمراض الشبكية أو العصب البصري أو الإصابات أو بعض الأدوية"
  ],
  "pr": [
   "يبدو الأحمر أغمق أو باهتاً أو مائلاً للبني/الأسود، وقد يصعب التمييز بين الأحمر والبرتقالي والبني والأخضر",
   "لا يضعف حدة النظر (وضوح التفاصيل) في الحالات الوراثية عادةً"
  ],
  "dx": [
   "اختبارات فحص رؤية الألوان (مثل لوحات الألوان أو اختبارات التمييز والمنظار الطيفي) لدى أخصائي العيون"
  ],
  "mg": [
   "لا يوجد علاج شافٍ لعمى الألوان الوراثي، لكن قد تساعد بعض العدسات الملونة أو الأدوات الرقمية في مهام محددة",
   "أي تغيّر جديد أو مفاجئ في رؤية الألوان يستدعي مراجعة طبيب العيون فوراً"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
  ]
 },
 "deutan": {
  "ov": "نقص رؤية الألوان من نوع Deutan هو أحد أشكال عمى الألوان الأحمر-الأخضر، وينتج عن غياب أو خلل في الخلايا المخروطية متوسطة الموجة (M) في الشبكية المسؤولة أساساً عن تمييز الضوء الأخضر.",
  "ca": [
   "غالباً حالة وراثية مرتبطة بالكروموسوم X (وهي الأشيع بين أنواع عمى الألوان الوراثية وتصيب الذكور بشكل أكبر)",
   "قد يكون مكتسباً في حالات أقل بسبب اضطرابات الشبكية أو العصب البصري أو بعض الأدوية"
  ],
  "pr": [
   "صعوبة في التمييز بين الأخضر والأحمر والبني والبرتقالي، دون الخفوت المميز للون الأحمر المرافق لنوع Protan",
   "تبقى حدة البصر طبيعية عادةً في الحالات الوراثية"
  ],
  "dx": [
   "فحص رؤية الألوان لدى أخصائي البصريات أو طبيب العيون لتحديد النوع والدرجة"
  ],
  "mg": [
   "الحالات الوراثية لا علاج نهائي لها، لكن قد تساعد بعض الفلاتر أو التطبيقات في مواقف معينة",
   "يُنصح بالتقييم الطبي السريع إذا تغيّر تمييز الألوان فجأة أو اختلف بشكل واضح بين العينين"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
  ]
 },
 "tritan": {
  "ov": "نقص رؤية الألوان من نوع Tritan هو خلل في تمييز اللونين الأزرق والأصفر، وينتج عن غياب أو خلل في الخلايا المخروطية قصيرة الموجة (S) في الشبكية المسؤولة أساساً عن تمييز الضوء الأزرق.",
  "ca": [
   "قد يكون وراثياً (غير مرتبط بالجنس ويصيب الذكور والإناث بنسب متقاربة، وهو أقل شيوعاً بكثير من عمى الألوان الأحمر-الأخضر)",
   "قد يكون مكتسباً لاحقاً بسبب أمراض العين أو التقدم بالعمر أو حالات صحية أو أدوية معينة"
  ],
  "pr": [
   "صعوبة التمييز بين الأزرق والأخضر، وبين الأصفر/البرتقالي والدرجات الفاتحة أو الوردي/البنفسجي، وقد يبدو الأصفر باهتاً",
   "أي تغيّر مفاجئ في رؤية الألوان قد يشير إلى مشكلة كامنة في العين أو الصحة العامة"
  ],
  "dx": [
   "فحص رؤية الألوان مع فحص عين شامل لدى أخصائي العيون"
  ],
  "mg": [
   "لا يوجد علاج نهائي للنوع الوراثي، وقد تفيد بعض الوسائل المساعدة في الأنشطة اليومية",
   "يتطلب النوع المكتسب أو التغيّر المفاجئ تقييماً طبياً سريعاً لمعالجة السبب الكامن أو مراجعة الأدوية"
  ],
  "src": [
   "American Academy of Ophthalmology (AAO) — What Is Color Blindness? (https://www.aao.org/eye-health/diseases/what-is-color-blindness)",
   "NCBI / NIH Bookshelf — Classification of Color Vision Defects (https://www.ncbi.nlm.nih.gov/books/NBK217820/)"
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Diabetic Retinopathy & EyeWiki — Diabetic Retinopathy (https://www.aao.org/eye-health/diseases/what-is-diabetic-retinopathy)",
   "National Eye Institute (NEI), “Diabetic Retinopathy” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Amblyopia & EyeWiki — Amblyopia (https://www.aao.org/eye-health/diseases/amblyopia-lazy-eye)",
   "National Eye Institute (NEI), “Amblyopia (Lazy Eye)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 18: Strabismus; AAO Basic and Clinical Science Course (BCSC), Section 6: Pediatric Ophthalmology and Strabismus."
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Conjunctivitis & EyeWiki — Allergic Conjunctivitis (https://www.aao.org/eye-health/diseases/allergies)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Allergic Conjunctivitis (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 5: Conjunctiva; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Corneal Foreign Body & Ocular Trauma Guidelines (https://www.aao.org/eye-health/tips-prevention/injuries)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Corneal or Conjunctival Foreign Body (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 21: Trauma; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Herpes Zoster Ophthalmicus (https://www.aao.org/eye-health/diseases/herpes-zoster-ophthalmicus)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Herpes Zoster Ophthalmicus (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 6: Cornea; AAO Basic and Clinical Science Course (BCSC), Section 8: External Disease and Cornea."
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Retinal and Ophthalmic Artery Occlusions (https://www.aao.org/education/preferred-practice-pattern/retinal-ophthalmic-artery-occlusions-ppp)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (https://www.aao.org/eye-health/diseases/what-is-posterior-vitreous-detachment)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Posterior Vitreous Detachment (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 16: Retinal Detachment; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Papilledema (https://www.aao.org/eye-health/diseases/what-is-papilledema)",
   "Merck Manual Professional Edition — Papilledema (https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/papilledema)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 19: Neuro-ophthalmology; AAO Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology."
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
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/eye-health/diseases/hyperopia-farsightedness)",
   "National Eye Institute (NEI), “Farsightedness (Hyperopia)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 22: Optics and Refraction; AAO Basic and Clinical Science Course (BCSC), Section 3: Clinical Optics and Vision Rehabilitation."
  ]
 }
};

Object.keys(FULL_EN).forEach(k=>{EN[k].full=FULL_EN[k];AR[k].full=FULL_AR[k];});
UI.en.sec=['Comprehensive Overview','Causes & Risk Factors','Clinical Presentation','Diagnosis','Management'];
UI.ar.sec=['نظرة عامة شاملة','الأسباب وعوامل الخطر','الأعراض والعلامات السريرية','التشخيص','العلاج'];

const HAD={
 "myopia": {
  "full": {
   "ov": "Light rays entering the eye from distant objects focus in front of the retina rather than directly on its surface. This occurs either due to excessive axial elongation of the eyeball (Axial Myopia) or increased refractive power of the cornea or crystalline lens (Refractive Myopia).",
   "ca": [
    "Genetic predisposition (having one or both parents with myopia significantly increases risk).",
    "Environmental and behavioral factors: prolonged near work (screens, reading) and limited outdoor sunlight exposure during childhood.",
    "In severe cases (Pathological Myopia), progressive scleral stretching causes chorioretinal thinning and degeneration."
   ],
   "pr": [
    "Blurred and indistinct vision when viewing distant objects (e.g., whiteboards, road signs, television).",
    "Clear and sharp vision for near tasks (reading, smartphone use).",
    "Frequent squinting to improve visual acuity via the pinhole effect.",
    "Eye strain and mild headaches after prolonged distance focusing."
   ],
   "vi": "Distant objects appear out-of-focus and blurry with overlapping letter edges and halos around lights at night, whereas near objects remain crisp and completely clear.",
   "dx": [],
   "mg": [
    "Optical Correction: Spectacles or contact lenses with concave (minus) lenses to diverge incoming light rays onto the retina.",
    "Myopia Control: Low-dose atropine eye drops, overnight Orthokeratology (Ortho-K) lenses, or peripheral defocus spectacles/contact lenses.",
    "Refractive Surgery (for adults with stable prescriptions): LASIK, SMILE, or Implantable Collamer Lens (ICL)."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/education/preferred-practice-pattern/refractive-errors-ppp-2022)"
   ]
  }
 },
 "strabismus": {
  "full": {
   "ov": "An ocular alignment disorder in which one eye fixates on a target while the fellow eye deviates inward (Esotropia), outward (Exotropia), or vertically (Hypertropia/Hypotropia). This prevents binocular fusion in the visual cortex, leading to sensory suppression or diplopia.",
   "ca": [
    "Uncorrected refractive errors (especially high hyperopia triggering excessive accommodative convergence in Accommodative Esotropia).",
    "Neuromuscular dysfunction of the extraocular muscles.",
    "Severe unilateral vision deprivation (Sensory Strabismus) such as congenital cataract or corneal opacity.",
    "Neurological or systemic conditions (Cranial Nerve III, IV, or VI palsies, thyroid eye disease, or head trauma)."
   ],
   "pr": [
    "Noticeable misalignment of one eye (constant or intermittent, often worsening with fatigue or daydreaming).",
    "Double vision (Diplopia), particularly in acute or adult-onset cases.",
    "Closing or covering one eye in bright sunlight.",
    "Abnormal head posture (head tilt or face turn) to compensate for misalignment and minimize diplopia.",
    "Reduced depth perception and impaired stereopsis (3D vision)."
   ],
   "vi": "In acquired cases, the patient perceives two overlapping or separated images of a single object (diplopia). In childhood-onset cases, the brain suppresses the deviating eye's image, resulting in loss of 3D depth perception (monocular viewing).",
   "dx": [],
   "mg": [
    "Full refractive correction with spectacles (primary treatment for accommodative esotropia).",
    "Amblyopia therapy when present, using occlusion patching or atropine penalization.",
    "Optical prisms incorporated into glasses to align visual images.",
    "Vision therapy exercises for specific conditions such as convergence insufficiency.",
    "Extraocular muscle surgery to restore mechanical balance and ocular alignment."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO), EyeWiki — Strabismus (https://www.aao.org/eye-health/diseases/strabismus-in-children)"
   ]
  },
  "n": [
   "Strabismus (eye misalignment)",
   "الحول (Strabismus)"
  ]
 },
 "dryeye": {
  "full": {
   "ov": "A multifactorial disorder of the ocular surface and tear film caused by reduced aqueous tear production (Aqueous-Deficient) or excessive tear evaporation (Evaporative). This leads to tear hyperosmolarity, ocular surface inflammation, and microscopic epithelial damage to the cornea and conjunctiva.",
   "ca": [
    "Advancing age and hormonal changes (particularly in postmenopausal women).",
    "Prolonged digital screen use, which reduces spontaneous blink rate by up to 50%.",
    "Meibomian Gland Dysfunction (MGD) and chronic blepharitis.",
    "Environmental triggers (dry air, air conditioning, wind, smoke) and systemic medications (antihistamines, antidepressants, isotretinoin).",
    "Autoimmune systemic diseases such as Sjögren's syndrome and rheumatoid arthritis."
   ],
   "pr": [
    "Burning, stinging, itching, and a gritty or sandy sensation in the eyes.",
    "Ocular redness and rapid visual fatigue during reading or digital screen use.",
    "Paradoxical reflex tearing triggered by surface irritation.",
    "Light sensitivity (Photophobia) and contact lens intolerance.",
    "Intermittent blurry vision that temporarily clears after blinking or instilling lubricating drops."
   ],
   "vi": "Annoying visual fluctuation: text and objects appear clear immediately after a blink, then blur or break up within seconds as the tear film ruptures (rapid Tear Film Breakup Time), accompanied by increased glare sensitivity.",
   "dx": [],
   "mg": [
    "First-Line Therapy: Lubricating artificial tears (preferably preservative-free) and nighttime lubricating gels or ointments.",
    "Treating Underlying Causes: Warm compresses, MGD management, and visual ergonomics (20-20-20 rule).",
    "Topical Anti-inflammatory Medications: Cyclosporine, Lifitegrast, or short-term topical corticosteroids.",
    "Punctal plugs to block tear drainage and retain natural tears on the ocular surface."
   ],
   "src": [
    "MSD Manuals Professional Edition — Keratoconjunctivitis Sicca (https://www.msdmanuals.com/professional/eye-disorders/corneal-disorders/keratoconjunctivitis-sicca)"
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
    "Genetic predisposition (typically presenting in adolescence or early twenties and progressing into the thirties).",
    "Chronic, vigorous eye rubbing, which is the strongest mechanical risk factor for disease progression.",
    "Strong association with chronic ocular allergy (Vernal Keratoconjunctivitis) and certain connective tissue or genetic disorders."
   ],
   "pr": [
    "Progressive, rapid decline in visual acuity requiring frequent spectacle prescription updates without achieving crisp vision.",
    "Halos, glare, starbursts, and monocular ghosting or multiple images (Monocular Polyopia), especially at night.",
    "Heightened light sensitivity and chronic ocular irritation."
   ],
   "vi": "Complex optical distortion (irregular astigmatism): letters and point light sources appear smeared, stretched, or duplicated with overlapping ghost images and radiating starburst streaks that standard glasses cannot fully correct.",
   "dx": [],
   "mg": [
    "Halting Progression: Corneal Collagen Cross-Linking (CXL) using riboflavin (Vitamin B2) and UV-A light to strengthen stromal collagen fibers.",
    "Visual Rehabilitation: Glasses in very early stages, transitioning to Rigid Gas Permeable (RGP), hybrid, or Scleral contact lenses to vault over the irregular cornea.",
    "Intracorneal ring segments (Intacs) to flatten the cone, or corneal transplantation (Keratoplasty) in advanced scarred stages."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO) — Corneal Cross-Linking (https://www.aao.org/eye-health/treatments/corneal-cross-linking-2)"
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
    "Sleeping in contact lenses (extended/overnight wear), which induces corneal hypoxia and halts post-lens tear exchange.",
    "Tight-fitting or poorly moving contact lenses that trap metabolic debris and bacterial toxins.",
    "Colonization of the lens surface or storage case by Gram-negative bacteria (e.g., Pseudomonas aeruginosa, Haemophilus influenzae)."
   ],
   "pr": [
    "Waking up from sleep with sudden, severe ocular pain, burning, and marked redness (typically unilateral).",
    "Profuse tearing, intense photophobia, and involuntary eyelid spasm (blepharospasm).",
    "Complete inability to tolerate contact lens wear."
   ],
   "vi": "Central visual acuity usually remains intact because corneal infiltrates are peripheral, but the patient experiences mild haziness from excessive tearing alongside severe light sensitivity and painful glare.",
   "dx": [],
   "mg": [
    "Immediate discontinuation of contact lens wear until complete resolution, with slit-lamp examination to rule out infectious microbial keratitis.",
    "Preservative-free lubricating drops to soothe the ocular surface.",
    "Prophylactic topical antibiotics and occasionally a mild topical steroid under close supervision once epithelial integrity is confirmed.",
    "Refitting with higher oxygen-transmissible lenses, strict avoidance of overnight wear, and replacing lenses and cases."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO) — Contact Lens-Related Eye Infections (https://www.aao.org/eye-health/diseases/contact-lens-related-eye-infections)"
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
    "Natural aging (the most common cause due to cumulative oxidative stress on lens proteins).",
    "Chronic ultraviolet (UV) radiation exposure and smoking.",
    "Systemic diabetes mellitus or prolonged systemic/topical corticosteroid use (strongly linked to PSC cataracts).",
    "Ocular trauma, uveitis, or congenital factors."
   ],
   "pr": [
    "Painless, gradual clouding or blurring of vision (like looking through a foggy or dusty window).",
    "Faded, yellowed colors and reduced contrast sensitivity.",
    "Severe glare and halos around headlights at night, making night driving difficult.",
    "Temporary improvement in near vision ('Second Sight') in nuclear cataracts due to increased lens refractive index."
   ],
   "vi": "Images look washed out, hazy, and dimmed as if viewed through a yellowish foggy film, with intense light scatter (glare) and markedly reduced contrast in both dim and very bright lighting.",
   "dx": [],
   "mg": [
    "Early Stages: Updating spectacle prescriptions, increasing reading illumination, and wearing anti-glare sunglasses.",
    "Definitive Surgical Treatment (when cataracts impair daily activities): Phacoemulsification ultrasound extraction of the cloudy lens followed by implantation of a clear Intraocular Lens (IOL)."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO) — What Are Cataracts? (https://www.aao.org/eye-health/diseases/what-are-cataracts)"
   ]
  }
 },
 "glaucoma": {
  "full": {
   "ov": "A chronic, progressive optic neuropathy characterized by gradual apoptosis of retinal ganglion cells and optic disc cupping. It is typically associated with impaired aqueous humor outflow through the trabecular meshwork and elevated intraocular pressure (IOP), despite an anatomically open anterior chamber angle.",
   "ca": [
    "Increased resistance to aqueous humor outflow within the trabecular meshwork raising IOP beyond the optic nerve head's tolerance.",
    "Key Risk Factors: Age over 40–60 years, positive family history of glaucoma, African ancestry, high myopia, thin central corneal thickness (CCT), and diabetes."
   ],
   "pr": [
    "Known as the 'Silent Thief of Sight' because it is completely painless and asymptomatic in early-to-moderate stages.",
    "Gradual, unnoticed loss of peripheral visual field, classically starting as arcuate scotomas.",
    "Advanced stages: severe constriction of the visual field ('Tunnel Vision') followed by central vision loss if untreated."
   ],
   "vi": "Initially, vision appears completely normal because the brain fills in peripheral blind spots. As nerve fiber loss progresses, peripheral surroundings fade away until the patient sees as if looking through a narrow tube (Tunnel Vision), with central sharpness preserved until late stages.",
   "dx": [],
   "mg": [
    "Primary goal is lowering IOP to halt further optic nerve damage (existing vision loss is irreversible):",
    "Topical IOP-lowering eye drops: Prostaglandin analogs (Latanoprost), beta-blockers (Timolol), carbonic anhydrase inhibitors, or alpha-agonists.",
    "Laser Therapy: Selective Laser Trabeculoplasty (SLT) to enhance aqueous drainage.",
    "Surgery: Trabeculectomy or glaucoma drainage implants (tube shunts) for refractory cases."
   ],
   "src": [
    "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Primary Open-Angle Glaucoma (https://www.aao.org/education/preferred-practice-pattern/primary-open-angle-glaucoma-ppp)"
   ]
  }
 },
 "macular": {
  "full": {
   "ov": "Degenerative deterioration of the macula, the central retina responsible for sharp straight-ahead vision. It presents as Dry AMD (accumulation of yellow subretinal deposits called drusen and retinal pigment epithelium atrophy) or Wet/Neovascular AMD (abnormal choroidal neovascularization leaking fluid and blood under the macula).",
   "ca": [
    "Advancing age (the leading cause of central vision loss in adults over 55–60 years).",
    "Cigarette smoking (doubles to triples disease risk).",
    "Genetic susceptibility, cumulative UV/blue light exposure, hypertension, obesity, and low dietary antioxidant intake."
   ],
   "pr": [
    "Blurred, gray, or dark blind spot in the center of the visual field (Central Scotoma).",
    "Distortion of straight lines appearing wavy or bent (Metamorphopsia), such as door frames or lines of text.",
    "Severe difficulty reading, recognizing faces, and driving, while peripheral navigation vision remains intact."
   ],
   "vi": "Peripheral surroundings remain clear, but a blurry or dark smudge sits directly in the center of vision—obscuring faces or words being read—while straight edges appear noticeably warped and wavy.",
   "dx": [],
   "mg": [
    "Dry AMD: No cure reverses tissue atrophy, but AREDS2 antioxidant/mineral supplements (Vitamins C & E, zinc, copper, lutein, zeaxanthin) slow intermediate progression; complement inhibitors are used for select geographic atrophy cases.",
    "Wet AMD: Intravitreal Anti-VEGF injections (Ranibizumab, Aflibercept, Faricimab) to halt neovascular leakage and preserve vision.",
    "Low vision rehabilitation using optical and electronic magnifiers."
   ],
   "src": [
    "IOVS — Age-Related Macular Degeneration Reference (https://iovs.arvojournals.org/article.aspx?articleid=2407193)"
   ]
  }
 },
 "opticneuritis": {
  "full": {
   "ov": "Acute inflammatory demyelination of the optic nerve fibers, disrupting action potential conduction from the retina to the visual cortex. It is strongly associated with Multiple Sclerosis (MS) and other autoimmune demyelinating disorders.",
   "ca": [
    "Autoimmune demyelinating diseases, predominantly Multiple Sclerosis (MS) or Neuromyelitis Optica (NMO).",
    "Post-viral or bacterial infections (measles, mumps, Lyme disease, severe sinusitis).",
    "Idiopathic cases with no identifiable systemic trigger."
   ],
   "pr": [
    "Acute, rapid monocular vision loss progressing over hours to a few days.",
    "Retrobulbar eye pain that characteristically worsens with eye movement.",
    "Marked loss of color saturation, especially red objects appearing washed-out or pinkish (Red Desaturation).",
    "Relative Afferent Pupillary Defect (RAPD) and a central visual field scotoma."
   ],
   "vi": "Vision in the affected eye appears dimmed and centrally washed-out as if brightness were turned down, with faded colors (especially reds) and temporary worsening of blur during exercise or elevated body temperature (Uhthoff's phenomenon).",
   "dx": [],
   "mg": [
    "High-dose intravenous corticosteroids (IV Methylprednisolone) to accelerate visual recovery and reduce acute nerve inflammation, followed by an oral steroid taper.",
    "Brain and orbital MRI to evaluate demyelinating white-matter lesions and initiate disease-modifying MS therapy when indicated.",
    "Regular follow-up of visual acuity, color vision, and visual fields."
   ],
   "src": [
    "Ophthalmology Times — Optic Neuritis Clinical Coverage (https://www.ophthalmologytimes.com/view/aao-2026-new-trials-target-optic-neuritis-treatment-questions)"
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
  EN[k].full=h.full;AR[k].full=null;
});
UI.en.vi='How Vision Looks';UI.ar.vi='كيف تبدو الرؤية';

const RAH={
 "dr": {
  "ov": "Diabetic retinopathy is damage to the small blood vessels in the retina caused by diabetes. In some patients, fluid leaks into the macula—the area responsible for detailed central vision—causing diabetic macular edema (DME).",
  "ca": "Caused by chronic high blood sugar levels damaging the tiny blood vessels (capillaries) of the retina, leading to microaneurysms, fluid leakage, or abnormal new blood vessel growth. Longer duration of diabetes, poor glycemic control (high HbA1c), high blood pressure, abnormal blood lipid levels, and pregnancy increase risk.",
  "pr": "Early disease may cause no noticeable symptoms. Later symptoms can include blurred or fluctuating vision, floaters, dark spots, difficulty reading, and reduced central vision when the macula is affected.",
  "dx": "A comprehensive dilated eye examination is essential. Retinal photography and optical coherence tomography (OCT) help document retinal changes and macular swelling. Fluorescein angiography may be used when further assessment of retinal blood flow is needed.",
  "mg": "Management includes good control of blood glucose, blood pressure, and cholesterol, together with scheduled retinal examinations. Depending on severity, treatment may include intravitreal anti-VEGF injections, laser treatment, or vitrectomy in selected cases. Treatment is individualized by an eye specialist.",
  "imp": "People with diabetes need regular retinal screening even when vision seems normal. Sudden changes in vision, a sudden increase in floaters, or a dark area in vision require urgent assessment.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Diabetic Retinopathy & EyeWiki — Diabetic Retinopathy (https://www.aao.org/eye-health/diseases/what-is-diabetic-retinopathy)",
   "National Eye Institute (NEI), “Diabetic Retinopathy” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Amblyopia & EyeWiki — Amblyopia (https://www.aao.org/eye-health/diseases/amblyopia-lazy-eye)",
   "National Eye Institute (NEI), “Amblyopia (Lazy Eye)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye)",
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
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Conjunctivitis & EyeWiki — Allergic Conjunctivitis (https://www.aao.org/eye-health/diseases/allergies)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Allergic Conjunctivitis (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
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
   "American Academy of Ophthalmology (AAO), EyeWiki — Corneal Foreign Body & Ocular Trauma Guidelines (https://www.aao.org/eye-health/tips-prevention/injuries)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Corneal or Conjunctival Foreign Body (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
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
   "American Academy of Ophthalmology (AAO), EyeWiki — Herpes Zoster Ophthalmicus (https://www.aao.org/eye-health/diseases/herpes-zoster-ophthalmicus)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Herpes Zoster Ophthalmicus (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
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
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Retinal and Ophthalmic Artery Occlusions (https://www.aao.org/education/preferred-practice-pattern/retinal-ophthalmic-artery-occlusions-ppp)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 13: Retinal Vascular Disease; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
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
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (https://www.aao.org/eye-health/diseases/what-is-posterior-vitreous-detachment)",
   "NSW Agency for Clinical Innovation (ACI), “Eye Emergency Manual” (2023), Posterior Vitreous Detachment (https://aci.health.nsw.gov.au/_data/assets/pdf_file/0013/155011/ACI-Eye-Emergency-Manual.pdf)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 16: Retinal Detachment; AAO Basic and Clinical Science Course (BCSC), Section 12: Retina and Vitreous."
  ]
 },
 "papilledema": {
  "ov": "Papilledema is swelling of the optic disc specifically caused by raised pressure inside the skull (intracranial pressure). It is a clinical sign rather than a diagnosis by itself and may indicate a serious underlying condition.",
  "ca": [
   "Elevated intracranial pressure (ICP) transmitted along the optic nerve sheath, impairing axoplasmic transport in optic nerve head axons and leading to disc swelling. Underlying causes include intracranial mass lesions (tumors, hemorrhage, abscess), idiopathic intracranial hypertension (IIH), cerebral venous sinus thrombosis, meningitis, and obstructed cerebrospinal fluid (CSF) outflow."
  ],
  "pr": "There may be no early visual symptoms. Possible symptoms include headache, brief episodes of dimming or loss of vision, double vision, nausea, vomiting, or pulsatile tinnitus.",
  "dx": "Assessment includes optic-disc examination, visual-field testing, OCT, and blood-pressure measurement. Brain imaging and venous imaging are often required. A lumbar puncture may be considered by the medical team after imaging when appropriate.",
  "mg": "Treatment depends on the underlying cause and may involve ophthalmology, neurology, and emergency services. The cause of raised intracranial pressure must be identified; treating the eye finding alone is not sufficient.",
  "imp": "Suspected papilledema requires urgent medical evaluation, especially with a new severe headache, vomiting, repeated visual disturbances, or neurological symptoms.",
  "src": [
   "American Academy of Ophthalmology (AAO), EyeWiki — Papilledema (https://www.aao.org/eye-health/diseases/what-is-papilledema)",
   "Merck Manual Professional Edition — Papilledema (https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/papilledema)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 19: Neuro-ophthalmology; AAO Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology."
  ]
 },
 "hyperopia": {
  "ov": "Hyperopia is a refractive error in which light focuses behind the retina rather than directly on it. Near objects may be difficult to see clearly; distance vision may be clearer, depending on the degree of hyperopia and the eye’s ability to accommodate.",
  "ca": [
   "Caused by an optical mismatch in which the eye’s axial length is shorter than average or the focusing power of the cornea and crystalline lens is too flat, causing parallel light rays to focus behind the retina rather than directly on it. It is commonly inherited (family history) and present from birth."
  ],
  "pr": "Possible symptoms include blurred near vision, eye strain, headaches after close work, and a tendency to hold reading material farther away. Mild hyperopia may cause no symptoms.",
  "dx": "A comprehensive eye examination includes visual-acuity testing and refraction. In children, the clinician may use dilating drops to relax accommodation and obtain an accurate measurement.",
  "mg": "Glasses or contact lenses can correct hyperopia. Refractive surgery may be considered for selected adults after a full assessment, but it is not suitable for everyone.",
  "imp": "Significant hyperopia in children may be associated with strabismus or amblyopia. Early childhood vision assessment is important; an app cannot determine a reliable glasses prescription.",
  "src": [
   "American Academy of Ophthalmology (AAO), Preferred Practice Pattern®: Refractive Errors & Refractive Surgery (https://www.aao.org/eye-health/diseases/hyperopia-farsightedness)",
   "National Eye Institute (NEI), “Farsightedness (Hyperopia)” (https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia)",
   "Kanski’s Clinical Ophthalmology: A Systematic Approach (9th ed.), Ch. 22: Optics and Refraction; AAO Basic and Clinical Science Course (BCSC), Section 3: Clinical Optics and Vision Rehabilitation."
  ]
 }
};

Object.keys(RAH).forEach(k=>{EN[k].full=RAH[k];AR[k].full=null;});
UI.en.imp='Important for the app';UI.ar.imp


// أربعة أمراض مضافة
const ADDED={
astigmatism:{
en:{n:'Astigmatism',cause:'The cornea or lens is unevenly curved.',sym:'Blurred or distorted vision at all distances.',see:'If vision is blurry or you often squint.',full:{
ov:'The cornea or lens is unevenly curved, so light focuses at different points instead of one point on the retina.',
ca:'Genetics, keratoconus, corneal scarring, eye surgery or injury.',
pr:'Blurred or distorted vision at all distances, squinting, eye strain, headache, poor night vision.',
vi:'Blur or ghosting in one direction; lights appear stretched into streaks.',
dx:'A comprehensive eye exam, including visual acuity testing and refraction.',
mg:'Toric glasses or contact lenses, refractive surgery (LASIK, PRK), toric IOL during cataract surgery.',
src:['American Academy of Ophthalmology (AAO), “Astigmatism” (https://www.aao.org/eye-health/diseases/astigmatism)']}},
ar:{n:'اللابؤرية (Astigmatism)',cause:'تحدب غير منتظم بالقرنية أو العدسة.',sym:'رؤية مشوشة أو مشوهة على كل المسافات.',see:'إذا الرؤية مشوشة أو بتضيّق عيونك كثير.',full:{
ov:'القرنية أو العدسة تحدبها غير منتظم، فالضوء بيتجمع بعدة نقاط بدل نقطة واحدة على الشبكية.',
ca:'الوراثة، القرنية المخروطية، ندوب القرنية، جراحة أو إصابة بالعين.',
pr:'رؤية مشوشة أو مشوهة على كل المسافات، تضييق العينين، إجهاد العين، صداع، ضعف الرؤية الليلية.',
vi:'تشوش أو خيال باتجاه واحد، والأضواء بتبين ممدودة على شكل خطوط.',
dx:'فحص عين شامل يشمل حدة البصر وفحص الانكسار.',
mg:'نظارات أو عدسات توريك، جراحة تصحيح البصر (LASIK أو PRK)، عدسة توريك مزروعة أثناء جراحة الساد.'}}},
floaters:{
en:{n:'Floaters',cause:'Small clumps in the vitreous gel cast shadows on the retina.',sym:'Specks, lines or cobwebs moving in the vision.',see:'A sudden shower of floaters, flashes or a curtain needs urgent care.',full:{
ov:'Floaters are tiny clumps of gel or cells inside the vitreous. What you see are their shadows on the retina.',
ca:'Mostly age-related changes in the vitreous. More likely with high myopia, eye surgery or eye injury.',
pr:'Small specks, dots, circles, lines or cobwebs that drift as the eye moves.',
vi:'Dark spots and threads, easiest to notice against a plain wall or blue sky.',
dx:'A dilated eye exam to check the vitreous and retina.',
mg:'Most need no treatment. Surgery for severe floaters has risks and is seldom recommended.',
imp:'Many new floaters, flashes, a side shadow or a gray curtain can mean a retinal tear or detachment: see an ophthalmologist right away.',
src:['American Academy of Ophthalmology (AAO), “What Are Floaters and Flashes?” (https://www.aao.org/eye-health/diseases/floaters-flashes)']}},
ar:{n:'العوّامات (Floaters)',cause:'تكتلات صغيرة بالجسم الزجاجي بترمي ظل على الشبكية.',sym:'نقاط أو خطوط أو خيوط بتتحرك بالرؤية.',see:'ظهور مفاجئ لعوّامات كثيرة أو ومضات أو ستارة بده عناية عاجلة.',full:{
ov:'العوّامات تكتلات صغيرة من الجل أو الخلايا داخل الجسم الزجاجي، واللي بتشوفه هو ظلها على الشبكية.',
ca:'غالباً تغيرات بالزجاجي مع العمر. احتمالها أعلى مع قصر النظر الشديد أو جراحة أو إصابة بالعين.',
pr:'نقاط أو دوائر أو خطوط أو خيوط عنكبوت بتسبح مع حركة العين.',
vi:'بقع وخيوط داكنة، بتبين أكثر على حائط سادة أو سماء زرقاء.',
dx:'فحص قاع العين بعد توسيع الحدقة.',
mg:'معظمها ما بيحتاج علاج. جراحة الحالات الشديدة إلها مخاطر ونادراً ما بينصح فيها.',
imp:'عوّامات جديدة كثيرة أو ومضات أو ظل جانبي أو ستارة رمادية ممكن تعني تمزق أو انفصال بالشبكية: لازم طبيب عيون فوراً.'}}},
detachment:{
en:{n:'Retinal detachment',cause:'The retina separates from its supporting layer.',sym:'Sudden floaters, flashes, a curtain or shadow.',see:'Immediately. It is an emergency.',full:{
ov:'The neurosensory retina separates from the retinal pigment epithelium, cutting off part of its support and oxygen supply.',
ca:'Retinal tears, high myopia, age, trauma, previous eye surgery, diabetic traction, family history.',
pr:'Sudden floaters, flashes, a curtain or shadow, vision loss; painless.',
vi:'A dark curtain spreading from one side; central blur if the macula detaches.',
dx:'An urgent dilated eye exam; ultrasound if the retina cannot be seen clearly.',
mg:'Emergency: laser or cryotherapy for tears; pneumatic retinopexy, scleral buckle or vitrectomy for detachment.',
imp:'This is an emergency. Go to an eye doctor or emergency department immediately.',
src:['National Eye Institute (NEI), “Retinal Detachment” (https://nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/retinal-detachment)','American Academy of Ophthalmology (AAO), “What Is a Detached Retina?” (https://www.aao.org/eye-health/diseases/detached-torn-retina-symptoms)']}},
ar:{n:'انفصال الشبكية (Retinal Detachment)',cause:'الشبكية بتنفصل عن الطبقة اللي بتدعمها.',sym:'عوّامات وومضات مفاجئة، ستارة أو ظل.',see:'فوراً، لأنها حالة طارئة.',full:{
ov:'الشبكية العصبية بتنفصل عن الظهارة الصباغية، فبينقطع عنها جزء من الدعم والأكسجين.',
ca:'تمزقات الشبكية، قصر النظر الشديد، العمر، الإصابات، جراحة سابقة بالعين، الشد السكري، التاريخ العائلي.',
pr:'عوّامات وومضات مفاجئة، ستارة أو ظل، فقدان بالرؤية، وبدون ألم.',
vi:'ستارة داكنة بتمتد من جهة وحدة، وتشوش مركزي إذا انفصلت البقعة.',
dx:'فحص قاع العين العاجل بعد توسيع الحدقة، وسونار للعين إذا الشبكية مش واضحة.',
mg:'حالة طارئة: ليزر أو تبريد للتمزقات، وللانفصال: تثبيت هوائي أو حزام صلبي أو استئصال الزجاجي.',
imp:'هاي حالة طارئة: لازم طبيب عيون أو طوارئ فوراً.'}}},
angleclosure:{
en:{n:'Acute angle closure',cause:'The iris blocks the drainage angle and eye pressure rises fast.',sym:'Severe eye pain, red eye, halos, nausea.',see:'Immediately. It is an emergency.',full:{
ov:'The iris blocks the drainage angle, aqueous fluid builds up and eye pressure rises rapidly, endangering the optic nerve.',
ca:'Narrow angles, hyperopia, older age, female sex, Asian ancestry, family history, pupil-dilating drugs.',
pr:'Severe eye pain, headache, nausea, vomiting, red eye, halos, blurred vision.',
vi:'Hazy or foggy vision with rainbow halos around lights.',
dx:'Urgent eye exam with eye pressure measurement and assessment of the drainage angle (gonioscopy).',
mg:'Emergency: pressure-lowering drops and systemic drugs, then laser peripheral iridotomy (also for the other eye if at risk); lens extraction in some cases.',
imp:'This is an emergency. Seek care immediately; delay can cause permanent vision loss.',
src:['American Academy of Ophthalmology (AAO), “YO Need to Know: Acute Angle Closure” (https://www.aao.org/young-ophthalmologists/yo-info/article/yo-need-to-know-acute-angle-closure)','MSD Manual Professional, “Angle-Closure Glaucoma” (https://www.msdmanuals.com/en-nz/professional/eye-disorders/glaucoma/angle-closure-glaucoma)']}},
ar:{n:'انسداد الزاوية الحاد (Acute Angle Closure)',cause:'القزحية بتسد زاوية التصريف فبيرتفع ضغط العين بسرعة.',sym:'ألم شديد، احمرار، هالات، غثيان.',see:'فوراً، لأنها حالة طارئة.',full:{
ov:'القزحية بتسد زاوية التصريف، فبيتجمع السائل المائي وبيرتفع ضغط العين بسرعة وبيهدد العصب البصري.',
ca:'الزوايا الضيقة، طول النظر، التقدم بالعمر، الإناث، الأصول الآسيوية، التاريخ العائلي، أدوية توسيع الحدقة.',
pr:'ألم شديد بالعين، صداع، غثيان، قيء، احمرار، هالات، تشوش الرؤية.',
vi:'رؤية ضبابية مع هالات ملونة مثل قوس قزح حول الأضواء.',
dx:'فحص عين عاجل مع قياس ضغط العين وتقييم زاوية التصريف (gonioscopy).',
mg:'حالة طارئة: قطرات وأدوية لخفض الضغط، ثم ثقب القزحية بالليزر (وللعين الثانية إذا معرضة)، واستخراج العدسة ببعض الحالات.',
imp:'هاي حالة طارئة: لازم علاج فوراً، والتأخير ممكن يسبب فقدان دائم للبصر.'}}}
};
Object.keys(ADDED).forEach(k=>{
  const {en,ar}=ADDED[k];
  ar.full.src=en.full.src;
  EN[k]=en;AR[k]=ar;
});


// ترجمة عربية للبطاقات اللي كانت تظهر بالإنجليزي
const AR_FULL_FIX={
myopia:{
ov:'الأشعة الجاية من الأجسام البعيدة بتتجمع قدام الشبكية بدل ما تتجمع عليها، إما لأن العين أطول من الطبيعي (قصر نظر محوري) أو لأن قوة انكسار القرنية أو العدسة زايدة (قصر نظر انكساري).',
ca:['الاستعداد الوراثي (وجود قصر نظر عند أحد الوالدين أو كليهما بيزيد الخطر بشكل واضح).','عوامل بيئية وسلوكية: العمل القريب المطوّل (شاشات، قراءة) وقلة التعرض لضوء الشمس بالطفولة.','بالحالات الشديدة (قصر النظر المرضي) تمدد الصلبة المستمر بيسبب ترقق وتنكس بالشبكية والمشيمية.'],
pr:['تشوش رؤية الأشياء البعيدة (السبورة، لافتات الطرق، التلفزيون).','رؤية واضحة للقريب (قراءة، موبايل).','تضييق العينين المتكرر لتحسين الرؤية (تأثير الثقب).','إجهاد العين وصداع خفيف بعد التركيز الطويل على البعيد.'],
vi:'الأشياء البعيدة بتبين مشوشة مع تداخل حواف الحروف وهالات حول الأضواء بالليل، والقريبة بتضل واضحة تماماً.',
dx:[],
mg:['تصحيح بصري: نظارات أو عدسات لاصقة مقعرة (سالبة).','الحد من تطور قصر النظر: قطرة أتروبين بتركيز منخفض، عدسات تقويم القرنية الليلية (Ortho-K)، أو نظارات وعدسات التشتيت المحيطي.','جراحة تصحيح البصر (للبالغين بدرجة ثابتة): LASIK أو SMILE أو زرع عدسة (ICL).']},
hyperopia:{
ov:'طول النظر خطأ انكساري بيتجمع فيه الضوء خلف الشبكية. ممكن تكون رؤية القريب صعبة، ورؤية البعيد أوضح حسب الدرجة وقدرة العين على التكيّف.',
ca:['سببه عدم تناسق بصري: طول العين أقصر من المعدل أو القرنية والعدسة أكثر تسطحاً، فالأشعة بتتجمع خلف الشبكية. غالباً وراثي وموجود من الولادة.'],
pr:'تشوش رؤية القريب، إجهاد العين، صداع بعد العمل القريب، والميل لإبعاد المادة المقروءة. الدرجات الخفيفة ممكن ما تسبب أعراض.',
dx:'فحص عين شامل يشمل حدة البصر وفحص الانكسار. عند الأطفال ممكن تستخدم قطرات لإرخاء التكيّف للحصول على قياس دقيق.',
mg:'النظارات أو العدسات اللاصقة بتصحح طول النظر. الجراحة ممكن تكون خيار لبعض البالغين بعد تقييم كامل، بس مش مناسبة للجميع.',
imp:'طول النظر الكبير عند الأطفال ممكن يرتبط بالحول أو كسل العين. فحص النظر المبكر مهم، والتطبيق ما بيقدر يحدد وصفة نظارة.'},
keratoconus:{
ov:'مرض تقدمي غير التهابي بتضعف فيه روابط الكولاجين بالقرنية، فبتترقق تدريجياً (غالباً بالمركز أو أسفل الجانب) وبتبرز للأمام بشكل مخروطي، وبيسبب لابؤرية غير منتظمة شديدة وقصر نظر متزايد.',
ca:['استعداد وراثي (غالباً بيبدأ بالمراهقة أو أوائل العشرينات وبيتطور للثلاثينات).','فرك العين المزمن والقوي، وهو أقوى عامل ميكانيكي لتطور المرض.','ارتباط قوي بحساسية العين المزمنة (الرمد الربيعي) وبعض أمراض النسيج الضام أو الأمراض الوراثية.'],
pr:['تراجع سريع ومستمر بحدة البصر مع تغيير متكرر للنظارة بدون رؤية واضحة.','هالات ووهج ونجوم حول الأضواء وخيالات متعددة بالعين الوحدة، خصوصاً بالليل.','حساسية زايدة للضوء وتهيج مزمن بالعين.'],
vi:'تشوه بصري معقد: الحروف ونقاط الضوء بتبين ملطخة أو ممدودة أو مكررة مع خيالات وخطوط إشعاعية، والنظارة العادية ما بتصححها بالكامل.',
dx:[],
mg:['إيقاف التطور: تثبيت القرنية (CXL) بالريبوفلافين (فيتامين B2) والأشعة فوق البنفسجية A.','تأهيل الرؤية: نظارات بالمراحل المبكرة، ثم عدسات صلبة (RGP) أو هجينة أو صلبوية.','حلقات داخل القرنية (Intacs) لتسطيح المخروط، أو زراعة قرنية بالمراحل المتقدمة المتندبة.']},
cataract:{
ov:'عتامة تدريجية بعدسة العين الشفافة بسبب تكتل البروتينات وتغير ترطيب أليافها. أنواعه: النووي (اصفرار وتصلب بالمركز)، القشري (عتامات شعاعية بالأطراف)، وتحت المحفظة الخلفية (PSC، عتامة قرب محور الرؤية بتسبب وهج شديد).',
ca:['التقدم بالعمر (السبب الأشيع).','التعرض المزمن للأشعة فوق البنفسجية والتدخين.','السكري أو استخدام الكورتيزون لفترة طويلة (مرتبط بقوة بنوع PSC).','إصابات العين، التهاب العنبية، أو عوامل خلقية.'],
pr:['تشوش تدريجي بدون ألم، كأنك بتطلع من شباك مضبب.','بهتان واصفرار الألوان وضعف التباين.','وهج وهالات حول أضواء السيارات بالليل.','تحسن مؤقت برؤية القريب بالساد النووي.'],
vi:'الصورة بتبين باهتة وضبابية ومعتمة كأنها خلف غشاء مصفر، مع وهج قوي وضعف واضح بالتباين.',
dx:[],
mg:['المراحل المبكرة: تحديث النظارة، زيادة إضاءة القراءة، ونظارات شمسية مضادة للوهج.','العلاج الجراحي (لما يأثر على الحياة اليومية): استحلاب العدسة المعتمة وزرع عدسة داخل العين (IOL).']},
glaucoma:{
ov:'اعتلال مزمن تقدمي بالعصب البصري مع موت تدريجي للخلايا العقدية وتقعر القرص البصري. غالباً مرتبط بضعف تصريف السائل المائي وارتفاع ضغط العين رغم أن الزاوية مفتوحة.',
ca:['زيادة مقاومة تصريف السائل المائي فبيرتفع الضغط فوق تحمّل العصب البصري.','عوامل الخطر: العمر فوق 40 إلى 60، التاريخ العائلي، الأصول الأفريقية، قصر النظر الشديد، رقة القرنية، والسكري.'],
pr:['بيسموه «سارق البصر الصامت» لأنه بدون ألم أو أعراض بالمراحل المبكرة والمتوسطة.','فقدان تدريجي غير ملحوظ للرؤية المحيطية.','بالمراحل المتقدمة: رؤية نفقية ثم فقدان الرؤية المركزية إذا ما تعالج.'],
vi:'بالبداية الرؤية بتبين طبيعية لأن الدماغ بيعبي الفراغات، ومع التقدم بتختفي الأطراف لحد ما تصير كأنك بتطلع من أنبوب ضيق.',
dx:[],
mg:['الهدف خفض ضغط العين لوقف الضرر (الفقدان الحاصل ما بيرجع).','قطرات خافضة للضغط: نظائر البروستاغلاندين، حاصرات بيتا، مثبطات الأنهيدراز الكربونية، أو ناهضات ألفا.','ليزر (SLT) لتحسين التصريف.','جراحة: استئصال التربيق أو أنابيب التصريف للحالات المستعصية.']},
macular:{
ov:'تنكس بالبقعة، وهي مركز الشبكية المسؤول عن الرؤية الأمامية الدقيقة. منه الجاف (ترسبات drusen وضمور الظهارة الصباغية) والرطب (أوعية جديدة غير طبيعية بتسرّب سوائل ودم تحت البقعة).',
ca:['التقدم بالعمر (السبب الأول لفقدان الرؤية المركزية فوق 55 إلى 60).','التدخين (بيضاعف الخطر مرتين لثلاث).','الاستعداد الوراثي، التعرض للأشعة فوق البنفسجية والضوء الأزرق، الضغط، السمنة، وقلة مضادات الأكسدة بالغذاء.'],
pr:['بقعة مشوشة أو داكنة بمركز الرؤية.','الخطوط المستقيمة بتبين متموجة أو ملتوية.','صعوبة شديدة بالقراءة وتمييز الوجوه والسواقة، مع بقاء الرؤية المحيطية.'],
vi:'الأطراف واضحة، بس بالنص لطخة مشوشة أو داكنة بتغطي الوجوه أو الكلمات، والحواف المستقيمة بتبين متعرجة.',
dx:[],
mg:['الجاف: ما في علاج بيرجع الضمور، بس مكملات AREDS2 بتبطئ التطور، ومثبطات المتممة لبعض الحالات.','الرطب: حقن داخل العين مضادة لـ VEGF لوقف التسرب.','تأهيل ضعف البصر بالمكبرات.']},
dr:{
ov:'اعتلال الشبكية السكري ضرر بالأوعية الدموية الصغيرة بالشبكية بسبب السكري. عند بعض المرضى بتتسرب السوائل للبقعة وبتسبب وذمة البقعة السكرية (DME).',
ca:'سببه ارتفاع سكر الدم المزمن اللي بيتلف الشعيرات الدموية، فبيصير تمددات دقيقة وتسرب أو نمو أوعية جديدة. بيزيد الخطر مع طول مدة السكري، ضعف ضبط السكر، الضغط، اضطراب الدهون، والحمل.',
pr:'بالبداية ممكن ما في أعراض. لاحقاً: رؤية مشوشة أو متذبذبة، عوّامات، بقع داكنة، صعوبة بالقراءة، وضعف الرؤية المركزية.',
dx:'فحص قاع العين بعد توسيع الحدقة أساسي، مع تصوير الشبكية و OCT، وأحياناً تصوير الأوعية بالفلوريسين.',
mg:'ضبط السكر والضغط والكوليسترول مع فحوصات دورية. حسب الشدة: حقن مضادة لـ VEGF أو ليزر أو استئصال الزجاجي.',
imp:'مرضى السكري بحاجة لفحص شبكية دوري حتى لو الرؤية طبيعية. أي تغير مفاجئ أو زيادة عوّامات أو منطقة داكنة بده تقييم عاجل.'}
};
Object.keys(AR_FULL_FIX).forEach(k=>{AR[k].full={...AR_FULL_FIX[k],src:EN[k].full.src};});

const AR_FULL_REST={
amblyopia:{
ov:'كسل العين ضعف رؤية بسبب تطور بصري غير طبيعي بالطفولة: الدماغ ما بيطور معالجة بصرية طبيعية لعين وحدة، وأحياناً للعينين. وهو مش مجرد خطأ انكساري.',
ca:'سببه انقطاع أو خلل بالتحفيز البصري بالفترة الحرجة من تطور دماغ الطفل، فبيفضّل الدماغ عين على الثانية. أهم الأسباب: الحول، تفاوت الانكسار الكبير بين العينين، والحرمان البصري (الساد الخلقي أو تدلي الجفن الشديد).',
pr:'الطفل ممكن ما ينتبه لضعف رؤيته. العلامات المحتملة: تضييق العين، تغميض عين وحدة، إمالة الرأس، ضعف إدراك العمق، أو فرق واضح بالرؤية بين العينين.',
dx:'المختص بيفحص حدة البصر لكل عين لحال، واستقامة العينين، والخطأ الانكساري، وبيدور على أي سبب بنيوي.',
mg:'العلاج بيستهدف السبب، مثل النظارة أو علاج الساد أو الحول عند الحاجة. تغطية العين الأقوى أو قطرة الأتروبين بتشجع استخدام العين الأضعف، بإشراف المختص.',
imp:'الاكتشاف المبكر مهم لأن العلاج أنجح بالطفولة. الأطفال بحاجة لفحص نظر مناسب لعمرهم حتى لو ما اشتكوا.'},
allergic:{
ov:'التهاب الملتحمة التحسسي التهاب بالغشاء الرقيق اللي بيغطي بياض العين وباطن الجفون، بسبب حساسية لمواد مثل حبوب اللقاح أو عث الغبار أو وبر الحيوانات.',
ca:'تفاعل مناعي من النوع الأول (IgE) لما تلامس مسببات الحساسية سطح العين، فبينطلق الهيستامين. التاريخ الشخصي أو العائلي للحساسية (أنف، ربو، إكزيما) بيزيد الخطر. وهو غير معدي.',
pr:'الحكة هي العرض المميز، مع احمرار ودموع وحرقة وانتفاخ الجفون، وغالباً بالعينين.',
dx:'بالقصة المرضية وفحص العين، مع تمييزه عن التهاب الملتحمة الفيروسي أو البكتيري وأسباب احمرار العين الثانية.',
mg:'تجنب المحفزات وعدم فرك العين، كمادات باردة ودموع صناعية، وقطرات مضادة للحساسية حسب المختص. قطرات الكورتيزون فقط بإشراف أخصائي.',
imp:'الألم الواضح أو الحساسية الشديدة للضوء أو ضعف الرؤية أو احمرار عين وحدة بشكل غير معتاد مش حساسية بسيطة وبده تقييم سريع.'},
foreign:{
ov:'الجسم الغريب بالقرنية جزيء (غبار، معدن، مادة نباتية) بيعلق على القرنية أو جواها.',
ca:'جزيئات خارجية (برادة معدن، شظايا خشب، رمل، زجاج، نبات) بتضرب القرنية وبتلتصق أو بتنغرز فيها. من الأنشطة الخطرة: الجلخ، الثقب، الطرق، أعمال الحديقة، الرياضة، والجو العاصف بدون حماية للعين.',
pr:'إحساس بوجود رمل أو جسم غريب، ألم، دموع، احمرار، حساسية للضوء، صعوبة بفتح العين، وتشوش.',
dx:'فحص بالمصباح الشقي مع صبغة الفلوريسين لكشف خدش القرنية، وتقييم عمق ومكان الجسم واستبعاد الإصابة النافذة.',
mg:'حسب المكان والعمق. المختص بيزيل الجسم السطحي وبيقيّم الخدش أو العدوى مع متابعة. لا تحاول تشيل جسم منغرز بنفسك.',
imp:'الإصابات عالية السرعة أو الجسم المنغرز أو الألم الشديد أو ضعف الرؤية بدها طوارئ. لا تفرك العين ولا تضغط عليها.'},
hzo:{
ov:'الحزام الناري العيني بيصير لما يتنشط فيروس جدري الماء من جديد بالفرع العيني للعصب الثلاثي التوائم، وممكن يصيب الجلد حول العين والقرنية والعنبية.',
ca:'إعادة تنشط الفيروس الكامن (VZV) بالفرع العيني (V1). بيزيد الخطر مع العمر (خصوصاً فوق 50)، ضعف المناعة، التوتر، والأمراض المزمنة.',
pr:'طفح فقاعي مؤلم بجهة وحدة على الجبين أو حول العين، حرقة، احمرار، دموع، حساسية للضوء، وتشوش إذا انصابت العين.',
dx:'غالباً من توزيع الطفح المميز والفحص السريري، مع فحص عين لتقييم القرنية وباقي الأنسجة، وفحوصات إضافية بالحالات غير النموذجية.',
mg:'التقييم السريع مهم. عادة مضادات فيروسات بالفم ويفضل مبكراً، وأخصائي العيون ممكن يضيف علاج. الكورتيزون فقط بتوجيه ومتابعة أخصائي.',
imp:'الطفح المؤلم قرب العين أو على الجبين، خصوصاً مع أعراض بالعين، بده تقييم طبي بنفس اليوم لأنه ممكن يهدد البصر.'},
rao:{
ov:'انسداد شريان الشبكية انقطاع أو نقص شديد بتدفق الدم للشبكية. الانسداد الحاد حالة طارئة للعين والأوعية وممكن يرتبط بخطر الجلطة الدماغية.',
ca:'انسداد حاد بالشريان المركزي أو أحد فروعه، غالباً بصمّة (كوليسترول، صفيحات، تكلس) من الشرايين السباتية أو القلب، وأقل شيوعاً بخثرة أو التهاب الشرايين ذو الخلايا العملاقة. عوامل الخطر: الضغط، مرض السباتي، السكري، الدهون، التدخين، واضطراب نظم القلب.',
pr:'فقدان رؤية مفاجئ بدون ألم بعين وحدة، كامل أو بجزء من المجال البصري.',
dx:'تقييم عاجل لحدة البصر والحدقة وقاع العين، وممكن OCT، مع تقييم طبي موازي للجلطة وأسبابها.',
mg:'تحويل فوري للطوارئ أو مركز الجلطات. ما في علاج منزلي آمن.',
imp:'فقدان الرؤية المفاجئ بعين وحدة حالة طارئة حتى بدون ألم. لا تستنى موعد عادي ولا تسوق بنفسك.'},
pvd:{
ov:'انفصال الزجاجي الخلفي هو انفصال الجل اللي بيعبي العين عن الشبكية بالخلف. شائع مع العمر وغالباً بدون مضاعفات، بس أحياناً بيرافقه تمزق بالشبكية.',
ca:'تميّع وانكماش الجسم الزجاجي مع العمر، فبيضعف التصاقه بالشبكية وبينفصل. بيزيد الخطر فوق 50، ومع قصر النظر، جراحة سابقة (مثل الساد)، التهاب العين، أو الإصابات.',
pr:'عوّامات (نقاط، بقع، خيوط) وومضات قصيرة غالباً بالأطراف. بعض الناس بدون أعراض.',
dx:'الومضات أو العوّامات الجديدة بدها فحص شبكية بتوسيع الحدقة لاستبعاد التمزق أو الانفصال، وممكن OCT أو سونار.',
mg:'إذا ما في تمزق ممكن ما يحتاج علاج، مع متابعة حسب الطبيب. التمزق ممكن يحتاج ليزر أو تبريد، والانفصال ممكن يحتاج جراحة.',
imp:'زيادة مفاجئة بالعوّامات أو ومضات جديدة أو ستارة أو ظل أو ضعف رؤية بدها تقييم عاجل بنفس اليوم.'},
papilledema:{
ov:'وذمة القرص البصري هون تورم سببه تحديداً ارتفاع الضغط داخل الجمجمة. هي علامة سريرية مش تشخيص لحالها، وممكن تدل على حالة خطيرة.',
ca:['ارتفاع الضغط داخل الجمجمة بينتقل على غمد العصب البصري فبيعيق النقل بالمحاور وبيتورم القرص. من الأسباب: الأورام أو النزيف أو الخراج، ارتفاع الضغط مجهول السبب (IIH)، خثرة الجيوب الوريدية الدماغية، التهاب السحايا، وانسداد تصريف السائل الدماغي الشوكي.'],
pr:'ممكن ما في أعراض بصرية بالبداية. الأعراض المحتملة: صداع، نوبات قصيرة من عتمة أو فقدان الرؤية، ازدواجية، غثيان، قيء، أو طنين نابض.',
dx:'فحص القرص البصري والمجال البصري و OCT وقياس ضغط الدم. غالباً بيلزم تصوير الدماغ والأوردة، وممكن بزل قطني بعد التصوير.',
mg:'حسب السبب، وممكن يشمل العيون والأعصاب والطوارئ. لازم تحديد سبب ارتفاع الضغط، وعلاج العين لحاله ما بيكفي.',
imp:'الاشتباه فيها بده تقييم طبي عاجل، خصوصاً مع صداع شديد جديد أو قيء أو اضطرابات رؤية متكررة أو أعراض عصبية.'},
strabismus:{
ov:'اضطراب باستقامة العينين: عين بتثبت على الهدف والثانية بتنحرف للداخل (إنسي) أو للخارج (وحشي) أو عمودياً، فبيمنع دمج الصورتين وبيسبب كبت الدماغ لصورة أو ازدواجية.',
ca:['أخطاء انكسار غير مصححة (خصوصاً طول النظر الشديد بالحول التكيفي).','خلل عصبي عضلي بعضلات العين الخارجية.','حرمان بصري شديد بعين وحدة (الحول الحسي) مثل الساد الخلقي أو عتامة القرنية.','حالات عصبية أو جهازية (شلل العصب القحفي الثالث أو الرابع أو السادس، مرض العين الدرقي، إصابات الرأس).'],
pr:['انحراف ملحوظ بعين وحدة (دائم أو متقطع، وبيزيد مع التعب والسرحان).','ازدواجية، خصوصاً بالحالات الحادة أو عند البالغين.','تغميض أو تغطية عين بالشمس القوية.','وضعية رأس غير طبيعية لتقليل الازدواجية.','ضعف إدراك العمق والرؤية المجسمة.'],
vi:'بالحالات المكتسبة بيشوف المريض صورتين متداخلتين أو منفصلتين. بحالات الطفولة الدماغ بيكبت صورة العين المنحرفة فبينفقد إدراك العمق.',
dx:[],
mg:['تصحيح الانكسار الكامل بالنظارة (العلاج الأساسي للحول التكيفي).','علاج كسل العين إن وجد بالتغطية أو الأتروبين.','عدسات موشورية بالنظارة.','تمارين علاج بصري لحالات مثل قصور التقارب.','جراحة العضلات لإعادة الاستقامة.']},
dryeye:{
ov:'اضطراب متعدد العوامل بسطح العين والغشاء الدمعي بسبب قلة إنتاج الدمع أو زيادة تبخره، فبيرتفع تركيز الدمع وبيصير التهاب وضرر مجهري بالقرنية والملتحمة.',
ca:['التقدم بالعمر والتغيرات الهرمونية (خصوصاً بعد انقطاع الطمث).','استخدام الشاشات المطوّل اللي بيقلل الرمش لحد 50%.','خلل غدد ميبوميوس والتهاب الجفن المزمن.','عوامل بيئية (هواء جاف، مكيف، ريح، دخان) وأدوية (مضادات الهيستامين، مضادات الاكتئاب، إيزوتريتينوين).','أمراض مناعية مثل متلازمة شوغرن والتهاب المفاصل الروماتويدي.'],
pr:['حرقة ولسع وحكة وإحساس برمل بالعين.','احمرار وتعب بصري سريع مع القراءة أو الشاشات.','دموع انعكاسية متناقضة بسبب التهيج.','حساسية للضوء وعدم تحمل العدسات اللاصقة.','تشوش متقطع بيتحسن مؤقتاً بالرمش أو القطرة.'],
vi:'رؤية متذبذبة: واضحة بعد الرمشة مباشرة وبعدين بتتشوش خلال ثواني لما يتكسر الغشاء الدمعي، مع زيادة الوهج.',
dx:[],
mg:['الخط الأول: دموع صناعية (يفضل بدون مواد حافظة) وجل أو مرهم ليلي.','علاج السبب: كمادات دافئة، علاج غدد ميبوميوس، وقاعدة 20-20-20.','مضادات التهاب موضعية: سيكلوسبورين، ليفيتيغراست، أو كورتيزون لفترة قصيرة.','سدادات النقطة الدمعية للمحافظة على الدمع.']},
clare:{
ov:'تفاعل التهابي حاد وعقيم (غير معدي) بالقرنية والملتحمة بسبب سموم بكتيرية محبوسة تحت العدسة اللاصقة، غالباً مع النوم فيها، فبيصير توسع أوعية وارتشاحات بأطراف القرنية بدون عيب بالظهارة.',
ca:['النوم بالعدسات اللاصقة، فبينقص الأكسجين وبيوقف تبادل الدمع تحتها.','عدسات ضيقة أو قليلة الحركة بتحبس الفضلات والسموم.','تلوث العدسة أو علبتها ببكتيريا سالبة الغرام (مثل Pseudomonas aeruginosa و Haemophilus influenzae).'],
pr:['الاستيقاظ على ألم شديد مفاجئ وحرقة واحمرار واضح (غالباً بعين وحدة).','دموع غزيرة وحساسية شديدة للضوء وتشنج الجفن.','عدم القدرة على تحمل العدسة.'],
vi:'الرؤية المركزية غالباً بتضل سليمة لأن الارتشاحات بالأطراف، مع ضبابية خفيفة من الدموع وحساسية ووهج مؤلم.',
dx:[],
mg:['وقف العدسات فوراً لحد الشفاء التام، مع فحص بالمصباح الشقي لاستبعاد التهاب القرنية الميكروبي.','دموع صناعية بدون مواد حافظة.','مضاد حيوي موضعي وقائي، وأحياناً كورتيزون خفيف بإشراف دقيق بعد التأكد من سلامة الظهارة.','عدسات أعلى نفاذية للأكسجين، عدم النوم فيها، وتبديل العدسات والعلبة.']},
opticneuritis:{
ov:'التهاب حاد مزيل للميالين بألياف العصب البصري بيعطل نقل الإشارة من الشبكية للقشرة البصرية. مرتبط بقوة بالتصلب المتعدد (MS) وأمراض مناعية مشابهة.',
ca:['أمراض مناعية مزيلة للميالين، أهمها التصلب المتعدد أو التهاب النخاع والعصب البصري (NMO).','بعد عدوى فيروسية أو بكتيرية (حصبة، نكاف، لايم، التهاب جيوب شديد).','حالات مجهولة السبب.'],
pr:['فقدان رؤية سريع بعين وحدة خلال ساعات لأيام.','ألم خلف العين بيزيد مع حركتها.','بهتان الألوان، خصوصاً الأحمر بيبين باهت أو وردي.','خلل حدقي وارد نسبي (RAPD) وعتمة مركزية بالمجال البصري.'],
vi:'الرؤية بالعين المصابة معتمة وباهتة بالمركز كأن الإضاءة مخففة، والألوان خافتة، والتشوش بيزيد مؤقتاً مع الرياضة أو ارتفاع حرارة الجسم (ظاهرة أوتهوف).',
dx:[],
mg:['كورتيزون وريدي بجرعة عالية (ميثيل بريدنيزولون) لتسريع التعافي، وبعدها تخفيض تدريجي بالفم.','رنين مغناطيسي للدماغ والحجاج وبدء علاج التصلب المتعدد عند الحاجة.','متابعة حدة البصر ورؤية الألوان والمجال البصري.']}
};
Object.keys(AR_FULL_REST).forEach(k=>{AR[k].full={...AR_FULL_REST[k],src:EN[k].full.src};});
