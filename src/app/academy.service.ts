import { Injectable, signal, computed } from '@angular/core';

export interface Track {
  id: string;
  name: string;
  ages: string;
  desc: string;
  sessions: number;
  weeks: number;
  price: number;
  icon: string;
  color: string;
  skills: string[];
}

export interface Registration {
  code: string;
  student: string;
  age: string;
  track: string;
  parent: string;
  phone: string;
  email: string;
  slot: string;
  notes: string;
  at: number;
}

export const TRACKS: Track[] = [
  { id: 'scratch', name: 'سكراتش والألعاب', ages: '٨–١١ سنة', desc: 'أول خطوة في البرمجة: بيبني لعبة كاملة بنفسه من غير ما يكتب كود.', sessions: 12, weeks: 6, price: 1800, icon: 'game', color: 'from-amber-400 to-orange-500', skills: ['تفكير منطقي', 'ألعاب', 'قصص تفاعلية'] },
  { id: 'python', name: 'بايثون', ages: '١٢–١٤ سنة', desc: 'لغة حقيقية بيكتب بيها برامج ومشاريع صغيرة، ويفهم المتغيرات واللوبات والدوال.', sessions: 16, weeks: 8, price: 2400, icon: 'code', color: 'from-sky-400 to-indigo-500', skills: ['بايثون', 'مشاريع', 'حل مشاكل'] },
  { id: 'web', name: 'تطوير مواقع', ages: '١٣–١٦ سنة', desc: 'HTML وCSS وجافاسكريبت، ويطلع في الآخر بموقع شغال على النت.', sessions: 20, weeks: 10, price: 3000, icon: 'globe', color: 'from-emerald-400 to-teal-500', skills: ['HTML/CSS', 'جافاسكريبت', 'نشر الموقع'] },
  { id: 'ai', name: 'ذكاء اصطناعي', ages: '١٤–١٧ سنة', desc: 'مقدمة عملية في الذكاء الاصطناعي: بيدرّب موديل بسيط ويفهم إزاي بيتعلم.', sessions: 16, weeks: 8, price: 3200, icon: 'spark', color: 'from-fuchsia-400 to-purple-500', skills: ['بايثون', 'بيانات', 'موديلات'] }
];

export const FAQS = [
  { q: 'ابني مش عارف يفتح لابتوب، ينفع؟', a: 'طبعًا. مسار سكراتش مصمم للمبتدئين تمامًا، وبيبدأ من الصفر. أول ١٥ دقيقة من أول حصة بنظبط معاهم اللابتوب والبرنامج.' },
  { q: 'الحصص أونلاين ولا في المركز؟', a: 'الاتنين متاحين. الحصص الأونلاين لايف على Zoom بمجموعات ٦ طلاب كحد أقصى، وفي كمان حصص في المركز بالمعادي.' },
  { q: 'لو ابني غاب عن حصة؟', a: 'كل حصة بتتسجل، وبيوصله اللينك والملفات على واتساب، وكمان في حصة تعويض مجانية في نهاية كل شهر.' },
  { q: 'محتاج أشتري جهاز مخصوص؟', a: 'أي لابتوب أو كمبيوتر شغال بكفاءة كفاية. مش محتاج جهاز غالي، ومفيش أي برامج مدفوعة في المسارات.' },
  { q: 'الدفع إزاي؟', a: 'الدفع بيتم بعد الحصة التجريبية المجانية. متاح كاش في المركز أو تحويل/فودافون كاش، وبتقدر تقسم المبلغ على دفعتين.' }
];

@Injectable({ providedIn: 'root' })
export class AcademyService {
  readonly tracks = TRACKS;
  readonly faqs = FAQS;
  readonly theme = signal<'light' | 'dark'>('light');
  readonly openFaq = signal<number | null>(0);

  readonly studentName = signal('');
  readonly studentAge = signal('');
  readonly trackId = signal(TRACKS[0].id);
  readonly parentName = signal('');
  readonly phone = signal('');
  readonly email = signal('');
  readonly slot = signal('مسائي (٥–٨ م)');
  readonly notes = signal('');
  readonly submitted = signal<Registration | null>(null);
  readonly errors = signal<string[]>([]);

  readonly selectedTrack = computed(() => this.tracks.find((t) => t.id === this.trackId()) ?? this.tracks[0]);

  readonly formValid = computed(() => {
    const s = this.studentName().trim();
    const p = this.parentName().trim();
    const ph = this.phone().replace(/[\s-]/g, '');
    return s.length >= 3 && this.studentAge() !== '' && p.length >= 3 && /^01\d{9}$/.test(ph);
  });

  constructor() {
    try {
      const t = localStorage.getItem('noon-theme');
      if (t) this.theme.set(t === 'dark' ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
    document.documentElement.classList.toggle('dark', this.theme() === 'dark');
  }

  toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('noon-theme', next);
    } catch {
      /* ignore */
    }
  }

  toggleFaq(i: number): void {
    this.openFaq.set(this.openFaq() === i ? null : i);
  }

  selectTrack(id: string): void {
    this.trackId.set(id);
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  submit(): void {
    if (!this.formValid()) {
      this.errors.set(['راجع البيانات الناقصة تحت.']);
      return;
    }
    const reg: Registration = {
      code: `AS-${Math.floor(1000 + Math.random() * 9000)}`,
      student: this.studentName().trim(),
      age: this.studentAge(),
      track: this.selectedTrack().name,
      parent: this.parentName().trim(),
      phone: this.phone().trim(),
      email: this.email().trim(),
      slot: this.slot(),
      notes: this.notes().trim(),
      at: Date.now()
    };
    this.submitted.set(reg);
    this.errors.set([]);
    try {
      const raw = localStorage.getItem('noon-registrations');
      const list: Registration[] = raw ? (JSON.parse(raw) as Registration[]) : [];
      localStorage.setItem('noon-registrations', JSON.stringify([reg, ...list]));
    } catch {
      /* ignore */
    }
  }

  reset(): void {
    this.submitted.set(null);
    this.studentName.set('');
    this.studentAge.set('');
    this.parentName.set('');
    this.phone.set('');
    this.email.set('');
    this.notes.set('');
  }
}
