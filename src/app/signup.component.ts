import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AcademyService } from './academy.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, IconComponent],
  template: `
    <div class="grid gap-6 lg:grid-cols-5">
      <div class="lg:col-span-3">
        <div class="card p-6 sm:p-8">
          @if (!svc.submitted()) {
            <div class="space-y-4">
              <div>
                <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">اسم الطالب</label>
                <input [ngModel]="svc.studentName()" (ngModelChange)="svc.studentName.set($event)" type="text" placeholder="الاسم بالكامل"
                  class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink-500 focus:ring-4 focus:ring-ink-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
              </div>

              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">سن الطالب</label>
                  <select [ngModel]="svc.studentAge()" (ngModelChange)="svc.studentAge.set($event)"
                    class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    <option value="">اختار السن</option>
                    @for (a of ages; track a) { <option [value]="a">{{ a }} سنة</option> }
                  </select>
                </div>
                <div>
                  <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">المسار</label>
                  <select [ngModel]="svc.trackId()" (ngModelChange)="svc.trackId.set($event)"
                    class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    @for (t of svc.tracks; track t.id) { <option [value]="t.id">{{ t.name }} · {{ t.ages }}</option> }
                  </select>
                </div>
              </div>

              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">اسم ولي الأمر</label>
                  <input [ngModel]="svc.parentName()" (ngModelChange)="svc.parentName.set($event)" type="text" placeholder="اسمك بالكامل"
                    class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink-500 focus:ring-4 focus:ring-ink-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                </div>
                <div>
                  <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">رقم الموبايل</label>
                  <input [ngModel]="svc.phone()" (ngModelChange)="svc.phone.set($event)" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" dir="ltr"
                    class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm outline-none transition focus:border-ink-500 focus:ring-4 focus:ring-ink-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                  @if (svc.phone().length > 0 && !phoneValid()) {
                    <p class="mt-1.5 text-xs text-rose-500">رقم غير صحيح — لازم ١١ رقم ويبدأ بـ 01</p>
                  }
                </div>
              </div>

              <div>
                <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">الإيميل <span class="font-normal text-slate-400">(اختياري)</span></label>
                <input [ngModel]="svc.email()" (ngModelChange)="svc.email.set($event)" type="email" placeholder="name@example.com" dir="ltr"
                  class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm outline-none transition focus:border-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
              </div>

              <div>
                <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">الموعد المفضل</label>
                <div class="grid gap-2 sm:grid-cols-3">
                  @for (s of slots; track s) {
                    <button (click)="svc.slot.set(s)" class="rounded-xl border px-3 py-2.5 text-xs font-bold transition"
                      [class]="svc.slot() === s ? 'border-ink-600 bg-ink-600 text-white' : 'border-slate-200 text-slate-600 hover:border-ink-300 dark:border-white/10 dark:text-slate-300'">{{ s }}</button>
                  }
                </div>
              </div>

              <div>
                <label class="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">أي حاجة تحب تقولها؟ <span class="font-normal text-slate-400">(اختياري)</span></label>
                <textarea [ngModel]="svc.notes()" (ngModelChange)="svc.notes.set($event)" rows="2" placeholder="مثال: عنده خبرة بسيطة في سكراتش"
                  class="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500"></textarea>
              </div>

              <button (click)="svc.submit()" [disabled]="!svc.formValid()"
                class="w-full rounded-xl bg-ink-600 py-3.5 text-sm font-bold text-white transition hover:bg-ink-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-white/10">
                سجل وحجز الحصة التجريبية
              </button>
              <p class="text-center text-xs text-slate-400">الحصة التجريبية مجانية ومفيش أي التزام. مش بنشارك بياناتك مع حد.</p>
            </div>
          } @else {
            @if (svc.submitted(); as r) {
              <div class="py-2 text-center">
                <div class="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <app-icon name="check" [size]="30" [weight]="2.4" />
                </div>
                <h3 class="text-xl font-black text-slate-900 dark:text-white">تم تسجيل {{ r.student }}</h3>
                <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">رقم التسجيل <span class="font-mono font-black text-ink-600 dark:text-ink-300">{{ r.code }}</span></p>

                <div class="mx-auto mt-5 max-w-sm space-y-2 rounded-2xl border border-dashed border-ink-300 bg-ink-50/60 p-4 text-right text-sm dark:border-ink-500/30 dark:bg-ink-500/10">
                  <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">المسار</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ r.track }}</span></div>
                  <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">السن</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ r.age }} سنة</span></div>
                  <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">الموعد</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ r.slot }}</span></div>
                  <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">هنكلم</span><span class="font-bold text-slate-800 dark:text-slate-100" dir="ltr">{{ r.phone }}</span></div>
                </div>

                <div class="mx-auto mt-5 max-w-sm space-y-2 text-right text-sm text-slate-600 dark:text-slate-300">
                  <p class="font-bold text-slate-800 dark:text-slate-100">الخطوة اللي بعد كده:</p>
                  <p>١. هنتواصل معاك على واتساب خلال ٢٤ ساعة لتأكيد الموعد.</p>
                  <p>٢. هنبعت لينك الحصة التجريبية وملفات البداية.</p>
                  <p>٣. بعد الحصة التجريبية تقرر تكمل ولا لأ، من غير أي التزام.</p>
                </div>

                <button (click)="svc.reset()" class="mt-6 rounded-xl border border-ink-300 px-5 py-2.5 text-sm font-bold text-ink-700 transition hover:bg-ink-50 dark:border-ink-500/40 dark:text-ink-300">تسجيل طالب تاني</button>
              </div>
            }
          }
        </div>
      </div>

      <div class="lg:col-span-2">
        <div class="card sticky top-24 p-6">
          <p class="text-xs font-bold text-ink-600 dark:text-ink-300">ملخص التسجيل</p>
          <h3 class="mt-1 text-lg font-black text-slate-900 dark:text-white">{{ svc.selectedTrack().name }}</h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ svc.selectedTrack().desc }}</p>
          <div class="mt-4 space-y-2 text-sm">
            <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">السن المناسب</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ svc.selectedTrack().ages }}</span></div>
            <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">عدد الحصص</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ svc.selectedTrack().sessions }} حصة</span></div>
            <div class="flex items-center justify-between"><span class="text-slate-500 dark:text-slate-400">المدة</span><span class="font-bold text-slate-800 dark:text-slate-100">{{ svc.selectedTrack().weeks }} أسابيع</span></div>
            <div class="flex items-center justify-between border-t border-slate-200 pt-2 dark:border-white/10"><span class="text-slate-500 dark:text-slate-400">السعر</span><span class="text-lg font-black text-ink-600 dark:text-ink-300">{{ svc.selectedTrack().price }} ج.م</span></div>
          </div>
          <div class="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs dark:bg-white/5">
            <p class="flex items-center gap-2 text-slate-600 dark:text-slate-300"><app-icon name="check" [size]="14" /> أول حصة تجريبية مجانية</p>
            <p class="flex items-center gap-2 text-slate-600 dark:text-slate-300"><app-icon name="check" [size]="14" /> مجموعات ٦ طلاب كحد أقصى</p>
            <p class="flex items-center gap-2 text-slate-600 dark:text-slate-300"><app-icon name="check" [size]="14" /> شهادة في نهاية المسار</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SignupComponent {
  svc = inject(AcademyService);
  ages = ['٨', '٩', '١٠', '١١', '١٢', '١٣', '١٤', '١٥', '١٦', '١٧'];
  slots = ['صباحي (١٠–١ م)', 'بعد الضهر (٢–٥ م)', 'مسائي (٥–٨ م)'];

  phoneValid(): boolean {
    return /^01\d{9}$/.test(this.svc.phone().replace(/[\s-]/g, ''));
  }
}
