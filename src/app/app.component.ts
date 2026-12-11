import { Component, inject } from '@angular/core';
import { AcademyService } from './academy.service';
import { IconComponent } from './icon.component';
import { SignupComponent } from './signup.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IconComponent, SignupComponent],
  template: `
    <div class="bg-ink-800 px-4 py-2 text-center text-xs font-semibold text-ink-50 dark:bg-ink-900">
      التسجيل مفتوح لترم يناير · الأماكن محدودة (٦ طلاب في المجموعة)
    </div>

    <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0d1a]/90">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" class="flex items-center gap-2.5">
          <span class="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ink-500 to-ink-700 text-white shadow-lg shadow-ink-600/25">
            <app-icon name="code" [size]="20" [weight]="2" />
          </span>
          <span class="leading-tight">
            <span class="block text-base font-black text-slate-900 dark:text-white">أكاديمية نجوم</span>
            <span class="block text-[11px] font-semibold text-slate-400">تعليم البرمجة للأطفال</span>
          </span>
        </a>

        <nav class="hidden items-center gap-1 md:flex">
          <a href="#tracks" class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white">المسارات</a>
          <a href="#how" class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white">إزاي بنشتغل</a>
          <a href="#faq" class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white">أسئلة شائعة</a>
        </nav>

        <div class="flex items-center gap-2">
          <button (click)="svc.toggleTheme()" class="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5" [attr.aria-label]="svc.theme() === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'">
            <app-icon [name]="svc.theme() === 'dark' ? 'sun' : 'moon'" [size]="18" />
          </button>
          <a href="#register" class="hidden rounded-xl bg-ink-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-ink-600/25 transition hover:bg-ink-700 sm:block">سجل دلوقتي</a>
        </div>
      </div>
    </header>

    <main id="top">
      <!-- HERO -->
      <section class="relative overflow-hidden">
        <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ink-200/60 blur-3xl dark:bg-ink-700/20"></div>
        <div class="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-sun-300/30 blur-3xl dark:bg-sun-600/10"></div>
        <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div class="text-right">
            <span class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3.5 py-1.5 text-xs font-bold text-ink-700 dark:border-ink-500/30 dark:bg-ink-500/10 dark:text-ink-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-500"></span>
              حصة تجريبية مجانية · من غير التزام
            </span>
            <h1 class="mt-5 text-[2.05rem] font-black leading-[1.45] tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.4] lg:text-[3.05rem]">
              خلي ابنك يتعلم
              <span class="mt-1 block bg-gradient-to-l from-ink-600 to-sun-500 bg-clip-text text-transparent">برمجة صح</span>
            </h1>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              مسارات من ٨ لـ١٧ سنة، مجموعات ٦ طلاب كحد أقصى، ومشروع حقيقي بيخرج بيه الطالب في آخر كل مسار. مش حفظ، ده بناء.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <a href="#register" class="inline-flex items-center gap-2 rounded-xl bg-ink-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-ink-600/25 transition hover:-translate-y-0.5 hover:bg-ink-700">
                احجز حصة تجريبية
                <app-icon name="arrow" [size]="18" />
              </a>
              <a href="tel:+201278004938" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-ink-300 hover:text-ink-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <app-icon name="phone" [size]="17" />
                ٠١٢٧٨٠٠٤٩٣٨
              </a>
            </div>
            <div class="mt-8 grid max-w-lg grid-cols-3 gap-4">
              @for (s of stats; track s.label) {
                <div>
                  <p class="text-2xl font-black text-slate-900 dark:text-white">{{ s.value }}</p>
                  <p class="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">{{ s.label }}</p>
                </div>
              }
            </div>
          </div>

          <div class="relative">
            <div class="overflow-hidden rounded-[2rem] border border-slate-200 shadow-2xl dark:border-white/10">
              <img src="img/hero.jpg" alt="طلاب بيتعلموا برمجة" class="h-[300px] w-full object-cover sm:h-[400px]" />
            </div>
            <div class="absolute -bottom-4 right-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl dark:border-white/10 dark:bg-[#12152a]">
              <span class="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"><app-icon name="check" [size]="17" [weight]="2.4" /></span>
              <div class="text-xs">
                <p class="font-bold text-slate-900 dark:text-white">٩٤٪ من الطلبة كمّلوا المسار</p>
                <p class="text-slate-400">آخر ترم</p>
              </div>
            </div>
            <div class="absolute -top-3 left-4 rounded-2xl bg-sun-400 px-3 py-2 text-xs font-black text-slate-900 shadow-xl">٤.٩ ★ تقييم أولياء الأمور</div>
          </div>
        </div>
      </section>

      <!-- TRACKS -->
      <section id="tracks" class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-bold text-ink-600 dark:text-ink-300">المسارات</p>
          <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">مسار لكل سن ومستوى</h2>
          <p class="mt-3 text-slate-600 dark:text-slate-300">كل مسار بيبدأ من مستواه، وبيخلص بمشروع الطالب بيقدمه بنفسه قدام المجموعة.</p>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2">
          @for (t of svc.tracks; track t.id) {
            <article class="card overflow-hidden p-6 transition hover:-translate-y-0.5 hover:shadow-xl">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white" [class]="t.color"><app-icon [name]="t.icon" [size]="22" /></span>
                  <div>
                    <h3 class="font-black text-slate-900 dark:text-white">{{ t.name }}</h3>
                    <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">{{ t.ages }} · {{ t.sessions }} حصة</p>
                  </div>
                </div>
                <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{{ t.weeks }} أسابيع</span>
              </div>
              <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{{ t.desc }}</p>
              <div class="mt-3 flex flex-wrap gap-1.5">
                @for (s of t.skills; track s) {
                  <span class="rounded-lg bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-700 dark:bg-ink-500/10 dark:text-ink-300">{{ s }}</span>
                }
              </div>
              <div class="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-white/10">
                <div>
                  <span class="text-lg font-black text-slate-900 dark:text-white">{{ t.price }} ج.م</span>
                  <span class="text-xs text-slate-400"> / المسار كامل</span>
                </div>
                <button (click)="svc.selectTrack(t.id)" class="rounded-xl border border-ink-600 px-4 py-2 text-sm font-bold text-ink-700 transition hover:bg-ink-600 hover:text-white dark:border-ink-500/50 dark:text-ink-300">سجل في المسار</button>
              </div>
            </article>
          }
        </div>
      </section>

      <!-- HOW -->
      <section id="how" class="border-y border-slate-200/70 bg-slate-50/70 py-14 dark:border-white/10 dark:bg-white/[0.02]">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-bold text-ink-600 dark:text-ink-300">إزاي بنشتغل</p>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">من الحصة التجريبية للشهادة</h2>
          </div>
          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (s of steps; track s.title; let i = $index) {
              <div class="card p-5">
                <div class="flex items-center justify-between">
                  <span class="grid h-10 w-10 place-items-center rounded-xl bg-ink-600 text-white"><app-icon [name]="s.icon" [size]="18" /></span>
                  <span class="text-3xl font-black text-slate-100 dark:text-white/10">0{{ i + 1 }}</span>
                </div>
                <h3 class="mt-3 font-bold text-slate-900 dark:text-white">{{ s.title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{{ s.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- WHY -->
      <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div class="grid items-center gap-10 lg:grid-cols-2">
          <div class="order-2 lg:order-1">
            <img src="img/present.jpg" alt="طالب بيعرض مشروعه" class="h-[320px] w-full rounded-3xl object-cover shadow-xl" />
          </div>
          <div class="order-1 lg:order-2">
            <p class="text-sm font-bold text-ink-600 dark:text-ink-300">ليه نجوم</p>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">مش مجرد كورس فيديو</h2>
            <p class="mt-3 text-slate-600 dark:text-slate-300">بنشتغل مع مجموعات صغيرة، ومدرس بيفضل مع نفس المجموعة للمسار كله. كل حصة فيها تطبيق عملي، وكل أسبوع مشروع صغير.</p>
            <div class="mt-6 space-y-4">
              @for (f of features; track f.title) {
                <div class="flex gap-3">
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-50 text-ink-600 dark:bg-ink-500/10 dark:text-ink-300"><app-icon [name]="f.icon" [size]="19" /></span>
                  <div>
                    <p class="font-bold text-slate-900 dark:text-white">{{ f.title }}</p>
                    <p class="text-sm text-slate-500 dark:text-slate-400">{{ f.desc }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- TESTIMONIALS -->
      <section class="border-y border-slate-200/70 bg-slate-50/70 py-14 dark:border-white/10 dark:bg-white/[0.02]">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-bold text-ink-600 dark:text-ink-300">أولياء الأمور</p>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">بيقولوا إيه عننا</h2>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            @for (t of testimonials; track t.name) {
              <figure class="card p-6">
                <div class="flex text-sun-400">
                  @for (s of [1,2,3,4,5]; track s) { <app-icon name="star" [size]="15" [filled]="true" /> }
                </div>
                <blockquote class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">"{{ t.text }}"</blockquote>
                <figcaption class="mt-4 flex items-center gap-2.5">
                  <span class="grid h-9 w-9 place-items-center rounded-full bg-ink-100 text-xs font-bold text-ink-700 dark:bg-white/10 dark:text-slate-200">{{ t.initials }}</span>
                  <div class="text-xs">
                    <p class="font-bold text-slate-800 dark:text-slate-100">{{ t.name }}</p>
                    <p class="text-slate-400">{{ t.role }}</p>
                  </div>
                </figcaption>
              </figure>
            }
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div class="text-center">
          <p class="text-sm font-bold text-ink-600 dark:text-ink-300">أسئلة شائعة</p>
          <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">كل اللي بتسأل عنه</h2>
        </div>
        <div class="mt-8 space-y-3">
          @for (f of svc.faqs; track f.q; let i = $index) {
            <div class="card overflow-hidden">
              <button (click)="svc.toggleFaq(i)" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-right">
                <span class="font-bold text-slate-900 dark:text-white">{{ f.q }}</span>
                <span class="shrink-0 text-slate-400 transition" [class.rotate-180]="svc.openFaq() === i"><app-icon name="chevron" [size]="18" /></span>
              </button>
              @if (svc.openFaq() === i) {
                <p class="fade-in border-t border-slate-200/80 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">{{ f.a }}</p>
              }
            </div>
          }
        </div>
      </section>

      <!-- REGISTER -->
      <section id="register" class="border-t border-slate-200/70 bg-slate-50/70 py-14 dark:border-white/10 dark:bg-white/[0.02]">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto mb-8 max-w-2xl text-center">
            <p class="text-sm font-bold text-ink-600 dark:text-ink-300">التسجيل</p>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">احجز حصة تجريبية مجانية</h2>
            <p class="mt-3 text-slate-600 dark:text-slate-300">املأ البيانات في دقيقة، وهنكلمك على واتساب خلال ٢٤ ساعة نأكد الموعد.</p>
          </div>
          <app-signup />
        </div>
      </section>
    </main>

    <footer class="border-t border-slate-200/70 bg-white dark:border-white/10 dark:bg-[#080a14]">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5">
            <span class="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ink-500 to-ink-700 text-white"><app-icon name="code" [size]="20" [weight]="2" /></span>
            <span class="text-base font-black text-slate-900 dark:text-white">أكاديمية نجوم</span>
          </div>
          <p class="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">بنعلّم الأطفال والمراهقين البرمجة بطريقة عملية: مجموعات صغيرة، مشاريع حقيقية، ومتابعة مع ولي الأمر كل أسبوع.</p>
          <a href="https://wa.me/201234567890" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-ink-300 hover:text-ink-700 dark:border-white/10 dark:text-slate-300">
            <app-icon name="whatsapp" [size]="16" /> كلّمنا على واتساب
          </a>
        </div>
        <div>
          <p class="text-sm font-bold text-slate-900 dark:text-white">المسارات</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
            @for (t of svc.tracks; track t.id) { <li>{{ t.name }}</li> }
          </ul>
        </div>
        <div>
          <p class="text-sm font-bold text-slate-900 dark:text-white">المركز</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li>١٢ شارع ٩، المعادي</li>
            <li>القاهرة، مصر</li>
            <li dir="ltr" class="text-right">Sat – Thu · 10:00 – 20:00</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-slate-200/70 py-5 text-center text-xs text-slate-400 dark:border-white/10">
        © ٢٠٢٦ أكاديمية نجوم · موقع تجريبي (Demo)
      </div>
    </footer>
  `
})
export class AppComponent {
  svc = inject(AcademyService);

  stats = [
    { value: '+٦٠٠', label: 'طالب اتعلّم معانا' },
    { value: '٦', label: 'طلاب في المجموعة' },
    { value: '٤.٩', label: 'تقييم أولياء الأمور' }
  ];

  steps = [
    { icon: 'phone', title: 'احجز حصة تجريبية', desc: 'سجل بيانات الطالب، وهنكلمك على واتساب نحدد الموعد.' },
    { icon: 'video', title: 'حصة تجريبية مجانية', desc: 'حصة كاملة مع المدرس والمجموعة، من غير أي دفع.' },
    { icon: 'code', title: 'ابدأ المسار', desc: 'لو عجبكم، بتكمل في نفس المجموعة بنفس المدرس.' },
    { icon: 'medal', title: 'مشروع وشهادة', desc: 'الطالب بيقدم مشروعه وياخد شهادة إتمام المسار.' }
  ];

  features = [
    { icon: 'users', title: '٦ طلاب كحد أقصى', desc: 'مدرس بيعرف اسم كل طالب ومستواه، وبيتابع كل واحد لوحده.' },
    { icon: 'code', title: 'مشروع في كل مسار', desc: 'الطالب بيخرج بحاجة شغالة بيعرضها على أهله وأصحابه، مش شهادة وخلاص.' },
    { icon: 'video', title: 'كل حصة بتتسجل', desc: 'لو غاب أو حب يراجع، اللينك والملفات على واتساب في نفس اليوم.' }
  ];

  testimonials = [
    { name: 'أم يوسف', role: 'ولي أمر · مسار سكراتش', initials: 'أ ي', text: 'ابني كان بيلعب على الموبايل طول اليوم، دلوقتي بيبني ألعابه بنفسه وبيشرحلي إزاي بتشتغل.' },
    { name: 'مهندس أحمد', role: 'ولي أمر · مسار بايثون', initials: 'أ ح', text: 'أهم حاجة عندي إن المدرس بيفضل معاهم، مش كل حصة حد. الفرق واضح في مستوى ابني.' },
    { name: 'د. هالة', role: 'ولية أمر · مسار مواقع', initials: 'ه م', text: 'بنتي عملت موقع لمشروع المدرسة لوحدها بعد المسار. حسيت إن الفلوس رجعت في حاجة ملموسة.' }
  ];
}
