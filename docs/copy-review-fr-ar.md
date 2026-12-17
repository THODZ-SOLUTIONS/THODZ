# French and Arabic copy review

Reviewed by:

Every French and Arabic string written in Task 13, next to its English source and the search term it targets (from the keyword research of 2026-12-17: France drives French, Saudi Arabia drives Arabic). Nothing here is published until you (or a native speaker) have reviewed it. Mark corrections inline and they will be applied.

Conventions used: French typography (non-breaking space before : ; ? ! and in `200 $`, `50 %`); Modern Standard Arabic with Western digits (`$200`, `24`, `2022`); product, stack and people's names stay in Latin script inside Arabic. Every French and Arabic `metaTitle` fits 60 characters with " | THODZ", and every description is 150–155 characters and ends with an action (the site's SEO check caps descriptions at 155).

## Legal review

These privacy sentences changed in Task 12 (the contact form was removed). They are legal text: please have them checked.

### English
1. Intro, last sentence. Before: "The short version: we collect what you type into the contact form, we use it to reply to you, and nothing else." After: "The short version: we see what you send us when you email, call, or message us, we use it to reply to you, and nothing else."
2. "What we collect": the "Contact form." item (name, work email, company, project type, timeline, project details, sent to us by email) was deleted. "Direct channels" and "Theme preference" remain.
3. "Service providers". Before: "The site is hosted on Cloudflare, contact form submissions are stored in a database hosted by Supabase, and those submissions are also delivered to our inbox by an email delivery service. All three process data on our behalf to provide those functions and for no other purpose." After: "The site is hosted on Cloudflare, which processes data on our behalf to provide that function and for no other purpose."

### French
4. Intro. Before: "En résumé : nous collectons ce que vous saisissez dans le formulaire de contact, nous l'utilisons pour vous répondre, et rien d'autre." After: "En résumé : nous voyons ce que vous nous envoyez quand vous nous écrivez, appelez ou contactez, nous l’utilisons pour vous répondre, et rien d’autre."
5. "Formulaire de contact." item deleted.
6. Prestataires. Before: "Le site est hébergé sur Cloudflare, les soumissions du formulaire de contact sont conservées dans une base de données hébergée par Supabase, et ces soumissions sont également acheminées vers notre boîte mail par un service d'envoi d'e-mails. Tous trois traitent les données pour notre compte, pour ces fonctions et rien d'autre." After: "Le site est hébergé sur Cloudflare, qui traite les données pour notre compte, pour cette fonction et rien d’autre."

### Arabic
7. Intro. Before: "الخلاصة: نجمع ما تكتبه في نموذج التواصل، ونستخدمه للرد عليك، ولا شيء غير ذلك." After: "الخلاصة: نرى ما ترسله إلينا حين تراسلنا أو تتصل بنا أو تكتب لنا، ونستخدمه للرد عليك، ولا شيء غير ذلك."
8. "نموذج التواصل." item deleted.
9. Service providers. Before: "يُستضاف الموقع على Cloudflare، وتُحفظ رسائل نموذج التواصل في قاعدة بيانات مُستضافة لدى Supabase، كما تصل هذه الرسائل إلى بريدنا عبر خدمة توصيل بريد إلكتروني. تعالج هذه الجهات الثلاث البيانات نيابة عنا لتقديم هذه الوظائف ولا شيء غيرها." After: "يُستضاف الموقع على Cloudflare، وهي تعالج البيانات نيابة عنا لتقديم هذه الوظيفة ولا شيء غيرها."

### Terms: code ownership conflicts with Pricing and the FAQ (final review)

The Terms page, "Engagement baseline", says the code always transfers on full payment. The Pricing terms and the home FAQ say who owns the source code depends on the engagement model. The two cannot both be true for every engagement. The Terms text was not changed: please pick one and approve the wording.

| Locale | Current Terms sentence | Proposed aligned wording |
| --- | --- | --- |
| en | **You own the work.** On full payment, the code, designs, and documentation produced for your project transfer to you. | **Ownership is written into the contract.** Hosting, domains and accounts are always yours. Who owns the code, designs and documentation depends on the engagement model and is set out in the contract; where they transfer to you, they do so on full payment. |
| fr | **Le travail vous appartient.** Au paiement intégral, le code, les designs et la documentation produits pour votre projet vous sont transférés. | **La propriété est fixée au contrat.** L’hébergement, les domaines et les comptes vous appartiennent toujours. La propriété du code, des designs et de la documentation dépend du mode de collaboration et est fixée au contrat ; lorsqu’ils vous sont transférés, ils le sont au paiement intégral. |
| ar | **العمل ملكك.** عند سداد كامل المبلغ، ينتقل إليك الكود والتصاميم والتوثيق المُنتَج لمشروعك. | **الملكية يحددها العقد.** الاستضافة والنطاقات والحسابات ملكك دائمًا. أما ملكية الكود والتصاميم والتوثيق فتتبع نموذج التعاقد ويحددها العقد، وحين تنتقل إليك فإنها تنتقل عند سداد كامل المبلغ. |

Also confirm, same section, "After launch.": en "Delivery includes documentation and a runbook, and fixed bug cover as defined in the contract." (fr "…une garantie de correction de bugs telle que définie au contrat.", ar "…وتغطية إصلاح الأخطاء كما يحددها العقد."). Is a fixed bug-fix period part of every contract? Pricing promises the first month of support free; if the bug cover is that month, say so, otherwise confirm the sentence as is.

### Privacy: date, reply time and analytics (final review)

(a) **Date.** The policy changed in substance in Task 12 (contact form removed, Supabase and the email service dropped), but it still reads "Last updated: August 2026" (fr "Dernière mise à jour : août 2026", ar "آخر تحديث: أوت 2026"). The policy's own "Changes" section promises the date changes with it. Once approved, set the date to the approval month in all three locales (`privacy.updated` in `lib/i18n/dictionaries/{en,fr,ar}.js`).

(b) **Reply time.** "Your choices" promises "within one business day, the same promise we make for project inquiries", but the project-inquiry promise on Contact, Pricing and the FAQ is "within an hour in working hours, and always within 24 hours". Proposed wording, if the shorter promise is the one you want to stand behind:

| Locale | Current | Proposed |
| --- | --- | --- |
| en | We reply within one business day, the same promise we make for project inquiries. | We reply within an hour in working hours, and always within 24 hours, the same promise we make for project inquiries. |
| fr | Nous répondons sous un jour ouvré, la même promesse que pour les demandes de projet. | Nous répondons dans l’heure en heures ouvrées, et toujours sous 24 heures, la même promesse que pour les demandes de projet. |
| ar | نرد خلال يوم عمل واحد، وهو الوعد نفسه الذي نقطعه لطلبات المشاريع. | نرد خلال ساعة في أوقات العمل، ودائمًا خلال 24 ساعة، وهو الوعد نفسه الذي نقطعه لطلبات المشاريع. |

If one business day is the promise you can keep for data requests, keep it and drop "the same promise we make for project inquiries" instead.

(c) **Analytics.** The site's CSP (`next.config.mjs`) allows Cloudflare Web Analytics (`static.cloudflareinsights.com`, `cloudflareinsights.com`), but the privacy policy does not mention analytics. If Web Analytics is enabled on the zone, add this item to "What we collect" (or a sentence to "Service providers"); if it is not, remove the two origins from the CSP instead.

| Locale | Proposed item |
| --- | --- |
| en | **Visit statistics.** Cloudflare Web Analytics counts page views and load times for us. It sets no cookies, does not track you across sites, and does not identify you. |
| fr | **Statistiques de visite.** Cloudflare Web Analytics compte pour nous les pages vues et les temps de chargement. Il ne dépose aucun cookie, ne vous suit pas d’un site à l’autre et ne vous identifie pas. |
| ar | **إحصاءات الزيارات.** تحصي لنا خدمة Cloudflare Web Analytics مرات عرض الصفحات وأزمنة تحميلها. لا تضع أي ملفات تعريف ارتباط، ولا تتبّعك عبر المواقع، ولا تحدد هويتك. |

### Open questions for legal
- Privacy "Your choices" still promises a reply "within one business day" (fr "sous un jour ouvré", ar equivalent), while the contact page, FAQ and pricing say "within an hour in working hours, always within 24 hours". Pick one promise; the privacy text was not changed.
- The retention section ("How long we keep it") says inquiries are kept while the conversation or engagement is live; it says nothing about the contact-form submissions already stored in Supabase (export pending).
- The privacy page names Cloudflare as the only provider; if Cloudflare Web Analytics is switched on, say so there.
- The new French and Arabic privacy and terms meta descriptions are in the "Legal pages" table below.

## English copy edits (Unslop)

| Where | Before | After | Why |
| --- | --- | --- | --- |
| `homePage.statement.text` | You own the hosting, the domains and the accounts. We reply within an hour, and the first month after launch is on us. | You own the hosting, the domains and the accounts. We reply within an hour in working hours, and the first month of support is free. | "within an hour" dropped the working-hours condition; "the first month after launch is on us" read as everything free, the fact is the first month of support |
| `aboutPage.lead` | THODZ SOLUTIONS is a full-stack engineering studio in Algiers. We work remotely with clients worldwide. Founded in 2022, a team of 7 to 10. | THODZ SOLUTIONS is a full-stack engineering studio in Algiers, founded in 2022. We are a team of 7 to 10 and work remotely with clients worldwide. | three short sentences ending in a verbless fragment |
| `VALUES[0].description` | You talk to the engineers writing the code, with no account managers in between. | You talk to the engineers writing the code. | repeated the heading ("No account managers") |
| `TIMELINE[0].text` | We start by talking. The call costs nothing. | We talk through what you need built. | both sentences restated the heading "A free discovery call." |
| `TIMELINE[1].text` | You get the scope in writing, the team that will work on it, and the quote. | You see what will be built, who will build it and what it costs. | restated the heading word for word |
| `FAQ ownership` answer | Hosting, domains and accounts are yours; the code follows the engagement. NDA on request. | Hosting, domains and accounts are yours; who owns the code depends on the engagement model. NDA on request. | "the code follows the engagement" was vague; the fact is "depends on the engagement model" |

Kept unchanged on purpose: `TIMELINE[2].text` (a test pins "sprint" in it), `VALUES[2]` (its one negative parallelism, "not a handoff to a support queue", is the only one on the page), the `TEAM` lines (the user's), and every other English string (no flagged span).

## Code changes the copy relies on

- Case studies now carry a short `name` (lib/content.js, translated in the overlays). The home deck, the "More projects" list and /work use it; the dictionary's `homePage.work.items` no longer repeats names.
- The discovery email subject is per locale (`contactPage.subject`): "Discovery call", "Appel découverte", "مكالمة تعريفية".
- The engagement price badge reads from `homePage.engage.price` ("$200", "200 $", "$200").
- The organisation JSON-LD now gives team job titles in the page's language.

## Final review polish (applied, 2026-12-17)

Applied from the Task 13 review; the rows in the tables below already show the new text.

French:
- `homePage.work.title`: "Projets choisis" → "Projets sélectionnés".
- `homePage.hero.markLabel`: "…elle se lève" → "…elle s’élève".
- FAQ cost: "Combien ça coûte ?" → "Combien coûte un projet ?"; "Les projets démarrent à 200 $" → "Les projets commencent à partir de 200 $".
- `pricingPage.terms.items[2].text`: "…ou d’autres moyens" → "…ou par d’autres moyens".
- `contactPage.lead`: "nous fixons un appel découverte" → "nous organisons un appel découverte".
- CTAs: `work.metaDescription` "Voyez-les." → "Découvrez-les." ("projets web" → "sites web" to stay within 155); `privacy.metaDescription` "Lisez-la." → "Consultez-la." ("le faire effacer" → "l’effacer"); every case-study "Lisez le cas." → "Lisez l’étude de cas.", each description shortened by a few words to stay within 150–155 (see the Work table).
- `servicePages.desktop-software.metaDescription`: full list restored, "…pour les comptoirs, ateliers et environnements réglementés." To fit 155 it drops "sur base locale" and the "Réservez un appel." action, the one French description without one.
- `team[2].role`: "Responsable des opérations commerciales et développeur blockchain" (matches the Arabic).
- `blog.metaDescription`: "plus difficiles qu’elles n’en avaient l’air" ("Des comptes rendus" → "Comptes rendus" for length).

Arabic:
- `homePage.openSource.title`: "برمجيات مفتوحة المصدر على pub.dev".
- `caseStudies.thodz-builder.metaDescription` and `terms.metaDescription`: "الآن هنا" / "الآن" padding removed; thodz-builder gains a fact instead ("مع حفظ تلقائي", everything auto-saves).
- `timeline[2].text`: "على طول الطريق" → "طوال المشروع".
- `caseStudies.sotex.title` (it is the Arabic page title, so it serves as the meta title): "…وكل طلب محفوظ" → "…وكل طلب متتبَّع".
- `caseStudies.tradevirtual.metaDescription`: "منصة تحفيزية" → "منصة قائمة على أسلوب الألعاب" ("دون أي أموال حقيقية في خطر" → "دون مخاطرة حقيقية" for length). The case study's `summary` still says "منصة تحفيزية": change it too?
- "الجوال" for mobile everywhere: "موبايل" replaced in the meta and footer blurbs, two case-study tags ("· الجوال"), one feature line and one approach paragraph.
- `homePage.openSource.points`: now "نقاط pub، {date}" with the snapshot month (also new in en and fr).

### Open questions (left for you)
- French pages show the English platform label "Desktop" (`homePage.work.items.*.platform`, `moreItems.*.platform`). Keep, or use "Bureau" / "Logiciel de bureau"?
- Arabic keeps English glosses in brackets: "(Full Stack)" in `team[seifeddine-ch].role`, "(runbook)" in `values[Documented]`, "(sprints)" in `timeline[2]`. Keep them for clarity, or drop them?
- The French and Arabic home and about meta descriptions carry facts the English ones do not (home: the "from 200 $" price floor; about: founding year and team size). Keep, or align with English?

## Shell (navigation and footer)

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| nav.skip | Skip to content | Aller au contenu | انتقل إلى المحتوى |  |
| nav.mainLabel | Main | Navigation principale | التنقّل الرئيسي |  |
| nav.home | THODZ SOLUTIONS, home | THODZ SOLUTIONS, accueil | THODZ SOLUTIONS، الصفحة الرئيسية |  |
| nav.letsTalk | Let’s talk | Parlons-en | لنتحدّث |  |
| nav.switchToLight | Switch to the white theme | Passer au thème clair | التبديل إلى السمة الفاتحة |  |
| nav.switchToDark | Switch to the dark theme | Passer au thème sombre | التبديل إلى السمة الداكنة |  |
| footer.brandLine | A full-stack engineering studio: web, mobile, desktop and infrastructure, built and run by one accountable team. | Un studio d’ingénierie full-stack : web, mobile, desktop et infrastructure, conçus et opérés par une seule équipe responsable. | استوديو هندسة برمجيات متكامل: الويب والجوال وسطح المكتب والبنية التحتية، يبنيها ويشغّلها فريق واحد مسؤول. |  |
| footer.place | Algiers, Algeria (UTC+1), working remotely. | Alger, Algérie (UTC+1), travail à distance. | الجزائر العاصمة، الجزائر (UTC+1)، نعمل عن بُعد. |  |
| footer.site | Site | Site | الموقع |  |
| footer.follow | Follow THODZ | Suivre THODZ | تابع THODZ |  |
| blog.updated | Updated | Mis à jour le | حُدِّث في |  |

## Home

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| homePage.metaTitle | Custom software development company \| THODZ SOLUTIONS | Entreprise de développement logiciel sur mesure \| THODZ | شركة برمجة وتطوير برمجيات حسب الطلب \| THODZ | fr: développement logiciel sur mesure / ar: شركة برمجة |
| homePage.metaDescription | A software development company in Algeria building custom web, mobile, desktop and cloud software for clients worldwide. Book a free discovery call. | Développement logiciel sur mesure depuis l’Algérie : web, mobile, desktop et cloud pour des clients du monde entier. Dès 200 $. Réservez un appel gratuit. | شركة برمجة في الجزائر تبني مواقع وتطبيقات جوال وبرامج سطح مكتب وأنظمة سحابية حسب الطلب، لعملاء حول العالم. مشاريع تبدأ من $200. احجز مكالمة تعريفية مجانية. | fr: développement logiciel sur mesure / ar: شركة برمجة |
| homePage.hero.title | Custom software your business runs on | Développement logiciel sur mesure pour votre activité | شركة برمجة تبني البرمجيات التي يقوم عليها عملك | fr: développement logiciel sur mesure / ar: شركة برمجة |
| homePage.hero.lead | Web, mobile, desktop and cloud, from a software development company in Algeria. | Web, mobile, desktop et cloud, par une entreprise de développement logiciel basée en Algérie. | الويب والجوال وسطح المكتب والسحابة، من شركة برمجة تطبيقات في الجزائر. | fr: entreprise de développement logiciel / ar: شركة برمجة تطبيقات |
| homePage.hero.book | Book a discovery call | Réserver un appel découverte | احجز مكالمة تعريفية |  |
| homePage.hero.see | See the work | Voir les réalisations | شاهد أعمالنا |  |
| homePage.hero.markLabel | The THODZ mark: three bars on a square tile. Point at a bar and it rises. | Le logo THODZ : trois barres sur une tuile carrée. Pointez une barre, elle s’élève. | شعار THODZ: ثلاثة أشرطة على مربّع. أشِر إلى شريط فيرتفع. |  |
| homePage.hero.facts.0.label | Founded | Création | التأسيس |  |
| homePage.hero.facts.0.value | 2022 | 2022 | 2022 |  |
| homePage.hero.facts.1.label | People | Équipe | الفريق |  |
| homePage.hero.facts.1.value | 7 to 10 | 7 à 10 | 7 إلى 10 |  |
| homePage.hero.facts.2.label | Time zone | Fuseau horaire | المنطقة الزمنية |  |
| homePage.hero.facts.2.value | UTC+1 | UTC+1 | UTC+1 |  |
| homePage.expertise.title | What we build | Ce que nous développons | ما نبنيه |  |
| homePage.expertise.learnMore | More on {label} | En savoir plus : {label} | المزيد عن {label} |  |
| homePage.expertise.items.web.label | Web platforms and SaaS | Plateformes web et SaaS | منصات الويب وSaaS |  |
| homePage.expertise.items.web.line | Storefronts, showrooms, SaaS and dashboards. | Boutiques en ligne, showrooms, SaaS et tableaux de bord. | متاجر إلكترونية وصالات عرض وSaaS ولوحات تحكّم. |  |
| homePage.expertise.items.web.alt | The SADJIA CERAM showroom | Le showroom SADJIA CERAM | صالة عرض SADJIA CERAM |  |
| homePage.expertise.items.desktop.label | Desktop software | Logiciels de bureau | برامج سطح المكتب |  |
| homePage.expertise.items.desktop.line | Business apps for Windows, and tools in Rust. | Applications métier pour Windows, et outils en Rust. | تطبيقات أعمال لنظام Windows، وأدوات مكتوبة بلغة Rust. |  |
| homePage.expertise.items.desktop.alt | Live availability in the car rental desktop app | Disponibilités en direct dans l’application de location de voitures | التوفّر المباشر في تطبيق تأجير السيارات |  |
| homePage.expertise.items.mobile.label | Mobile apps | Applications mobiles | تطبيقات الجوال |  |
| homePage.expertise.items.mobile.line | Flutter, one codebase for iOS and Android. | Flutter : un seul code pour iOS et Android. | Flutter: قاعدة كود واحدة لنظامي iOS وAndroid. |  |
| homePage.expertise.items.cloud.label | Cloud and DevOps | Cloud et DevOps | السحابة وDevOps |  |
| homePage.expertise.items.cloud.line | Docker, Cloudflare and CI/CD, on a VPS, a cloud or your servers. | Docker, Cloudflare et CI/CD, sur un VPS, dans le cloud ou sur vos serveurs. | Docker وCloudflare وCI/CD، على خادم VPS أو في السحابة أو على خوادمك. |  |
| homePage.expertise.items.security.label | Security | Sécurité | الأمن |  |
| homePage.expertise.items.security.line | Audits and hardening, from the team that built the SMART-HUNTER scanner. | Audits et durcissement, par l’équipe qui a construit le scanner SMART-HUNTER. | تدقيق وتحصين، من الفريق الذي بنى ماسح SMART-HUNTER. |  |
| homePage.expertise.items.ai.label | AI and automation | IA et automatisation | الذكاء الاصطناعي والأتمتة |  |
| homePage.expertise.items.ai.line | ID card detection, AI patient triage and process automation. | Détection de cartes d’identité, triage des patients par IA et automatisation des processus. | كشف بطاقات الهوية، وفرز المرضى بالذكاء الاصطناعي، وأتمتة العمليات. |  |
| homePage.expertise.items.media.label | Design, video and voice | Design, vidéo et voix | التصميم والفيديو والصوت |  |
| homePage.expertise.items.media.line | Interfaces, ad edits, Arabic and English voice-over. | Interfaces, montages publicitaires, voix off en arabe et en anglais. | واجهات، ومونتاج إعلانات، وتعليق صوتي بالعربية والإنجليزية. |  |
| homePage.work.title | Selected work | Projets sélectionnés | أعمال مختارة |  |
| homePage.work.all | All case studies | Toutes les études de cas | كل دراسات الحالة |  |
| homePage.work.read | Read the {name} case study | Lire l’étude de cas {name} | اقرأ دراسة حالة {name} |  |
| homePage.work.more | More projects | Autres projets | مشاريع أخرى |  |
| homePage.work.items.sadjia-ceram.line | A tile showroom in Oran that prices a project as customers choose. | Un showroom de carrelage à Oran qui chiffre le projet au fil des choix du client. | صالة عرض بلاط في وهران تحسب تكلفة المشروع مع كل اختيار يقوم به الزبون. |  |
| homePage.work.items.sadjia-ceram.sector | Retail | Commerce | التجارة |  |
| homePage.work.items.sadjia-ceram.platform | Web | Web | ويب |  |
| homePage.work.items.sadjia-ceram.alts.0 | Chosen tiles with square metres and a running estimate | Carreaux choisis, avec les mètres carrés et l’estimation en cours | البلاط المختار مع الأمتار المربعة والتقدير الجاري |  |
| homePage.work.items.logistics-dashboard.line | Trips, fleet costs and client balances, as a desktop app and on the web. | Trajets, coûts de flotte et soldes clients, en application de bureau et sur le web. | الرحلات وتكاليف الأسطول وأرصدة العملاء، في تطبيق لسطح المكتب وعلى الويب. |  |
| homePage.work.items.logistics-dashboard.sector | Logistics | Logistique | اللوجستيات |  |
| homePage.work.items.logistics-dashboard.platform | Desktop | Desktop | سطح المكتب |  |
| homePage.work.items.logistics-dashboard.alts.0 | The logistics overview: money received, paid out and on hand | La vue d’ensemble logistique : sommes reçues, versées et disponibles | نظرة عامة على اللوجستيات: المبالغ المستلمة والمدفوعة والمتوفرة |  |
| homePage.work.items.ability-beyond-disability.line | A bilingual Arabic and English site for the talents of people with disabilities in Algeria. | Un site bilingue arabe et anglais pour les talents des personnes handicapées en Algérie. | موقع ثنائي اللغة بالعربية والإنجليزية يعرض مواهب ذوي الإعاقة في الجزائر. |  |
| homePage.work.items.ability-beyond-disability.sector | Social impact | Impact social | أثر اجتماعي |  |
| homePage.work.items.ability-beyond-disability.platform | Web | Web | ويب |  |
| homePage.work.items.ability-beyond-disability.alts.0 | The Ability Beyond Disability home page | La page d’accueil d’Ability Beyond Disability | الصفحة الرئيسية لموقع Ability Beyond Disability |  |
| homePage.work.items.little-hafiz.line | A Flutter app that helps children and adults memorise the Quran, verse by verse. | Une application Flutter qui aide enfants et adultes à mémoriser le Coran, verset par verset. | تطبيق Flutter يساعد الأطفال والكبار على حفظ القرآن آيةً آية. |  |
| homePage.work.items.little-hafiz.sector | EdTech | EdTech | تقنيات التعليم |  |
| homePage.work.items.little-hafiz.platform | Mobile | Mobile | جوال |  |
| homePage.work.items.little-hafiz.alts.0 | The memorisation path in Little Hafiz | Le parcours de mémorisation de Little Hafiz | مسار الحفظ في Little Hafiz |  |
| homePage.work.items.little-hafiz.alts.1 | The Little Hafiz home screen | L’écran d’accueil de Little Hafiz | الشاشة الرئيسية في Little Hafiz |  |
| homePage.work.items.sahafood.line | One Flutter app for customers, chefs and drivers, on a NestJS and PostgreSQL API. | Une seule application Flutter pour clients, chefs et livreurs, sur une API NestJS et PostgreSQL. | تطبيق Flutter واحد للزبائن والطهاة وعمال التوصيل، على واجهة برمجية مبنية بـNestJS وPostgreSQL. |  |
| homePage.work.items.sahafood.sector | Foodtech | Foodtech | توصيل الطعام |  |
| homePage.work.items.sahafood.platform | Mobile | Mobile | جوال |  |
| homePage.work.items.sahafood.alts.0 | Restaurants on the SahaFood home screen | Les restaurants sur l’écran d’accueil de SahaFood | المطاعم على الشاشة الرئيسية في SahaFood |  |
| homePage.work.items.sahafood.alts.1 | A restaurant menu in SahaFood | La carte d’un restaurant dans SahaFood | قائمة طعام مطعم في SahaFood |  |
| homePage.work.items.tradevirtual.line | Crypto trading practice with simulated funds, live prices and a leaderboard. | S’entraîner au trading crypto avec des fonds simulés, des cours en direct et un classement. | تدرّب على تداول العملات الرقمية بأموال افتراضية وأسعار حيّة ولوحة صدارة. |  |
| homePage.work.items.tradevirtual.sector | Fintech | Fintech | التقنية المالية |  |
| homePage.work.items.tradevirtual.platform | Web | Web | ويب |  |
| homePage.work.items.tradevirtual.alts.0 | Placing a trade order in TradeVirtual | Passer un ordre dans TradeVirtual | تنفيذ أمر تداول في TradeVirtual |  |
| homePage.work.moreItems.smart-hunter.sector | Cybersecurity | Cybersécurité | الأمن السيبراني |  |
| homePage.work.moreItems.smart-hunter.platform | AI/ML | IA/ML | الذكاء الاصطناعي |  |
| homePage.work.moreItems.thodz-builder.sector | SaaS | SaaS | SaaS |  |
| homePage.work.moreItems.thodz-builder.platform | Web | Web | ويب |  |
| homePage.work.moreItems.djalil-location.sector | Rental | Location | تأجير السيارات |  |
| homePage.work.moreItems.djalil-location.platform | Desktop | Desktop | سطح المكتب |  |
| homePage.work.moreItems.thodz-social.name | THODZ Social | THODZ Social | THODZ Social |  |
| homePage.work.moreItems.thodz-social.sector | Social | Réseau social | شبكة اجتماعية |  |
| homePage.work.moreItems.thodz-social.platform | Web | Web | ويب |  |
| homePage.work.moreItems.dentidz-dental-booking.sector | Healthcare | Santé | الصحة |  |
| homePage.work.moreItems.dentidz-dental-booking.platform | SaaS | SaaS | SaaS |  |
| homePage.work.moreItems.education-centre-management.sector | Education | Éducation | التعليم |  |
| homePage.work.moreItems.education-centre-management.platform | Web | Web | ويب |  |
| homePage.work.moreItems.surgeon-digital-clinic.sector | Healthcare | Santé | الصحة |  |
| homePage.work.moreItems.surgeon-digital-clinic.platform | Web | Web | ويب |  |
| homePage.work.moreItems.id-verification-pipeline.sector | Computer vision | Vision par ordinateur | الرؤية الحاسوبية |  |
| homePage.work.moreItems.id-verification-pipeline.platform | AI/ML | IA/ML | الذكاء الاصطناعي |  |
| homePage.work.moreItems.chronic-disease-monitoring.sector | Healthtech | E-santé | التقنية الصحية |  |
| homePage.work.moreItems.chronic-disease-monitoring.platform | Web | Web | ويب |  |
| homePage.work.moreItems.onyxia-jewelry.sector | Retail | Commerce | التجارة |  |
| homePage.work.moreItems.onyxia-jewelry.platform | Web | Web | ويب |  |
| homePage.work.moreItems.sotex.sector | Retail | Commerce | التجارة |  |
| homePage.work.moreItems.sotex.platform | Web | Web | ويب |  |
| homePage.work.moreItems.gensior.sector | Healthcare | Santé | الصحة |  |
| homePage.work.moreItems.gensior.platform | Web | Web | ويب |  |
| homePage.work.moreItems.focuslock.sector | Productivity | Productivité | الإنتاجية |  |
| homePage.work.moreItems.focuslock.platform | Desktop | Desktop | سطح المكتب |  |
| homePage.openSource.title | Open source on pub.dev | Open source sur pub.dev | برمجيات مفتوحة المصدر على pub.dev |  |
| homePage.openSource.lead | Flutter and Dart packages from our verified publisher, thodz.com. | Des packages Flutter et Dart publiés par notre éditeur vérifié, thodz.com. | حزم Flutter وDart من حساب الناشر الموثَّق لدينا، thodz.com. |  |
| homePage.openSource.all | All packages on pub.dev | Tous les packages sur pub.dev | كل الحزم على pub.dev |  |
| homePage.openSource.tabsLabel | Package groups | Groupes de packages | مجموعات الحزم |  |
| homePage.openSource.points | pub points, {date} | pub points, {date} | نقاط pub، {date} | {date} is the month and year of `PUB_POINTS_SNAPSHOT` in lib/content.js (December 2026 / décembre 2026 / ديسمبر 2026) |
| homePage.openSource.groups.ui | Flutter UI | Interface Flutter | واجهات Flutter |  |
| homePage.openSource.groups.tools | Developer tools | Outils de développement | أدوات المطوّرين |  |
| homePage.openSource.groups.reliability | Reliability | Fiabilité | الموثوقية |  |
| homePage.statement.label | Our terms | Nos conditions | شروطنا |  |
| homePage.statement.text | You own the hosting, the domains and the accounts. We reply within an hour in working hours, and the first month of support is free. | L’hébergement, les domaines et les comptes sont à vous. Nous répondons dans l’heure en heures ouvrées, et le premier mois de support est offert. | الاستضافة والنطاقات والحسابات ملكك. نردّ خلال ساعة في أوقات العمل، والشهر الأول من الدعم مجاني. |  |
| homePage.engage.title | Four ways to work with us | Quatre façons de travailler avec nous | أربع طرق للعمل معنا |  |
| homePage.engage.from | Projects from | Projets à partir de | المشاريع تبدأ من |  |
| homePage.engage.price | ${n} | {n} $ | ${n} |  |
| homePage.team.title | The people on your project | Les personnes sur votre projet | الفريق الذي يعمل على مشروعك |  |
| homePage.team.label | Team | Équipe | الفريق |  |
| homePage.team.prev | Previous person | Personne précédente | الشخص السابق |  |
| homePage.team.next | Next person | Personne suivante | الشخص التالي |  |
| homePage.team.photoToCome | Photo to come | Photo à venir | الصورة قريبًا |  |
| homePage.team.linkedin | {name} on LinkedIn | {name} sur LinkedIn | {name} على LinkedIn |  |
| homePage.team.count | {n} of {total}: {name} | {n} sur {total} : {name} | {n} من {total}: {name} |  |
| homePage.faq.title | Common questions | Questions fréquentes | أسئلة شائعة |  |
| homePage.contact.title | Tell us what you need built | Dites-nous ce que vous voulez faire développer | أخبرنا بما تريد أن نبنيه لك |  |
| homePage.contact.book | Book a discovery call | Réserver un appel découverte | احجز مكالمة تعريفية |  |
| team[hatem-telli].role | Founder & Tech Lead | Fondateur et Tech Lead | المؤسس والقائد التقني |  |
| team[hatem-telli].line | Scopes and leads every THODZ engagement; MSc in cryptography and information security. | Cadre et dirige chaque mission THODZ ; titulaire d’un master en cryptographie et sécurité de l’information. | يحدّد نطاق كل مشروع لدى THODZ ويقوده؛ حاصل على ماجستير في التشفير وأمن المعلومات. |  |
| team[hachem-djefafla].role | Co-founder & Mobile Lead Engineer | Cofondateur et Lead Engineer mobile | شريك مؤسس وكبير مهندسي تطبيقات الجوال |  |
| team[hachem-djefafla].line | Leads mobile architecture and core features, and publishes our Flutter packages on pub.dev. | Dirige l’architecture mobile et les fonctionnalités clés, et publie nos packages Flutter sur pub.dev. | يقود بنية تطبيقات الجوال وميزاتها الأساسية، وينشر حزم Flutter الخاصة بنا على pub.dev. |  |
| team[mehdi-der].role | Head of Business Operations & Blockchain Developer | Responsable des opérations et développeur blockchain | رئيس العمليات التجارية ومطوّر بلوكتشين |  |
| team[mehdi-der].line | Runs business operations since 2024 and builds privacy-first blockchain systems in Rust and Move. | Dirige les opérations depuis 2024 et construit des systèmes blockchain respectueux de la vie privée, en Rust et en Move. | يدير العمليات التجارية منذ 2024، ويبني أنظمة بلوكتشين تحمي الخصوصية بلغتي Rust وMove. |  |
| team[sadek-nadji-guettaf].role | Backend Lead & DevOps | Lead backend et DevOps | قائد الواجهة الخلفية وDevOps |  |
| team[sadek-nadji-guettaf].line | Leads backend and DevOps, and helped ship THODZ Drop. | Dirige le backend et le DevOps, et a participé à la livraison de THODZ Drop. | يقود الواجهة الخلفية وDevOps، وشارك في إطلاق THODZ Drop. |  |
| team[abdeslem-merabti].role | Security Operations Lead | Responsable des opérations de sécurité | قائد عمليات الأمن |  |
| team[akram-belhadi].role | Data Analyst & AI Specialist | Data analyst et spécialiste IA | محلّل بيانات ومتخصّص في الذكاء الاصطناعي |  |
| team[akram-belhadi].line | Computer vision and data work at THODZ since 2022. | Vision par ordinateur et données chez THODZ depuis 2022. | يعمل على الرؤية الحاسوبية والبيانات في THODZ منذ 2022. |  |
| team[seifeddine-ch].role | Full Stack Developer | Développeur full-stack | مطوّر ويب متكامل (Full Stack) |  |
| team[seifeddine-ch].line | Built DentiDZ, the surgeon’s triage platform and the education centre platform. | A construit DentiDZ, la plateforme de triage du chirurgien et la plateforme des centres de formation. | بنى DentiDZ، ومنصة الفرز الطبي للجرّاح، ومنصة المراكز التعليمية. |  |
| openSource[ui_memory].line | Remembers scroll, tabs and pages across restarts. | Retient le défilement, les onglets et les pages d’un redémarrage à l’autre. | يحفظ موضع التمرير والتبويبات والصفحات بعد إعادة التشغيل. |  |
| openSource[expressive_press].line | Material 3 Expressive press on any widget. | L’effet de pression Material 3 Expressive sur n’importe quel widget. | تأثير الضغط من Material 3 Expressive على أي عنصر واجهة. |  |
| openSource[api_overlay_toast].line | Toasts built from REST and WebSocket payloads. | Des toasts construits à partir de données REST et WebSocket. | إشعارات منبثقة تُبنى من بيانات REST وWebSocket. |  |
| openSource[form_draft].line | Keeps form drafts when the app is killed. | Garde les brouillons de formulaire quand l’application est fermée de force. | يحتفظ بمسودّات النماذج حين يُغلَق التطبيق قسرًا. |  |
| openSource[hijri_toolkit].line | Hijri dates, in Arabic or English. | Dates de l’hégire, en arabe ou en anglais. | التاريخ الهجري بالعربية أو بالإنجليزية. |  |
| openSource[layercraft].line | Generates Clean Architecture and BLoC features. | Génère des fonctionnalités Clean Architecture et BLoC. | يولّد ميزات وفق Clean Architecture وBLoC. |  |
| openSource[flutter_mobile_doctor].line | Finds Android and iOS setup problems. | Détecte les problèmes de configuration Android et iOS. | يكشف مشكلات إعداد Android وiOS. |  |
| openSource[archlens].line | Picks the tests a branch affects. | Sélectionne les tests concernés par une branche. | يختار الاختبارات التي يمسّها فرع ما. |  |
| openSource[leak_radar_pro].line | Catches memory leaks on the device. | Repère les fuites de mémoire sur l’appareil. | يرصد تسرّب الذاكرة على الجهاز نفسه. |  |
| openSource[operation_recovery].line | Recovers operations with uncertain outcomes. | Reprend les opérations dont l’issue est incertaine. | يستعيد العمليات التي لا تُعرف نتيجتها. |  |
| openSource[invalidation_coordinator].line | Batches keyed invalidations safely. | Regroupe sans risque les invalidations par clé. | يجمع عمليات الإبطال حسب المفتاح بأمان. |  |
| openSource[push_permission_flow].line | A testable notification permission flow. | Un parcours d’autorisation des notifications, testable. | مسار لطلب إذن الإشعارات قابل للاختبار. |  |
| engagements[Fixed scope].name | Fixed scope | Périmètre fixe | نطاق ثابت |  |
| engagements[Fixed scope].line | One written scope and one price, built in sprints with a demo after each. | Un périmètre écrit et un prix, réalisés en sprints avec une démo après chacun. | نطاق عمل مكتوب وسعر واحد، يُنفَّذ على مراحل قصيرة مع عرض توضيحي بعد كل مرحلة. |  |
| engagements[Dedicated team].name | Dedicated team | Équipe dédiée | فريق مخصّص |  |
| engagements[Dedicated team].line | Engineers and designers who work only on your product. | Des ingénieurs et des designers qui travaillent uniquement sur votre produit. | مهندسون ومصمّمون يعملون على منتجك وحده. |  |
| engagements[Team extension].name | Team extension | Extension d’équipe | توسيع الفريق |  |
| engagements[Team extension].line | Our engineers join your team and work in your tools. | Nos ingénieurs rejoignent votre équipe et travaillent dans vos outils. | ينضمّ مهندسونا إلى فريقك ويعملون بأدواتك. |  |
| engagements[Monthly retainer].name | Monthly retainer | Forfait mensuel | اشتراك شهري |  |
| engagements[Monthly retainer].line | A set of hours each month for changes, fixes and support. | Un volume d’heures chaque mois pour les évolutions, les correctifs et le support. | عدد محدّد من الساعات كل شهر للتعديلات والإصلاحات والدعم. |  |
| faq[start].q | How does a project start? | Comment démarre un projet ? | كيف يبدأ المشروع؟ |  |
| faq[start].a | A free discovery call, then a written scope, team and quote. | Par un appel découverte gratuit, puis un périmètre, une équipe et un devis écrits. | بمكالمة تعريفية مجانية، ثم نطاق عمل مكتوب وفريق وعرض سعر. |  |
| faq[cost].q | What does it cost? | Combien ça coûte ? | كم يكلّف المشروع؟ |  |
| faq[cost].a | Projects start from $200. Pay by card, PayPal or bank transfer. | Les projets commencent à partir de 200 $. Paiement par carte, PayPal ou virement bancaire. | تبدأ المشاريع من $200. الدفع بالبطاقة أو PayPal أو التحويل البنكي. |  |
| faq[ownership].q | Who owns what you build? | À qui appartient ce que vous développez ? | لمن تعود ملكية ما تبنونه؟ |  |
| faq[ownership].a | Hosting, domains and accounts are yours; who owns the code depends on the engagement model. NDA on request. | L’hébergement, les domaines et les comptes sont à vous ; la propriété du code dépend du mode de collaboration. NDA sur demande. | الاستضافة والنطاقات والحسابات ملكك، أما ملكية الكود فتتبع نموذج التعاقد. نوقّع اتفاقية عدم إفصاح (NDA) عند الطلب. |  |
| faq[reply].q | How fast do you reply? | En combien de temps répondez-vous ? | ما سرعة ردّكم؟ |  |
| faq[reply].a | Within an hour in working hours, always within a day. | Dans l’heure en heures ouvrées, et toujours sous 24 heures. | خلال ساعة في أوقات العمل، ودائمًا خلال 24 ساعة. |  |
| faq[after-launch].q | What happens after launch? | Que se passe-t-il après le lancement ? | ماذا بعد الإطلاق؟ |  |
| faq[after-launch].a | The first month of support is free, then it is half price. | Le premier mois de support est offert, puis il est à moitié prix. | الشهر الأول من الدعم مجاني، ثم يصبح بنصف السعر. |  |

## About

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| aboutPage.metaTitle | About: an engineering studio in Algiers | À propos : studio de développement logiciel à Alger | من نحن: شركة برمجة في الجزائر العاصمة | fr: (brand + home term) / ar: شركة برمجة |
| aboutPage.metaDescription | THODZ SOLUTIONS is a full-stack engineering studio in Algiers, working remotely with clients worldwide. Meet the people on your project. | THODZ SOLUTIONS, studio de développement logiciel sur mesure fondé à Alger en 2022 : 7 à 10 personnes qui travaillent à distance. Rencontrez l’équipe. | THODZ SOLUTIONS شركة برمجة في الجزائر العاصمة تأسست عام 2022، يعمل فريقها المكوّن من 7 إلى 10 أشخاص عن بُعد مع عملاء حول العالم. تعرّف على أفراد فريقنا. | fr: développement logiciel sur mesure / ar: شركة برمجة |
| aboutPage.ogDescription | A full-stack engineering studio in Algiers, and the people behind it. | Un studio d’ingénierie full-stack à Alger, et les personnes qui le font tourner. | استوديو هندسة برمجيات متكامل في الجزائر العاصمة، والأشخاص الذين يعملون فيه. |  |
| aboutPage.title | Engineers in Algiers, working worldwide | Des ingénieurs à Alger, pour des clients du monde entier | مهندسون في الجزائر العاصمة، يعملون مع عملاء حول العالم |  |
| aboutPage.lead | THODZ SOLUTIONS is a full-stack engineering studio in Algiers, founded in 2022. We are a team of 7 to 10 and work remotely with clients worldwide. | THODZ SOLUTIONS est un studio d’ingénierie full-stack à Alger, fondé en 2022. Notre équipe de 7 à 10 personnes travaille à distance avec des clients du monde entier. | THODZ SOLUTIONS استوديو هندسة برمجيات متكامل في الجزائر العاصمة، تأسّس عام 2022. نحن فريق من 7 إلى 10 أشخاص، ونعمل عن بُعد مع عملاء حول العالم. |  |
| aboutPage.valuesTitle | How we work | Notre façon de travailler | طريقتنا في العمل |  |
| aboutPage.processTitle | How a project runs | Le déroulé d’un projet | كيف يسير المشروع |  |
| aboutPage.contactTitle | Tell us what you need built | Dites-nous ce que vous voulez faire développer | أخبرنا بما تريد أن نبنيه لك |  |
| values[No account managers].title | No account managers | Pas de chargé de compte | بلا مديري حسابات |  |
| values[No account managers].description | You talk to the engineers writing the code. | Vous parlez aux ingénieurs qui écrivent le code. | تتحدّث مباشرة مع المهندسين الذين يكتبون الكود. |  |
| values[Documented].title | Documented | Documenté | كل شيء موثَّق |  |
| values[Documented].description | Every engagement gets a documented architecture and a runbook. | Chaque mission livre une architecture documentée et un runbook. | كل مشروع يحصل على بنية موثّقة ودليل تشغيل (runbook). |  |
| values[Reachable after launch].title | Reachable after launch | Joignable après le lancement | متاحون بعد الإطلاق |  |
| values[Reachable after launch].description | An engineer stays reachable after the system ships, not a handoff to a support queue. | Un ingénieur reste joignable après la mise en ligne, sans renvoi vers une file de support. | يبقى مهندس على تواصل معك بعد إطلاق النظام، دون تحويلك إلى طابور دعم. |  |
| timeline[01].title | A free discovery call. | Un appel découverte gratuit. | مكالمة تعريفية مجانية. |  |
| timeline[01].text | We talk through what you need built. | Nous faisons le point sur ce que vous voulez faire développer. | نتحدّث عمّا تريد أن نبنيه لك. |  |
| timeline[02].title | A written scope, team and quote. | Un périmètre, une équipe et un devis écrits. | نطاق عمل مكتوب وفريق وعرض سعر. |  |
| timeline[02].text | You see what will be built, who will build it and what it costs. | Vous savez ce qui sera construit, par qui, et à quel prix. | تعرف ما الذي سيُبنى، ومن سيبنيه، وكم يكلّف. |  |
| timeline[03].title | We build in sprints. | Nous développons en sprints. | نبني على مراحل قصيرة. |  |
| timeline[03].text | Work moves in sprints, with regular demos along the way. | Le travail avance en sprints, avec des démos régulières en cours de route. | يتقدّم العمل على مراحل قصيرة (sprints)، مع عروض توضيحية منتظمة طوال المشروع. |  |
| timeline[04].title | We launch. | Nous mettons en ligne. | نُطلق المشروع. |  |
| timeline[04].text | The project goes live, and the hosting, domains and accounts stay yours. | Le projet est lancé, et l’hébergement, les domaines et les comptes restent à vous. | يصبح المشروع متاحًا، وتبقى الاستضافة والنطاقات والحسابات ملكك. |  |
| timeline[05].title | Ongoing support. | Un support continu. | دعم مستمر. |  |
| timeline[05].text | The first month of support is free. In the months after, support is 50% off. | Le premier mois de support est offert. Les mois suivants, le support bénéficie de 50 % de remise. | الشهر الأول من الدعم مجاني، وفي الأشهر التالية تحصل على خصم 50% على الدعم. |  |

## Pricing

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| pricingPage.metaTitle | Pricing: projects from $200 | Tarifs de développement d’application : dès 200 $ | أسعار برمجة التطبيقات: مشاريع من $200 | fr: prix / tarifs développement application / ar: أسعار برمجة التطبيقات |
| pricingPage.metaDescription | Projects start from $200. Four ways to work with THODZ SOLUTIONS, how support is priced, how you pay, and what you own. | Prix du développement d’application et de logiciel : projets dès 200 $, quatre modes de collaboration, support, paiement et propriété. Demandez un devis. | أسعار برمجة التطبيقات والمواقع لدى THODZ SOLUTIONS: مشاريع تبدأ من $200، وأربع طرق للتعاون، وتسعير الدعم، وطرق الدفع، وما تملكه. اطلب عرض سعر لمشروعك. | fr: prix développement application / ar: أسعار برمجة التطبيقات |
| pricingPage.ogDescription | Projects from $200, four ways to work with us, and the terms behind them. | Projets dès 200 $, quatre façons de travailler avec nous, et les conditions qui vont avec. | مشاريع تبدأ من $200، وأربع طرق للعمل معنا، والشروط التي ترافقها. |  |
| pricingPage.title | Projects from $200 | Des projets à partir de 200 $ | مشاريع تبدأ من $200 |  |
| pricingPage.lead | Every project starts with a free discovery call, then a written scope, team and quote. Pick the way of working that fits. | Chaque projet commence par un appel découverte gratuit, puis un périmètre, une équipe et un devis écrits. Choisissez le mode de collaboration qui vous convient. | يبدأ كل مشروع بمكالمة تعريفية مجانية، ثم نطاق عمل مكتوب وفريق وعرض سعر. اختر طريقة العمل التي تناسبك. |  |
| pricingPage.terms.title | What comes with it | Ce qui est inclus | ما يشمله ذلك |  |
| pricingPage.terms.items.0.label | Support | Support | الدعم |  |
| pricingPage.terms.items.0.text | The first month of support is free. In the months after, support is 50% off. | Le premier mois de support est offert. Les mois suivants, le support bénéficie de 50 % de remise. | الشهر الأول من الدعم مجاني، وفي الأشهر التالية تحصل على خصم 50% على الدعم. |  |
| pricingPage.terms.items.1.label | Replies | Réponses | الردود |  |
| pricingPage.terms.items.1.text | We reply within an hour in working hours, and always under 24 hours. | Nous répondons dans l’heure en heures ouvrées, et toujours sous 24 heures. | نردّ خلال ساعة في أوقات العمل، ودائمًا في أقل من 24 ساعة. |  |
| pricingPage.terms.items.2.label | Payment | Paiement | الدفع |  |
| pricingPage.terms.items.2.text | Pay by Visa, Mastercard, PayPal, bank transfer and others. | Payez par Visa, Mastercard, PayPal, virement bancaire ou par d’autres moyens. | ادفع عبر Visa أو Mastercard أو PayPal أو التحويل البنكي أو غيرها. |  |
| pricingPage.terms.items.3.label | Ownership | Propriété | الملكية |  |
| pricingPage.terms.items.3.text | You always own the hosting, domains and accounts. Who owns the source code depends on the engagement model. | L’hébergement, les domaines et les comptes vous appartiennent toujours. La propriété du code source dépend du mode de collaboration. | الاستضافة والنطاقات والحسابات ملكك دائمًا. أما ملكية الكود المصدري فتتبع نموذج التعاقد. |  |
| pricingPage.terms.items.4.label | Confidentiality | Confidentialité | السرّية |  |
| pricingPage.terms.items.4.text | We sign an NDA on request. | Nous signons un accord de confidentialité (NDA) sur demande. | نوقّع اتفاقية عدم إفصاح (NDA) عند الطلب. |  |
| pricingPage.faqTitle | Pricing questions | Questions sur les tarifs | أسئلة عن الأسعار |  |
| pricingPage.contactTitle | Tell us what you need built | Dites-nous ce que vous voulez faire développer | أخبرنا بما تريد أن نبنيه لك |  |

## Contact

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| contact.metaTitle | Contact: book a free discovery call | Contact : appel découverte gratuit | تواصل معنا: احجز مكالمة تعريفية مجانية |  |
| contact.metaDescription | Email, call or message THODZ SOLUTIONS on WhatsApp to book a free discovery call. We reply within an hour in working hours, and always within 24 hours. | Contactez THODZ, développement logiciel sur mesure, par e-mail, téléphone ou WhatsApp. Réponse dans l’heure en heures ouvrées. Réservez un appel gratuit. | تواصل مع THODZ، شركة برمجة في الجزائر، عبر البريد أو الهاتف أو WhatsApp. نردّ خلال ساعة في أوقات العمل، ودائمًا خلال 24 ساعة. احجز مكالمتك الأولى المجانية. | fr: développement logiciel sur mesure / ar: شركة برمجة |
| contactPage.subject | Discovery call | Appel découverte | مكالمة تعريفية |  |
| contactPage.title | Book a discovery call | Réserver un appel découverte | احجز مكالمة تعريفية |  |
| contactPage.lead | Tell us what you need built, and we will set up a discovery call. | Dites-nous ce que vous voulez faire développer, et nous organisons un appel découverte. | أخبرنا بما تريد أن نبنيه لك، وسنحدّد موعدًا لمكالمة تعريفية. |  |
| contactPage.emailLabel | Email | E-mail | البريد الإلكتروني |  |
| contactPage.emailAction | Email us | Nous écrire | راسلنا |  |
| contactPage.callLabel | Phone | Téléphone | الهاتف |  |
| contactPage.whatsappLabel | WhatsApp | WhatsApp | WhatsApp |  |
| contactPage.locationLabel | Where | Où | المكان |  |
| contactPage.location | Algiers, Algeria (UTC+1), working remotely. | Alger, Algérie (UTC+1), travail à distance. | الجزائر العاصمة، الجزائر (UTC+1)، نعمل عن بُعد. |  |
| contactPage.replyLabel | Reply time | Délai de réponse | مدة الرد |  |
| contactPage.reply | Within an hour in working hours, and always within 24 hours. | Dans l’heure en heures ouvrées, et toujours sous 24 heures. | خلال ساعة في أوقات العمل، ودائمًا خلال 24 ساعة. |  |
| contactPage.free | The first call is free. | Le premier appel est gratuit. | المكالمة الأولى مجانية. |  |

## Services index

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| services.metaTitle | Software engineering services | Services de développement logiciel sur mesure | خدمات تطوير البرمجيات | fr: développement logiciel sur mesure : nos services / ar: خدمات تطوير البرمجيات |
| services.metaDescription | Nine disciplines under one accountable team: web, mobile, desktop, DevOps, security, AI/ML, automation, UI/UX and technical consulting. | Neuf services : web, mobile, desktop, DevOps, cybersécurité, IA, automatisation, UI/UX et conseil, par une seule et même équipe responsable. Découvrez-les. | خدمات تطوير البرمجيات في تسعة تخصصات: الويب، والجوال، وسطح المكتب، وDevOps، والأمن، والذكاء الاصطناعي، والأتمتة، والتصميم، والاستشارات التقنية. اكتشفها. | fr: (services list) / ar: خدمات تطوير البرمجيات |
| servicesPage.book | Book a discovery call | Réserver un appel découverte | احجز مكالمة تعريفية |  |

## Service pages (meta only; page prose unchanged)

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| servicePages.web-development.metaTitle | Web development company in Algiers | Agence de développement web à Alger | شركة تصميم مواقع وتطوير ويب | fr: agence de développement web / ar: شركة تصميم مواقع |
| servicePages.web-development.metaDescription | Full-stack web development in Algiers: React and Next.js front ends on Postgres-backed APIs, built to be handed over and run by your own team. | Agence de développement web à Alger : front-ends React et Next.js sur des API PostgreSQL, conçus pour être repris par votre équipe. Réservez un appel. | شركة تصميم مواقع وتطوير ويب في الجزائر العاصمة: واجهات React وNext.js على واجهات برمجية مع PostgreSQL، مبنية ليتسلّمها فريقك. احجز مكالمة تعريفية مجانية. | fr: agence de développement web / ar: شركة تصميم مواقع |
| servicePages.mobile-app-development.metaTitle | Mobile app development in Algiers | Développement d’application mobile Flutter | تصميم تطبيقات الجوال وبرمجتها | fr: développement application mobile / ar: تصميم تطبيقات / برمجة تطبيقات |
| servicePages.mobile-app-development.metaDescription | Flutter apps for iOS and Android, built offline-first for real network conditions and shipped to both stores — not handed over as a Figma file. | Développement d’application mobile Flutter pour iOS et Android, hors ligne d’abord pour de vrais réseaux, publiée sur les deux stores. Réservez un appel. | تصميم تطبيقات الجوال وبرمجتها بـFlutter لنظامي iOS وAndroid، تعمل دون اتصال أولًا في ظروف شبكة حقيقية وتُنشر في المتجرين. احجز الآن مكالمة تعريفية مجانية. | fr: développement application mobile / ar: تصميم تطبيقات / برمجة تطبيقات |
| servicePages.desktop-software.metaTitle | Custom desktop software development | Développement de logiciel de bureau sur mesure | برامج سطح المكتب حسب الطلب | fr: développement de logiciel de bureau sur mesure / ar: برامج سطح المكتب |
| servicePages.desktop-software.metaDescription | Offline-first Windows, macOS and Linux apps on a local database, for counters and workshops where the cloud is not an option. | Développement de logiciel de bureau sur mesure : Windows, macOS et Linux, hors ligne d’abord, pour les comptoirs, ateliers et environnements réglementés. | برامج سطح المكتب حسب الطلب لأنظمة Windows وmacOS وLinux، تعمل دون اتصال أولًا على قاعدة بيانات محلية، للمحالّ والورش والبيئات المنظَّمة. احجز مكالمة الآن. | fr: développement de logiciel de bureau sur mesure / ar: برامج سطح المكتب |
| servicePages.devops.metaTitle | DevOps and cloud infrastructure consulting | DevOps et infrastructure cloud | DevOps والبنية التحتية السحابية | fr: DevOps et infrastructure cloud / ar: DevOps والبنية التحتية السحابية |
| servicePages.devops.metaDescription | CI/CD, containers and infrastructure-as-code, with deploys measured in minutes and a rollback path that has actually been tested. | DevOps et infrastructure cloud : CI/CD, conteneurs et infrastructure-as-code, des déploiements en minutes et un retour arrière testé. Réservez un appel. | DevOps والبنية التحتية السحابية: تكامل ونشر مستمرّان، وحاويات، وبنية مُعرَّفة بالكود، مع نشر يُقاس بالدقائق ومسار تراجع مُجرَّب. احجز مكالمة تعريفية الآن. | fr: DevOps et infrastructure cloud / ar: DevOps والبنية التحتية السحابية |
| servicePages.cybersecurity.metaTitle | Cybersecurity and secure architecture | Audit cybersécurité et architecture sécurisée | الأمن السيبراني والبنية الآمنة | fr: audit cybersécurité / ar: الأمن السيبراني |
| servicePages.cybersecurity.metaDescription | Threat modelling, hardening and secure-by-default architecture, led by an engineer with a master’s in cryptography and information security. | Audit cybersécurité, modélisation des menaces et durcissement, menés par un ingénieur diplômé d’un master en cryptographie et sécurité. Réservez un appel. | الأمن السيبراني لأنظمتك: نمذجة التهديدات والتحصين وبنية آمنة افتراضيًّا، بقيادة مهندس يحمل ماجستير في التشفير وأمن المعلومات. احجز مكالمة تعريفية مجانية. | fr: audit cybersécurité / ar: الأمن السيبراني |
| servicePages.ai-ml.metaTitle | Applied AI and machine learning | Intelligence artificielle pour l’entreprise | الذكاء الاصطناعي للشركات | fr: intelligence artificielle entreprise / ar: الذكاء الاصطناعي للشركات |
| servicePages.ai-ml.metaDescription | Applied ML shipped to production: computer vision, forecasting and LLM-backed workflows, including models that run on-device rather than in a cloud API. | Intelligence artificielle en entreprise, en production : vision par ordinateur, prévision, workflows LLM et modèles sur l’appareil. Réservez un appel. | الذكاء الاصطناعي للشركات في الإنتاج: رؤية حاسوبية، وتنبّؤ، وتدفّقات تعتمد النماذج اللغوية، بما فيها نماذج تعمل على الجهاز نفسه. احجز مكالمة تعريفية الآن. | fr: intelligence artificielle entreprise / ar: الذكاء الاصطناعي للشركات |
| servicePages.automation.metaTitle | Business process automation development | Automatisation des processus métier | أتمتة العمليات وسير العمل | fr: automatisation des processus / ar: أتمتة العمليات |
| servicePages.automation.metaDescription | Replace manual work with pipelines that survive failure: data sync, reporting and internal tooling that retries instead of stopping silently. | Automatisation des processus : synchronisation de données, reporting et outils internes qui réessaient et alertent au lieu de se taire. Réservez un appel. | أتمتة العمليات للشركات: مزامنة البيانات، والتقارير، وأدوات داخلية تعيد المحاولة وتنبّهك عند الخلل بدل أن تتوقّف بصمت. احجز الآن مكالمة تعريفية مجانية. | fr: automatisation des processus / ar: أتمتة العمليات |
| servicePages.ui-ux-design.metaTitle | UI/UX design for software products | Conception UI/UX pour produits logiciels | تصميم واجهة المستخدم وتجربته | fr: conception UI/UX / ar: تصميم واجهة المستخدم |
| servicePages.ui-ux-design.metaDescription | Interface design for the people who use it daily: design systems in tokens, accessible by default, and genuine right-to-left layouts for Arabic. | Conception UI/UX pour ceux qui s’en servent chaque jour : design system en tokens, accessible, vraie mise en page de droite à gauche. Réservez un appel. | تصميم واجهة المستخدم لمن يستخدمها كل يوم: أنظمة تصميم قائمة على الرموز، وإتاحة افتراضية، وتخطيط حقيقي من اليمين إلى اليسار للعربية. احجز مكالمة تعريفية. | fr: conception UI/UX / ar: تصميم واجهة المستخدم |
| servicePages.technical-consulting.metaTitle | Technical due diligence and review | Conseil technique en développement logiciel | استشارات تقنية في تطوير البرمجيات | fr: conseil technique en développement logiciel / ar: استشارات تقنية في تطوير البرمجيات |
| servicePages.technical-consulting.metaDescription | Architecture review, code audit and technical due diligence for leadership teams who need an answer they can act on, not a deck. | Conseil technique en développement logiciel : revue d’architecture, audit de code et due diligence, avec une réponse écrite exploitable. Réservez un appel. | استشارات تقنية في تطوير البرمجيات: مراجعة البنية، وتدقيق الكود، وعناية تقنية واجبة، مع إجابة مكتوبة يمكن أن تُبنى عليها قراراتك. احجز مكالمة تعريفية الآن. | fr: conseil technique en développement logiciel / ar: استشارات تقنية في تطوير البرمجيات |

## Work index and case studies (short names and meta descriptions; case study prose unchanged)

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| work.metaTitle | Case studies: web, mobile and desktop | Réalisations : projets web, mobile et logiciels | أعمالنا: مشاريع مواقع وتطبيقات وبرمجيات | fr: réalisations / ar: أعمالنا |
| work.metaDescription | Software we built and shipped: retail, healthtech, fintech, logistics, edtech and applied computer vision, with screenshots of what went live. | Nos réalisations : sites web, applications mobiles et logiciels livrés pour le commerce, la santé, la fintech, la logistique et l’éducation. Découvrez-les. | أعمالنا: مشاريع مواقع وتطبيقات جوال وبرمجيات سلّمناها في التجارة والصحة والتقنية المالية واللوجستيات والتعليم، مع لقطات شاشة حقيقية. تصفّح دراسات الحالة. | fr: réalisations / ar: أعمالنا |
| caseStudies.dentidz-dental-booking.name | DentiDZ | DentiDZ | DentiDZ |  |
| caseStudies.dentidz-dental-booking.metaDescription | A multi-tenant dental booking platform for Algeria: a Flutter patient app, an Arabic clinic dashboard and deposits that cut no-shows. | Plateforme de rendez-vous dentaires multi-cabinets en Algérie : app patient Flutter, back-office arabe, acomptes contre les absences. Lisez l’étude de cas. | منصة متعددة العيادات لحجز مواعيد طب الأسنان في الجزائر: تطبيق Flutter للمرضى، ولوحة تحكم عربية للعيادة، وعربون يقلّل الغيابات. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.education-centre-management.name | Education centre platform | Plateforme pour centres de formation | منصة المراكز التعليمية |  |
| caseStudies.education-centre-management.metaDescription | A platform for tutoring and training centres: courses, teachers, announcements and a public site, all run from one Arabic admin. | Plateforme pour centres de soutien et de formation : cours, enseignants, actualités et site public, depuis une seule administration. Lisez l’étude de cas. | منصة لمراكز الدعم المدرسي والتكوين: الدورات والأساتذة والأخبار وموقع عام، تُدار كلها من لوحة إدارة واحدة، مع بوابة خاصة بكل أستاذ. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.surgeon-digital-clinic.name | Surgeon’s digital clinic | Clinique numérique d’un chirurgien | العيادة الرقمية لجرّاح |  |
| caseStudies.surgeon-digital-clinic.metaDescription | A surgeon’s website that books patients, answers them with an AI triage assistant and encrypts their data, run from a private dashboard. | Le site d’un chirurgien digestif en Algérie : prise de rendez-vous, assistant IA qui oriente les patients et tableau de bord privé. Lisez l’étude de cas. | موقع ومنصة مرضى لجرّاح الجهاز الهضمي في الجزائر: حجز المواعيد عبر الإنترنت، ومساعد ذكي يفرز أسئلة المرضى، ولوحة تحكم خاصة بالعيادة. اقرأ دراسة الحالة. |  |
| caseStudies.sadjia-ceram.name | SADJIA CERAM | SADJIA CERAM | SADJIA CERAM |  |
| caseStudies.sadjia-ceram.metaDescription | A digital tile catalogue and real-time price estimator for a retailer in Oran, replacing phone-quoted pricing with self-serve browsing. | Catalogue et estimateur de prix en temps réel pour un vendeur de carrelage à Oran : le client chiffre seul, sans devis au téléphone. Lisez l’étude de cas. | كتالوج منتجات رقمي ومقدّر أسعار فوري لبائع بلاط سيراميك في وهران، يتصفّح فيه الزبون ويحسب التكلفة بنفسه بدل التسعير عبر الهاتف. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.logistics-dashboard.name | Logistics dashboard | Tableau de bord logistique | لوحة اللوجستيات |  |
| caseStudies.logistics-dashboard.metaDescription | A desktop and web dashboard for tracking transportation and distribution operations, packaged as a native app alongside a Supabase-backed web deployment. | Un tableau de bord de transport et de distribution, en application de bureau et sur le web (Supabase) : trajets, coûts et soldes. Lisez l’étude de cas. | لوحة تحكم لتتبّع عمليات النقل والتوزيع، في تطبيق أصلي لسطح المكتب وعلى الويب عبر Supabase: الرحلات وتكاليف الأسطول وأرصدة العملاء. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.ability-beyond-disability.name | Ability Beyond Disability | Ability Beyond Disability | Ability Beyond Disability |  |
| caseStudies.ability-beyond-disability.metaDescription | A bilingual (Arabic/English) landing page showcasing the talents and achievements of people with disabilities across Algeria. | Une landing page bilingue arabe et anglais qui met en valeur les talents et les réalisations des personnes handicapées en Algérie. Lisez l’étude de cas. | صفحة هبوط ثنائية اللغة بالعربية والإنجليزية تعرض مواهب ذوي الإعاقة وإنجازاتهم في مختلف أنحاء الجزائر، بتصميم يناسب اللغتين معًا. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.little-hafiz.name | Little Hafiz | Little Hafiz | Little Hafiz |  |
| caseStudies.little-hafiz.metaDescription | A Flutter Quran memorization app for kids and adults, with verse-by-verse listening, progress tracking, and an installable offline-capable web build. | Application Flutter de mémorisation du Coran pour enfants et adultes : écoute verset par verset, suivi des progrès, web hors ligne. Lisez l’étude de cas. | تطبيق Flutter لحفظ القرآن للأطفال والكبار، مع استماع آية بآية، وتتبّع للتقدّم، ونسخة ويب قابلة للتثبيت تعمل دون اتصال بالإنترنت. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.sahafood.name | SahaFood | SahaFood | SahaFood |  |
| caseStudies.sahafood.metaDescription | A food delivery platform with one Flutter app for customers, restaurant chefs and delivery drivers, backed by a NestJS, PostgreSQL and Redis API. | Livraison de repas : une application Flutter pour les clients, les chefs et les livreurs, sur une API NestJS, PostgreSQL et Redis. Lisez l’étude de cas. | منصة لتوصيل الطعام بتطبيق Flutter واحد للزبائن وطهاة المطاعم وعمال التوصيل، تعمل على واجهة برمجية NestJS مع PostgreSQL وRedis. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.id-verification-pipeline.name | ID card detection pipeline | Détection de cartes d’identité | كشف بطاقات الهوية |  |
| caseStudies.id-verification-pipeline.metaDescription | A computer-vision pipeline that detects, segments, and perspective-corrects Algerian ID cards from a phone camera frame, producing an OCR-ready crop. | Pipeline de vision par ordinateur : détecte, segmente et redresse les cartes d’identité algériennes filmées au téléphone, pour l’OCR. Lisez l’étude de cas. | خط رؤية حاسوبية يكشف بطاقات الهوية الجزائرية من كاميرا الهاتف ويقطّعها ويصحّح منظورها، لينتج صورة جاهزة للتعرّف الضوئي على الحروف. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.tradevirtual.name | TradeVirtual | TradeVirtual | TradeVirtual |  |
| caseStudies.tradevirtual.metaDescription | A gamified platform for practicing cryptocurrency trading with simulated funds: live prices, XP and leaderboards, no real money at risk. | Plateforme ludique pour s’entraîner au trading crypto avec des fonds simulés : cours en direct, XP, classements, sans argent réel. Lisez l’étude de cas. | منصة قائمة على أسلوب الألعاب للتدرّب على تداول العملات الرقمية بأموال افتراضية: أسعار حيّة ونقاط خبرة ولوائح صدارة، دون مخاطرة حقيقية. اقرأ دراسة الحالة. |  |
| caseStudies.smart-hunter.name | SMART-HUNTER | SMART-HUNTER | SMART-HUNTER |  |
| caseStudies.smart-hunter.metaDescription | ML-guided web vulnerability scanner for authorised pentests: maps the app, predicts weak points, confirms SQLi, XSS, CSRF and more. | Scanner de vulnérabilités web guidé par le ML pour pentests autorisés : cartographie l’application, prédit les failles, les confirme. Lisez l’étude de cas. | ماسح آلي لثغرات تطبيقات الويب لاختبارات الاختراق المصرّح بها: يرسم خريطة التطبيق، ويتنبأ بنقاط الضعف بنموذج مدرَّب، ثم يؤكدها بماسحات موجَّهة. اقرأ الحالة. |  |
| caseStudies.thodz-builder.name | THODZ Builder | THODZ Builder | THODZ Builder |  |
| caseStudies.thodz-builder.metaDescription | A drag-and-drop website builder that lets anyone assemble a professional portfolio site from customizable templates, no code required. | Un créateur de sites en glisser-déposer pour assembler un portfolio professionnel à partir de templates personnalisables, sans code. Lisez l’étude de cas. | منشئ مواقع بالسحب والإفلات يتيح لأي شخص تركيب موقع أعمال احترافي من قوالب قابلة للتخصيص، دون أن يكتب أي سطر من الكود، مع حفظ تلقائي. اقرأ دراسة الحالة. |  |
| caseStudies.chronic-disease-monitoring.name | Chronic disease monitoring | Suivi des maladies chroniques | متابعة الأمراض المزمنة |  |
| caseStudies.chronic-disease-monitoring.metaDescription | A role-based web app where patients log health measurements and receive AI-drafted, doctor-reviewed treatment guidance. | Application web à rôles : les patients notent leurs mesures et reçoivent des recommandations écrites par IA, validées par un médecin. Lisez l’étude de cas. | تطبيق ويب بأدوار يسجّل فيه المرضى قياساتهم الصحية ويتلقّون توجيهات علاجية يصوغها الذكاء الاصطناعي ويراجعها طبيب قبل أن تصل إليهم. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.djalil-location.name | Djalil Location | Djalil Location | Djalil Location |  |
| caseStudies.djalil-location.metaDescription | An offline-first Windows app for a car rental business: fleet, clients, bookings and availability on a local database. | Application Windows hors ligne d’abord pour un loueur de voitures : flotte, clients, réservations et disponibilités en base locale. Lisez l’étude de cas. | تطبيق سطح مكتب لنظام Windows يعمل دون اتصال لوكالة تأجير سيارات: الأسطول والزبائن والحجوزات والتوفّر على قاعدة بيانات محلية. اقرأ دراسة الحالة كاملة الآن. |  |
| caseStudies.onyxia-jewelry.name | Onyxia | Onyxia | Onyxia |  |
| caseStudies.onyxia-jewelry.metaDescription | An Arabic storefront for a jewellery brand, with cart, checkout, per-wilaya delivery and an admin the shop runs orders from. | Boutique en arabe pour une marque de bijoux : panier, paiement, livraison par wilaya et administration pour traiter les commandes. Lisez l’étude de cas. | متجر إلكتروني بالعربية لعلامة مجوهرات، مع سلة وإتمام شراء وتوصيل حسب الولاية، ولوحة إدارة يتابع منها الفريق الطلبات ويعالجها. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.sotex.name | Sotex | Sotex | Sotex |  |
| caseStudies.sotex.metaDescription | An Arabic single-product boutique relaunched for whatever is on sale, with every order landing in an admin dashboard. | Boutique en arabe pour un seul produit, relancée à chaque article, du coffret beauté à l’isolation de véhicules, commandes suivies. Lisez l’étude de cas. | متجر بالعربية لمنتج واحد يُعاد إطلاقه لكل ما يُباع، من مجموعة تجميل إلى عازل المركبات، وتصل كل الطلبات إلى لوحة تحكم واحدة. اقرأ دراسة الحالة كاملة الآن. |  |
| caseStudies.gensior.name | Gensior | Gensior | Gensior |  |
| caseStudies.gensior.metaDescription | A German-language site for a pharmaceutical consultancy working in healing-water management, with a product catalogue and an enquiry flow. | Site en allemand pour un cabinet de conseil pharmaceutique spécialisé en gestion des eaux thermales, catalogue et contact inclus. Lisez l’étude de cas. | موقع باللغة الألمانية لمكتب استشارات صيدلانية متخصص في إدارة المياه العلاجية، مع كتالوج منتجات ومسار واضح لإرسال الاستفسارات. اقرأ دراسة الحالة كاملة. |  |
| caseStudies.focuslock.name | Focus Lock | Focus Lock | Focus Lock |  |
| caseStudies.focuslock.metaDescription | A Windows desktop app that keeps games and chosen applications locked until the day’s tasks are done, with XP and levels for finishing them. | Une application Windows qui verrouille jeux et logiciels choisis tant que les tâches du jour ne sont pas faites, avec XP et niveaux. Lisez l’étude de cas. | تطبيق لنظام Windows يُبقي الألعاب والتطبيقات المختارة مقفلة حتى تُنجَز مهام اليوم، ويمنح نقاط خبرة ومستويات عند إتمامها. اقرأ دراسة الحالة كاملة الآن. |  |

## Blog index and legal pages (meta only)

| Key | English | French | Arabic | Target keyword |
| --- | --- | --- | --- | --- |
| blog.metaDescription | Write-ups from systems we actually shipped: the decisions, the constraints, and the parts that were harder than they looked. | Comptes rendus de systèmes réellement livrés : les décisions, les contraintes et les parties plus difficiles qu’elles n’en avaient l’air. Lisez nos notes. | كتابات عن أنظمة سلّمناها فعلًا: القرارات، والقيود، والأجزاء التي كانت أصعب ممّا بدت عليه. |  |
| privacy.metaDescription | What THODZ SOLUTIONS collects when you contact us, why, and how to have it removed. | Ce que THODZ SOLUTIONS voit quand vous nous écrivez, appelez ou contactez sur WhatsApp, pourquoi, combien de temps, et comment l’effacer. Consultez-la. | ما تراه THODZ SOLUTIONS حين تراسلنا أو تتصل بنا أو تكتب لنا على WhatsApp، ولماذا، وكم نحتفظ به، وكيف تطلب حذفه أو تصحيحه منّا. اقرأ سياسة الخصوصية كاملة. |  |
| terms.metaDescription | The terms that govern use of thodz.com and the baseline terms THODZ SOLUTIONS engagements are built on. | Les conditions d’utilisation de thodz.com et le socle des contrats THODZ SOLUTIONS : propriété du travail, périmètre écrit, confidentialité. Lisez-les. | شروط استخدام thodz.com والأسس التي تُبنى عليها عقود THODZ SOLUTIONS: ملكية العمل، ونطاق مكتوب قبل البدء، والسرّية، وما بعد الإطلاق. اقرأ الشروط كاملة. |  |

Notes: the Arabic blog does not exist (no Arabic posts), so `blog.metaDescription` has no Arabic page. For the Arabic short name of Ability Beyond Disability the Latin product name is used (ruling: product names stay Latin); its Arabic case study page keeps the title "رغم إعاقتي أبدع". Tell us if the deck should show that Arabic name instead.
