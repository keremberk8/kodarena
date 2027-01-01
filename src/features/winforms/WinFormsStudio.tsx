import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PlayerProfile, SkillLevel, SKILL_LEVELS } from '../../types';
import { runCode } from '../../engine/codeRunner';
import { CodeEditor } from '../../components/CodeEditor';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';
import { emitMascotEvent } from '../../engine/mentorBrain';
import {
  AppWindow,
  Bot,
  CheckCircle2,
  Code2,
  Layers,
  Maximize2,
  Minimize2,
  MousePointer2,
  Play,
  Plus,
  RotateCcw,
  Sliders,
  Trash2,
  X,
  Zap,
} from 'lucide-react';

type ControlKind =
  | 'label'
  | 'textbox'
  | 'richtextbox'
  | 'button'
  | 'listbox'
  | 'combobox'
  | 'checkbox'
  | 'radiobutton'
  | 'numericupdown'
  | 'progressbar'
  | 'trackbar'
  | 'datetimepicker'
  | 'picturebox'
  | 'panel'
  | 'maskedtextbox'
  | 'linklabel'
  | 'checkedlistbox'
  | 'tabcontrol'
  | 'datagridview'
  | 'timer';

interface FormControl {
  id: string;
  kind: ControlKind;
  name: string;
  text: string;
  placeholder?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  items?: string[];
  selectedIndex?: number;
  checked?: boolean;
  value?: number;
  min?: number;
  max?: number;
  tone?: 'primary' | 'success' | 'danger' | 'neutral';
  backColor?: string;
  foreColor?: string;
  fontSize?: number;
  fontBold?: boolean;
  textAlign?: 'left' | 'center' | 'right';
  enabled?: boolean;
  visible?: boolean;
  readOnly?: boolean;
  passwordChar?: boolean;
}

interface RuntimeCheckCtx {
  controls: FormControl[];
  logs: string[];
  clickedButtons: string[];
  messageBoxes: string[];
  classesCode: string;
}

interface WinFormsProject {
  id: string;
  title: string;
  icon: string;
  level: SkillLevel;
  subtitle: string;
  description: string;
  formTitle: string;
  formW: number;
  formH: number;
  formBackColor: string;
  controls: FormControl[];
  classesCode: string;
  handlers: Record<string, string>; // key format: "btnEkle_Click", "Form1_Load", etc.
  goals: { label: string; check: (state: RuntimeCheckCtx) => boolean }[];
}

const SNAP_PX = 8;
const snap = (v: number) => Math.round(v / SNAP_PX) * SNAP_PX;

const DEFAULT_EVENT_FOR_KIND: Record<ControlKind, string> = {
  button: 'Click',
  textbox: 'TextChanged',
  richtextbox: 'TextChanged',
  checkbox: 'CheckedChanged',
  radiobutton: 'CheckedChanged',
  listbox: 'SelectedIndexChanged',
  combobox: 'SelectedIndexChanged',
  numericupdown: 'ValueChanged',
  trackbar: 'ValueChanged',
  datetimepicker: 'ValueChanged',
  label: 'Click',
  picturebox: 'Click',
  progressbar: 'Click',
  panel: 'Click',
  maskedtextbox: 'TextChanged',
  linklabel: 'Click',
  checkedlistbox: 'SelectedIndexChanged',
  tabcontrol: 'SelectedIndexChanged',
  datagridview: 'CellClick',
  timer: 'Tick',
};

const AVAILABLE_EVENTS_FOR_KIND: Record<ControlKind, string[]> = {
  button: ['Click'],
  textbox: ['TextChanged', 'Click'],
  richtextbox: ['TextChanged', 'Click'],
  checkbox: ['CheckedChanged', 'Click'],
  radiobutton: ['CheckedChanged', 'Click'],
  listbox: ['SelectedIndexChanged', 'Click'],
  combobox: ['SelectedIndexChanged', 'Click'],
  numericupdown: ['ValueChanged'],
  trackbar: ['ValueChanged'],
  datetimepicker: ['ValueChanged'],
  label: ['Click'],
  picturebox: ['Click'],
  progressbar: ['Click'],
  panel: ['Click'],
  maskedtextbox: ['TextChanged', 'Click'],
  linklabel: ['Click'],
  checkedlistbox: ['SelectedIndexChanged', 'Click'],
  tabcontrol: ['SelectedIndexChanged'],
  datagridview: ['CellClick'],
  timer: ['Tick'],
};

const PROJECTS: WinFormsProject[] = [
  {
    id: 'blank',
    title: 'Boş Form (Sıfırdan)',
    icon: '📄',
    level: 'baslangic',
    subtitle: 'Visual Studio Tarzı Boş Tuval',
    description:
      'Soldaki Araç Kutusundan bileşen ekle, forma sürükle, sağdan özelliklerini ayarla ve bir butona ÇİFT TIKLAYIP hemen Click olay kodunu yaz!',
    formTitle: 'Form1.cs',
    formW: 820,
    formH: 560,
    formBackColor: '#f1f5f9',
    controls: [],
    classesCode: `// Models.cs — Kendi C# Sınıflarını Buraya Yazabilirsin
class Selamlayici {
    public static string Hazirla(string isim) {
        if (string.IsNullOrWhiteSpace(isim)) return "Merhaba Kulüp!";
        return "Merhaba " + isim.Trim() + "! C# Formun hazır.";
    }
}`,
    handlers: {
      Form1_Load: `// Form ilk açıldığında (Çalıştır Modu) burası otomatik çalışabilir!`,
    },
    goals: [
      { label: 'Forma en az 2 bileşen ekle (örn. TextBox + Button)', check: (ctx) => ctx.controls.length >= 2 },
      { label: 'Bir kontrolün olayını Çalıştır Modunda tetikle', check: (ctx) => ctx.clickedButtons.length >= 1 },
    ],
  },
  {
    id: 'eokul',
    title: 'E-Okul Not & Belge',
    icon: '🎓',
    level: 'orta',
    subtitle: 'Ogrenci Sınıfı · Ortalama · Belge Hesabı',
    description:
      'Kulüp OOP projesi: Ogrenci sınıfından nesne üret, yazılı/performans notlarından ortalamayı ve Takdir/Teşekkür belgesini hesapla, ListBox ve ProgressBar’ı güncelle.',
    formTitle: 'EOkulYonetimForm.cs',
    formW: 600,
    formH: 432,
    formBackColor: '#f1f5f9',
    controls: [
      { id: 'eo_pnl', kind: 'panel', name: 'pnlGiris', text: 'Öğrenci Bilgileri', x: 16, y: 16, w: 568, h: 152 },
      { id: 'eo_l1', kind: 'label', name: 'lblAd', text: 'Ad Soyad:', x: 32, y: 48, w: 80, h: 24 },
      { id: 'eo_t1', kind: 'textbox', name: 'txtAd', text: 'Zeynep Kaya', placeholder: 'Ad Soyad', x: 112, y: 44, w: 200, h: 30 },
      { id: 'eo_l2', kind: 'label', name: 'lblSinif', text: 'Sınıf:', x: 328, y: 48, w: 48, h: 24 },
      { id: 'eo_cmb', kind: 'combobox', name: 'cmbSinif', text: '10-A', items: ['9-A', '10-A', '11-B', '12-A'], selectedIndex: 1, x: 384, y: 44, w: 184, h: 30 },
      { id: 'eo_l3', kind: 'label', name: 'lblN1', text: '1. Yazılı:', x: 32, y: 88, w: 72, h: 24 },
      { id: 'eo_t2', kind: 'textbox', name: 'txtY1', text: '86', x: 112, y: 84, w: 72, h: 30 },
      { id: 'eo_l4', kind: 'label', name: 'lblN2', text: '2. Yazılı:', x: 208, y: 88, w: 72, h: 24 },
      { id: 'eo_t3', kind: 'textbox', name: 'txtY2', text: '92', x: 280, y: 84, w: 72, h: 30 },
      { id: 'eo_l5', kind: 'label', name: 'lblPerf', text: 'Perf:', x: 376, y: 88, w: 48, h: 24 },
      { id: 'eo_t4', kind: 'textbox', name: 'txtPerf', text: '95', x: 432, y: 84, w: 72, h: 30 },
      { id: 'eo_chk', kind: 'checkbox', name: 'chkDevamsiz', text: 'Devamsızlık sorunu yok (Belge alabilir)', checked: true, x: 32, y: 124, w: 304, h: 26 },
      { id: 'eo_b1', kind: 'button', name: 'btnEkle', text: 'Öğrenci Ekle', x: 384, y: 120, w: 184, h: 34, tone: 'primary' },
      { id: 'eo_lst', kind: 'listbox', name: 'lstOgrenciler', text: 'Öğrenciler', items: ['10-A | Ahmet Demir | Ort: 74 | Teşekkür 🎖️'], selectedIndex: 0, x: 16, y: 184, w: 568, h: 128 },
      { id: 'eo_l6', kind: 'label', name: 'lblBar', text: 'Son Öğrenci Başarı Barı:', x: 16, y: 324, w: 184, h: 22 },
      { id: 'eo_pb', kind: 'progressbar', name: 'pbBasari', text: 'Başarı', value: 74, x: 208, y: 324, w: 376, h: 22 },
      { id: 'eo_b2', kind: 'button', name: 'btnSeciliSil', text: 'Seçiliyi Sil', x: 16, y: 364, w: 144, h: 36, tone: 'danger' },
      { id: 'eo_b3', kind: 'button', name: 'btnTemizle', text: 'Listeyi Temizle', x: 176, y: 364, w: 152, h: 36, tone: 'neutral' },
      { id: 'eo_lo', kind: 'label', name: 'lblOzet', text: 'Toplam Kayıt: 1 öğrenci', x: 344, y: 370, w: 240, h: 24 },
    ],
    classesCode: `// Models.cs — E-Okul OOP Sınıf Modeli
class Ogrenci {
    public string AdSoyad;
    public string Sinif;
    public double Y1;
    public double Y2;
    public double Perf;
    public bool BelgeHakki;

    public Ogrenci(string ad, string sinif, double y1, double y2, double perf, bool hak) {
        this.AdSoyad = ad;
        this.Sinif = sinif;
        this.Y1 = y1;
        this.Y2 = y2;
        this.Perf = perf;
        this.BelgeHakki = hak;
    }

    public double Ortalama() {
        return Math.Round(((this.Y1 + this.Y2 + this.Perf) / 3.0) * 10) / 10;
    }

    public string Belge() {
        double ort = this.Ortalama();
        if (!this.BelgeHakki) return "Belge Yok (Devamsız)";
        if (ort >= 85) return "Takdir 🏆";
        if (ort >= 70) return "Teşekkür 🎖️";
        if (ort >= 50) return "Geçti";
        return "Kaldı";
    }

    public string Satir() {
        return $"{this.Sinif} | {this.AdSoyad} | Ort: {this.Ortalama()} | {this.Belge()}";
    }
}`,
    handlers: {
      btnEkle_Click: `string ad = txtAd.Text.Trim();
if (string.IsNullOrWhiteSpace(ad)) {
    MessageBox.Show("Öğrenci adı boş olamaz!", "E-Okul Uyarı");
} else {
    double y1 = Convert.ToDouble(txtY1.Text);
    double y2 = Convert.ToDouble(txtY2.Text);
    double pf = Convert.ToDouble(txtPerf.Text);
    Ogrenci ogr = new Ogrenci(ad, cmbSinif.Text, y1, y2, pf, chkDevamsiz.Checked);
    lstOgrenciler.Items.Add(ogr.Satir());
    pbBasari.Value = Math.Min(100, Math.Max(0, Math.Round(ogr.Ortalama())));
    lblOzet.Text = "Toplam Kayıt: " + lstOgrenciler.Items.Count + " öğrenci";
    txtAd.Text = "";
}`,
      btnSeciliSil_Click: `if (lstOgrenciler.SelectedIndex >= 0) {
    lstOgrenciler.Items.RemoveAt(lstOgrenciler.SelectedIndex);
    lblOzet.Text = "Toplam Kayıt: " + lstOgrenciler.Items.Count + " öğrenci";
} else {
    MessageBox.Show("Silmek için listeden bir öğrenci seçin.", "Bilgi");
}`,
      btnTemizle_Click: `lstOgrenciler.Items.Clear();
pbBasari.Value = 0;
lblOzet.Text = "Toplam Kayıt: 0 öğrenci";`,
    },
    goals: [
      { label: 'Forma yeni bir öğrenci ekle (btnEkle)', check: (ctx) => ctx.clickedButtons.includes('btnEkle') },
      { label: 'ListBox içinde en az 2 öğrenci kaydı olsun', check: (ctx) => (ctx.controls.find((c) => c.name === 'lstOgrenciler')?.items?.length || 0) >= 2 },
      { label: 'Ogrenci sınıfı tanımlı ve kullanılıyor olsun', check: (ctx) => ctx.classesCode.includes('class Ogrenci') },
    ],
  },
  {
    id: 'calc',
    title: 'Tuşlu Hesap Makinesi',
    icon: '🧮',
    level: 'baslangic',
    subtitle: 'Gerçek 0–9 Tuş Takımı + İşlem Geçmişi',
    description:
      'Gerçek rakam butonları, operatör hafızası (Hesaplayici OOP sınıfı) ve işlem geçmişi ListBox’ı ile tam Windows Hesap Makinesi.',
    formTitle: 'HesapMakinesiForm.cs',
    formW: 560,
    formH: 416,
    formBackColor: '#f1f5f9',
    controls: [
      { id: 'ca_disp', kind: 'textbox', name: 'txtEkran', text: '0', x: 16, y: 16, w: 280, h: 38, fontSize: 16, fontBold: true, textAlign: 'right' },
      { id: 'ca_mem', kind: 'label', name: 'lblHafiza', text: '0', x: 16, y: 60, w: 120, h: 20 },
      { id: 'ca_op', kind: 'label', name: 'lblOp', text: '', x: 144, y: 60, w: 152, h: 20 },
      { id: 'ca_b7', kind: 'button', name: 'btn7', text: '7', x: 16, y: 88, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b8', kind: 'button', name: 'btn8', text: '8', x: 88, y: 88, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b9', kind: 'button', name: 'btn9', text: '9', x: 160, y: 88, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_div', kind: 'button', name: 'btnBol', text: '÷', x: 232, y: 88, w: 64, h: 48, tone: 'primary' },
      { id: 'ca_b4', kind: 'button', name: 'btn4', text: '4', x: 16, y: 144, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b5', kind: 'button', name: 'btn5', text: '5', x: 88, y: 144, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b6', kind: 'button', name: 'btn6', text: '6', x: 160, y: 144, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_mul', kind: 'button', name: 'btnCarp', text: '×', x: 232, y: 144, w: 64, h: 48, tone: 'primary' },
      { id: 'ca_b1', kind: 'button', name: 'btn1', text: '1', x: 16, y: 200, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b2', kind: 'button', name: 'btn2', text: '2', x: 88, y: 200, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_b3', kind: 'button', name: 'btn3', text: '3', x: 160, y: 200, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_sub', kind: 'button', name: 'btnCikar', text: '-', x: 232, y: 200, w: 64, h: 48, tone: 'primary' },
      { id: 'ca_c', kind: 'button', name: 'btnTemizle', text: 'C', x: 16, y: 256, w: 64, h: 48, tone: 'danger' },
      { id: 'ca_b0', kind: 'button', name: 'btn0', text: '0', x: 88, y: 256, w: 64, h: 48, tone: 'neutral' },
      { id: 'ca_eq', kind: 'button', name: 'btnEsittir', text: '=', x: 160, y: 256, w: 64, h: 48, tone: 'success' },
      { id: 'ca_add', kind: 'button', name: 'btnTopla', text: '+', x: 232, y: 256, w: 64, h: 48, tone: 'primary' },
      { id: 'ca_lh', kind: 'label', name: 'lblGecmis', text: 'İşlem Geçmişi', x: 312, y: 16, w: 232, h: 24 },
      { id: 'ca_lst', kind: 'listbox', name: 'lstGecmis', text: 'Geçmiş', items: [], x: 312, y: 44, w: 232, h: 260 },
    ],
    classesCode: `class Hesaplayici {
    public static double Hesapla(double a, double b, string op) {
        if (op == "+") return a + b;
        if (op == "-") return a - b;
        if (op == "×") return a * b;
        if (op == "÷") return b == 0 ? 0 : Math.Round((a / b) * 100) / 100;
        return b;
    }
}`,
    handlers: {
      btn0_Click: `txtEkran.Text = txtEkran.Text == "0" ? "0" : txtEkran.Text + "0";`,
      btn1_Click: `txtEkran.Text = txtEkran.Text == "0" ? "1" : txtEkran.Text + "1";`,
      btn2_Click: `txtEkran.Text = txtEkran.Text == "0" ? "2" : txtEkran.Text + "2";`,
      btn3_Click: `txtEkran.Text = txtEkran.Text == "0" ? "3" : txtEkran.Text + "3";`,
      btn4_Click: `txtEkran.Text = txtEkran.Text == "0" ? "4" : txtEkran.Text + "4";`,
      btn5_Click: `txtEkran.Text = txtEkran.Text == "0" ? "5" : txtEkran.Text + "5";`,
      btn6_Click: `txtEkran.Text = txtEkran.Text == "0" ? "6" : txtEkran.Text + "6";`,
      btn7_Click: `txtEkran.Text = txtEkran.Text == "0" ? "7" : txtEkran.Text + "7";`,
      btn8_Click: `txtEkran.Text = txtEkran.Text == "0" ? "8" : txtEkran.Text + "8";`,
      btn9_Click: `txtEkran.Text = txtEkran.Text == "0" ? "9" : txtEkran.Text + "9";`,
      btnTopla_Click: `lblHafiza.Text = txtEkran.Text; lblOp.Text = "+"; txtEkran.Text = "0";`,
      btnCikar_Click: `lblHafiza.Text = txtEkran.Text; lblOp.Text = "-"; txtEkran.Text = "0";`,
      btnCarp_Click: `lblHafiza.Text = txtEkran.Text; lblOp.Text = "×"; txtEkran.Text = "0";`,
      btnBol_Click: `lblHafiza.Text = txtEkran.Text; lblOp.Text = "÷"; txtEkran.Text = "0";`,
      btnTemizle_Click: `txtEkran.Text = "0"; lblHafiza.Text = "0"; lblOp.Text = "";`,
      btnEsittir_Click: `double a = Convert.ToDouble(lblHafiza.Text);
double b = Convert.ToDouble(txtEkran.Text);
string op = lblOp.Text;
if (op == "÷" && b == 0) {
    MessageBox.Show("Sıfıra bölünemez!", "Hata");
} else {
    double sonuc = Hesaplayici.Hesapla(a, b, op);
    lstGecmis.Items.Add($"{a} {op} {b} = {sonuc}");
    txtEkran.Text = "" + sonuc;
    lblOp.Text = "";
}`,
    },
    goals: [
      { label: 'Rakam + İşlem + "=" ile en az 1 hesaplama yap', check: (ctx) => ctx.clickedButtons.includes('btnEsittir') && (ctx.controls.find((c) => c.name === 'lstGecmis')?.items?.length || 0) >= 1 },
      { label: 'Hesaplayici sınıfını kullan', check: (ctx) => ctx.classesCode.includes('class Hesaplayici') },
    ],
  },
  {
    id: 'club',
    title: 'Kulüp Üye (Kalıtım)',
    icon: '🧬',
    level: 'ileri',
    subtitle: 'Kisi → Uye : Kisi (virtual & override)',
    description:
      'İleri seviye OOP kalıtım projesi: Temel `Kisi` sınıfından miras alan `Uye : Kisi` sınıfı ile kulüp ekiplerini yönet.',
    formTitle: 'KulupUyeKalitimForm.cs',
    formW: 560,
    formH: 400,
    formBackColor: '#f1f5f9',
    controls: [
      { id: 'cl_l1', kind: 'label', name: 'lblAd', text: 'Üye Adı:', x: 20, y: 24, w: 80, h: 24 },
      { id: 'cl_t1', kind: 'textbox', name: 'txtAd', text: 'Mert Arslan', x: 104, y: 20, w: 192, h: 30 },
      { id: 'cl_l2', kind: 'label', name: 'lblEkip', text: 'Ekip:', x: 312, y: 24, w: 48, h: 24 },
      { id: 'cl_cmb', kind: 'combobox', name: 'cmbEkip', text: 'Oyun Geliştirme', items: ['Oyun Geliştirme', 'Arduino & Robotik', 'Algoritma & AI', 'C# Masaüstü'], selectedIndex: 0, x: 364, y: 20, w: 176, h: 30 },
      { id: 'cl_chk', kind: 'checkbox', name: 'chkKaptan', text: 'Takım Kaptanı mı?', checked: false, x: 20, y: 64, w: 180, h: 24 },
      { id: 'cl_b1', kind: 'button', name: 'btnKaydet', text: 'Üye Kaydet', x: 364, y: 60, w: 176, h: 32, tone: 'primary' },
      { id: 'cl_lst', kind: 'listbox', name: 'lstUyeler', text: 'Kulüp Üyeleri', items: ['👑 Elif Yılmaz [Algoritma & AI]'], x: 20, y: 104, w: 520, h: 176 },
      { id: 'cl_b2', kind: 'button', name: 'btnKimlik', text: 'Kart Önizleme (MessageBox)', x: 20, y: 296, w: 224, h: 36, tone: 'success' },
      { id: 'cl_lo', kind: 'label', name: 'lblDurum', text: '1 üye kayıtlı', x: 264, y: 302, w: 260, h: 24 },
    ],
    classesCode: `class Kisi {
    public string Ad;
    public Kisi(string ad) {
        this.Ad = ad;
    }
    public virtual string KartSatiri() {
        return this.Ad;
    }
}

class Uye : Kisi {
    public string Ekip;
    public bool Kaptan;

    public Uye(string ad, string ekip, bool kaptan) : base(ad) {
        this.Ekip = ekip;
        this.Kaptan = kaptan;
    }

    public override string KartSatiri() {
        string rozet = this.Kaptan ? "👑 " : "👤 ";
        return $"{rozet}{this.Ad} [{this.Ekip}]";
    }
}`,
    handlers: {
      btnKaydet_Click: `if (string.IsNullOrWhiteSpace(txtAd.Text)) {
    MessageBox.Show("Lütfen üye adını yazın.", "Uyarı");
} else {
    Uye u = new Uye(txtAd.Text.Trim(), cmbEkip.Text, chkKaptan.Checked);
    lstUyeler.Items.Add(u.KartSatiri());
    lblDurum.Text = lstUyeler.Items.Count + " üye kayıtlı";
    txtAd.Text = "";
}`,
      btnKimlik_Click: `Uye ornek = new Uye(txtAd.Text == "" ? "Yeni Üye" : txtAd.Text, cmbEkip.Text, chkKaptan.Checked);
MessageBox.Show(ornek.KartSatiri(), "Kulüp Dijital Kimlik Kartı");`,
    },
    goals: [
      { label: 'Kalıtım kullanarak yeni üye kaydet', check: (ctx) => ctx.clickedButtons.includes('btnKaydet') && (ctx.controls.find((c) => c.name === 'lstUyeler')?.items?.length || 0) >= 2 },
      { label: 'Kimlik Kartı önizlemesini aç', check: (ctx) => ctx.clickedButtons.includes('btnKimlik') },
    ],
  },
  {
    id: 'canteen',
    title: 'Okul Kantini POS',
    icon: '🥪',
    level: 'orta',
    subtitle: 'class Urun & Dinamik Sepet Hesabı',
    description:
      'Kantin sipariş ekranı: Hızlı ürün butonlarıyla sepete ekle, adet ve kulüp kartı indirimini hesapla.',
    formTitle: 'KantinPOSForm.cs',
    formW: 560,
    formH: 400,
    formBackColor: '#f1f5f9',
    controls: [
      { id: 'cn_l1', kind: 'label', name: 'lblAdet', text: 'Adet:', x: 20, y: 24, w: 56, h: 24 },
      { id: 'cn_num', kind: 'numericupdown', name: 'numAdet', text: '2', value: 2, min: 1, max: 20, x: 80, y: 20, w: 80, h: 30 },
      { id: 'cn_chk', kind: 'checkbox', name: 'chkIndirim', text: 'Kulüp Kartı (%10 İndirim)', checked: true, x: 180, y: 24, w: 230, h: 24 },
      { id: 'cn_b1', kind: 'button', name: 'btnTost', text: '🥪 Tost (45 TL)', x: 20, y: 64, w: 164, h: 36, tone: 'primary' },
      { id: 'cn_b2', kind: 'button', name: 'btnAyran', text: '🥛 Ayran (15 TL)', x: 196, y: 64, w: 164, h: 36, tone: 'neutral' },
      { id: 'cn_b3', kind: 'button', name: 'btnCay', text: '🍵 Çay (10 TL)', x: 372, y: 64, w: 164, h: 36, tone: 'neutral' },
      { id: 'cn_lst', kind: 'listbox', name: 'lstSepet', text: 'Sepet', items: [], x: 20, y: 112, w: 516, h: 168 },
      { id: 'cn_lt', kind: 'label', name: 'lblToplam', text: '0', x: 20, y: 294, w: 240, h: 28, fontSize: 15, fontBold: true },
      { id: 'cn_b4', kind: 'button', name: 'btnFis', text: '🧾 Fiş Kes', x: 380, y: 292, w: 156, h: 36, tone: 'success' },
    ],
    classesCode: `class Urun {
    public string Ad;
    public int Fiyat;
    public Urun(string ad, int fiyat) {
        this.Ad = ad;
        this.Fiyat = fiyat;
    }
    public double Tutar(int adet, bool indirimli) {
        double ham = this.Fiyat * adet;
        return indirimli ? Math.Round(ham * 0.9) : ham;
    }
}`,
    handlers: {
      btnTost_Click: `int adet = Convert.ToInt32(numAdet.Value);
Urun u = new Urun("Kaşarlı Tost", 45);
double t = u.Tutar(adet, chkIndirim.Checked);
lstSepet.Items.Add($"{adet}x {u.Ad} = {t} TL");
lblToplam.Text = "" + (Convert.ToDouble(lblToplam.Text) + t);`,
      btnAyran_Click: `int adet = Convert.ToInt32(numAdet.Value);
Urun u = new Urun("Ayran", 15);
double t = u.Tutar(adet, chkIndirim.Checked);
lstSepet.Items.Add($"{adet}x {u.Ad} = {t} TL");
lblToplam.Text = "" + (Convert.ToDouble(lblToplam.Text) + t);`,
      btnCay_Click: `int adet = Convert.ToInt32(numAdet.Value);
Urun u = new Urun("Çay", 10);
double t = u.Tutar(adet, chkIndirim.Checked);
lstSepet.Items.Add($"{adet}x {u.Ad} = {t} TL");
lblToplam.Text = "" + (Convert.ToDouble(lblToplam.Text) + t);`,
      btnFis_Click: `MessageBox.Show($"Toplam Ödenecek: {lblToplam.Text} TL\\nAfiyet olsun!", "Kantin Fişi");`,
    },
    goals: [
      { label: 'Sepete en az 2 ürün ekle', check: (ctx) => (ctx.controls.find((c) => c.name === 'lstSepet')?.items?.length || 0) >= 2 },
      { label: 'Fiş Kes butonuna bas', check: (ctx) => ctx.clickedButtons.includes('btnFis') },
    ],
  },
];

const TOOLBOX_GROUPS: {
  group: string;
  items: { kind: ControlKind; label: string; icon: string; prefix: string; w: number; h: number }[];
}[] = [
  {
    group: 'Temel Kontroller',
    items: [
      { kind: 'button', label: 'Button', icon: '🔘', prefix: 'btn', w: 128, h: 36 },
      { kind: 'label', label: 'Label', icon: '🏷️', prefix: 'lbl', w: 144, h: 24 },
      { kind: 'textbox', label: 'TextBox', icon: '✏️', prefix: 'txt', w: 176, h: 32 },
      { kind: 'richtextbox', label: 'RichTextBox', icon: '📝', prefix: 'rtb', w: 224, h: 88 },
      { kind: 'checkbox', label: 'CheckBox', icon: '☑️', prefix: 'chk', w: 176, h: 24 },
      { kind: 'radiobutton', label: 'RadioButton', icon: '⭕', prefix: 'rdb', w: 168, h: 24 },
    ],
  },
  {
    group: 'Liste & Değerler',
    items: [
      { kind: 'listbox', label: 'ListBox', icon: '📋', prefix: 'lst', w: 224, h: 112 },
      { kind: 'combobox', label: 'ComboBox', icon: '🔽', prefix: 'cmb', w: 160, h: 30 },
      { kind: 'numericupdown', label: 'NumericUpDown', icon: '🔢', prefix: 'num', w: 104, h: 30 },
      { kind: 'trackbar', label: 'TrackBar', icon: '🎚️', prefix: 'trb', w: 184, h: 32 },
      { kind: 'datetimepicker', label: 'DateTimePicker', icon: '📅', prefix: 'dtp', w: 168, h: 30 },
    ],
  },
  {
    group: 'Görsel & Kapsayıcı',
    items: [
      { kind: 'progressbar', label: 'ProgressBar', icon: '📊', prefix: 'pb', w: 192, h: 24 },
      { kind: 'picturebox', label: 'PictureBox', icon: '🖼️', prefix: 'pic', w: 112, h: 96 },
      { kind: 'panel', label: 'GroupBox', icon: '⬜', prefix: 'grp', w: 240, h: 128 },
      { kind: 'tabcontrol', label: 'TabControl', icon: '🗂️', prefix: 'tab', w: 260, h: 140 },
      { kind: 'datagridview', label: 'DataGridView', icon: '📑', prefix: 'dgv', w: 280, h: 136 },
      { kind: 'timer', label: 'Timer', icon: '⏱️', prefix: 'tmr', w: 112, h: 48 },
    ],
  },
  {
    group: 'Giriş & Bağlantı',
    items: [
      { kind: 'maskedtextbox', label: 'MaskedTextBox', icon: '🔐', prefix: 'mtb', w: 176, h: 32 },
      { kind: 'linklabel', label: 'LinkLabel', icon: '🔗', prefix: 'lnk', w: 160, h: 24 },
      { kind: 'checkedlistbox', label: 'CheckedListBox', icon: '☑️', prefix: 'clb', w: 210, h: 112 },
    ],
  },
];

const COLOR_SWATCHES = ['#ffffff', '#f1f5f9', '#e2e8f0', '#dbeafe', '#dcfce7', '#fef3c7', '#fee2e2', '#0f172a', '#4f46e5', '#059669', '#dc2626'];

function defaultHandlerStub(ctrlName: string, kind: ControlKind, eventName: string): string {
  if (eventName === 'Load') {
    return `// Form açıldığında başlangıç ayarlarını buraya yaz`;
  }
  if (kind === 'button') {
    return `// ${ctrlName} tıklandığında çalışacak C# kodunu buraya yaz\nMessageBox.Show("${ctrlName} tıklandı!", "Bilgi");`;
  }
  if (kind === 'checkbox' || kind === 'radiobutton') {
    return `// ${ctrlName} seçimi değiştiğinde:\nif (${ctrlName}.Checked) {\n    MessageBox.Show("${ctrlName} işaretlendi!", "Durum");\n}`;
  }
  if (kind === 'trackbar' || kind === 'numericupdown') {
    return `// ${ctrlName} değeri değiştiğinde:\nConsole.WriteLine("${ctrlName} yeni değer: " + ${ctrlName}.Value);`;
  }
  if (kind === 'listbox' || kind === 'combobox' || kind === 'checkedlistbox') {
    return `// ${ctrlName} seçimi değiştiğinde:\nConsole.WriteLine("Seçilen: " + ${ctrlName}.Text);`;
  }
  if (kind === 'timer') {
    return `// Her Timer tikinde çalışır:\nConsole.WriteLine("${ctrlName} tik!");`;
  }
  if (kind === 'datagridview') {
    return `// Hücreye tıklandığında:\nConsole.WriteLine("${ctrlName} satır seçildi!");`;
  }
  if (kind === 'linklabel') {
    return `// Bağlantıya tıklandığında:\nMessageBox.Show("Bağlantı açılıyor: " + ${ctrlName}.Text, "Link");`;
  }
  return `// ${ctrlName}_${eventName} olayı:\nConsole.WriteLine("${ctrlName} güncellendi: " + ${ctrlName}.Text);`;
}

function buildFullFormClassCode(
  handlers: Record<string, string>,
  controls: FormControl[]
): { code: string; methodLines: Record<string, number> } {
  const orderedKeys: string[] = ['Form1_Load'];
  for (const ctl of controls) {
    const defEv = DEFAULT_EVENT_FOR_KIND[ctl.kind] || 'Click';
    const defKey = `${ctl.name}_${defEv}`;
    if (handlers[defKey] !== undefined && !orderedKeys.includes(defKey)) {
      orderedKeys.push(defKey);
    }
  }
  for (const k of Object.keys(handlers)) {
    if (!orderedKeys.includes(k)) orderedKeys.push(k);
  }

  const lines: string[] = [
    'using System;',
    'using System.Windows.Forms;',
    '',
    'public partial class Form1 : Form',
    '{',
    '    public Form1()',
    '    {',
    '        InitializeComponent();',
    '    }',
  ];

  const methodLines: Record<string, number> = {};

  for (const key of orderedKeys) {
    lines.push('');
    const signatureLine = lines.length + 1;
    methodLines[key] = signatureLine;
    lines.push(`    private void ${key}(object sender, EventArgs e)`);
    lines.push('    {');
    const rawBody = (handlers[key] ?? '// kod...').replace(/\r\n/g, '\n');
    const bodyLines = rawBody.split('\n');
    for (const bl of bodyLines) {
      lines.push(bl.trim().length > 0 ? `        ${bl}` : '');
    }
    lines.push('    }');
  }

  lines.push('}');
  return { code: lines.join('\n'), methodLines };
}

function findMatchingBraceCSharp(src: string, openIdx: number): number {
  let depth = 0;
  let i = openIdx;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '/') {
      while (i < n && src[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const q = ch;
      i++;
      while (i < n && src[i] !== q) {
        if (src[i] === '\\') i++;
        i++;
      }
      i++;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function parseFullFormClassCode(
  fullCode: string,
  prevHandlers: Record<string, string>
): { handlers: Record<string, string>; methodLines: Record<string, number> } {
  const nextHandlers: Record<string, string> = {};
  const methodLines: Record<string, number> = {};
  const methodRx = /\b(?:private|public|protected|internal)?\s*(?:async\s+)?void\s+([A-Za-z_]\w*)\s*\([^)]*\)\s*\{/g;
  let m: RegExpExecArray | null;
  let matchedAny = false;

  while ((m = methodRx.exec(fullCode)) !== null) {
    const methodName = m[1];
    if (methodName === 'InitializeComponent') continue;
    const openBraceIdx = fullCode.indexOf('{', m.index);
    if (openBraceIdx === -1) continue;
    const closeBraceIdx = findMatchingBraceCSharp(fullCode, openBraceIdx);
    const lineNum = fullCode.slice(0, m.index).split('\n').length;
    methodLines[methodName] = lineNum;
    matchedAny = true;

    if (closeBraceIdx === -1) {
      if (prevHandlers[methodName] !== undefined) {
        nextHandlers[methodName] = prevHandlers[methodName];
      }
      continue;
    }

    const rawBody = fullCode.slice(openBraceIdx + 1, closeBraceIdx).replace(/\r\n/g, '\n');
    const bodyLines = rawBody.split('\n');
    while (bodyLines.length > 0 && bodyLines[0].trim() === '') bodyLines.shift();
    while (bodyLines.length > 0 && bodyLines[bodyLines.length - 1].trim() === '') bodyLines.pop();

    const dedented = bodyLines.map((l) => l.replace(/^ {1,8}/, '')).join('\n');
    nextHandlers[methodName] = dedented;
    methodRx.lastIndex = closeBraceIdx + 1;
  }

  if (!matchedAny) {
    return { handlers: prevHandlers, methodLines };
  }
  return { handlers: nextHandlers, methodLines };
}

export const WinFormsStudio: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  // Varsayılan olarak Boş Form [0] açılır!
  const [projectIdx, setProjectIdx] = useState(0);
  const project = PROJECTS[projectIdx];

  const [formTitle, setFormTitle] = useState(project.formTitle);
  const [formW, setFormW] = useState(project.formW);
  const [formH, setFormH] = useState(project.formH);
  const [formBackColor, setFormBackColor] = useState(project.formBackColor);

  const [controls, setControls] = useState<FormControl[]>(() =>
    project.controls.map((c) => ({ ...c, items: c.items ? [...c.items] : undefined }))
  );
  const [classesCode, setClassesCode] = useState(project.classesCode);
  const [handlers, setHandlers] = useState<Record<string, string>>({ ...project.handlers });
  const [selectedControlId, setSelectedControlId] = useState<string>('');
  const [activeEventKey, setActiveEventKey] = useState<string>('Form1_Load');

  // Visual Studio workspace mode tabs: design | run | code | classes
  const [workspaceTab, setWorkspaceTab] = useState<'design' | 'run' | 'code' | 'classes'>('design');
  const [codeViewMode, setCodeViewMode] = useState<'full' | 'single'>('full');
  const [mobilePane, setMobilePane] = useState<'toolbox' | 'canvas' | 'code' | 'props'>('canvas');
  const [fullFormDraft, setFullFormDraft] = useState<string>(() =>
    buildFullFormClassCode(project.handlers, project.controls).code
  );
  const [wideDesigner, setWideDesigner] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<'props' | 'events'>('props');
  const [logs, setLogs] = useState<string[]>([]);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [messageBoxes, setMessageBoxes] = useState<{ title: string; message: string }[]>([]);
  const [clickedButtons, setClickedButtons] = useState<string[]>([]);
  const [completedProjects, setCompletedProjects] = useState<string[]>([]);

  // Drag / resize / pan / double-tap state
  const canvasScrollRef = useRef<HTMLDivElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const lastTapRef = useRef<{ id: string; time: number } | null>(null);
  const lastOpenedEventAtRef = useRef<number>(0);
  const panStateRef = useRef<{
    startX: number;
    startY: number;
    origScrollLeft: number;
    origScrollTop: number;
  } | null>(null);
  const dragStateRef = useRef<{
    id: string;
    mode: 'move' | 'resize';
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const onMove = (ev: PointerEvent) => {
      const ps = panStateRef.current;
      if (ps && canvasScrollRef.current) {
        const dx = ev.clientX - ps.startX;
        const dy = ev.clientY - ps.startY;
        canvasScrollRef.current.scrollLeft = ps.origScrollLeft - dx;
        canvasScrollRef.current.scrollTop = ps.origScrollTop - dy;
        return;
      }
      const ds = dragStateRef.current;
      if (!ds) return;
      const dx = ev.clientX - ds.startX;
      const dy = ev.clientY - ds.startY;
      if (!ds.moved && Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
      ds.moved = true;

      setControls((prev) =>
        prev.map((c) => {
          if (c.id !== ds.id) return c;
          if (ds.mode === 'move') {
            return {
              ...c,
              x: Math.max(4, Math.min(formW - c.w - 4, snap(ds.origX + dx))),
              y: Math.max(4, Math.min(formH - c.h - 4, snap(ds.origY + dy))),
            };
          }
          return {
            ...c,
            w: Math.max(40, Math.min(formW - c.x - 4, snap(ds.origW + dx))),
            h: Math.max(20, Math.min(formH - c.y - 4, snap(ds.origH + dy))),
          };
        })
      );
    };
    const onUp = () => {
      dragStateRef.current = null;
      panStateRef.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [formH, formW]);

  const loadProject = (idx: number) => {
    const proj = PROJECTS[idx];
    sound.click();
    setProjectIdx(idx);
    setFormTitle(proj.formTitle);
    setFormW(proj.formW);
    setFormH(proj.formH);
    setFormBackColor(proj.formBackColor);
    const clonedControls = proj.controls.map((c) => ({ ...c, items: c.items ? [...c.items] : undefined }));
    setControls(clonedControls);
    setClassesCode(proj.classesCode);
    setHandlers({ ...proj.handlers });
    setFullFormDraft(buildFullFormClassCode(proj.handlers, clonedControls).code);
    const firstBtn = proj.controls.find((c) => c.kind === 'button') || proj.controls[0];
    setSelectedControlId(firstBtn?.id || '');
    const firstEventKey = Object.keys(proj.handlers)[0] || 'Form1_Load';
    setActiveEventKey(firstEventKey);
    setWorkspaceTab(proj.id === 'blank' ? 'design' : 'run');
    setMobilePane('canvas');
    setLogs([]);
    setRuntimeError(null);
    setErrorLine(null);
    setMessageBoxes([]);
    setClickedButtons([]);
  };

  const selectedControl = controls.find((c) => c.id === selectedControlId) || null;

  const openEventInCodeEditor = (ctrlName: string, kind: ControlKind | 'form', eventName?: string) => {
    const now = Date.now();
    if (now - lastOpenedEventAtRef.current < 250) return;
    lastOpenedEventAtRef.current = now;
    sound.click();
    const resolvedEvent =
      eventName || (kind === 'form' ? 'Load' : DEFAULT_EVENT_FOR_KIND[kind] || 'Click');
    const key = `${ctrlName}_${resolvedEvent}`;
    setHandlers((prev) => {
      if (prev[key] !== undefined) {
        setFullFormDraft(buildFullFormClassCode(prev, controls).code);
        return prev;
      }
      const stub =
        kind === 'form'
          ? defaultHandlerStub('Form1', 'panel', 'Load')
          : defaultHandlerStub(ctrlName, kind, resolvedEvent);
      const next = { ...prev, [key]: stub };
      setFullFormDraft(buildFullFormClassCode(next, controls).code);
      return next;
    });
    setActiveEventKey(key);
    setWorkspaceTab('code');
    setMobilePane('code');
  };

  const openEventCodeForControl = (ctl: FormControl) => {
    openEventInCodeEditor(ctl.name, ctl.kind);
  };

  const handleAddControl = (tool: (typeof TOOLBOX_GROUPS)[number]['items'][number]) => {
    sound.click();
    const existingNames = new Set(controls.map((c) => c.name));
    let n = 1;
    while (existingNames.has(`${tool.prefix}${n}`)) n++;
    const name = `${tool.prefix}${n}`;
    const newCtrl: FormControl = {
      id: `ctl-${Date.now()}-${Math.random()}`,
      kind: tool.kind,
      name,
      text:
        tool.kind === 'textbox' || tool.kind === 'richtextbox' || tool.kind === 'maskedtextbox'
          ? ''
          : tool.kind === 'button'
          ? `Button ${n}`
          : tool.kind === 'panel'
          ? `GroupBox ${n}`
          : tool.kind === 'picturebox'
          ? '🚀'
          : tool.kind === 'numericupdown'
          ? '1'
          : tool.kind === 'linklabel'
          ? 'Kulüp Sitesine Git'
          : tool.kind === 'tabcontrol'
          ? 'Sekme 1 | Sekme 2'
          : tool.kind === 'timer'
          ? '1000 ms'
          : tool.label,
      x: snap(24 + (controls.length % 5) * 24),
      y: snap(24 + (controls.length % 6) * 32),
      w: tool.w,
      h: tool.h,
      items:
        tool.kind === 'listbox' || tool.kind === 'combobox' || tool.kind === 'checkedlistbox'
          ? ['Öğe 1', 'Öğe 2', 'Öğe 3']
          : undefined,
      selectedIndex: tool.kind === 'combobox' ? 0 : -1,
      checked: tool.kind === 'checkbox' || tool.kind === 'radiobutton' ? false : undefined,
      value:
        tool.kind === 'progressbar' || tool.kind === 'trackbar'
          ? 50
          : tool.kind === 'numericupdown'
          ? 1
          : undefined,
      min: tool.kind === 'numericupdown' || tool.kind === 'trackbar' ? 0 : undefined,
      max: tool.kind === 'numericupdown' || tool.kind === 'trackbar' ? 100 : undefined,
      tone: tool.kind === 'button' ? 'primary' : undefined,
      enabled: true,
      visible: true,
      fontSize: 12,
    };
    const nextControls = [...controls, newCtrl];
    setControls(nextControls);
    setSelectedControlId(newCtrl.id);
    setMobilePane('canvas');
    if (workspaceTab !== 'design') {
      setWorkspaceTab('design');
    }
    const defEv = DEFAULT_EVENT_FOR_KIND[tool.kind] || 'Click';
    if (tool.kind === 'button') {
      const evKey = `${name}_${defEv}`;
      setHandlers((prev) => {
        const nextH = {
          ...prev,
          [evKey]: defaultHandlerStub(name, 'button', 'Click'),
        };
        setFullFormDraft(buildFullFormClassCode(nextH, nextControls).code);
        return nextH;
      });
      setActiveEventKey(evKey);
    }
  };

  const handleDeleteSelected = () => {
    if (!selectedControl) return;
    sound.click();
    const removedId = selectedControl.id;
    const remaining = controls.filter((c) => c.id !== removedId);
    setControls(remaining);
    setSelectedControlId(remaining[0]?.id || '');
  };

  // Klavyeden Delete veya Backspace ile seçili kontrolü sil (Tasarım modunda, input dışındayken)
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (workspaceTab !== 'design' || !selectedControlId) return;
      if (ev.key !== 'Delete' && ev.key !== 'Backspace') return;
      const target = ev.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase() || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      ev.preventDefault();
      sound.click();
      setControls((prev) => {
        const remaining = prev.filter((c) => c.id !== selectedControlId);
        setSelectedControlId(remaining[0]?.id || '');
        return remaining;
      });
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [workspaceTab, selectedControlId]);

  const updateControlProp = (id: string, patch: Partial<FormControl>) => {
    setControls((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const next = { ...c, ...patch };
        if (patch.name && patch.name !== c.name) {
          // Migrate event keys seamlessly if control renamed
          const oldPrefix = `${c.name}_`;
          const newPrefix = `${patch.name}_`;
          setHandlers((prevH) => {
            const nextH: Record<string, string> = {};
            for (const [k, v] of Object.entries(prevH)) {
              nextH[k.startsWith(oldPrefix) ? `${newPrefix}${k.slice(oldPrefix.length)}` : k] = v;
            }
            return nextH;
          });
        }
        return next;
      })
    );
  };

  const executeControlEvent = (
    ctrl: FormControl,
    eventName: string,
    overrideState?: { text?: string; checked?: boolean; value?: number; selectedIndex?: number; controlsSnapshot?: FormControl[] }
  ) => {
    const key = `${ctrl.name}_${eventName}`;
    const legacyKey = ctrl.name;
    const handlerBody = handlers[key] ?? handlers[legacyKey] ?? '';
    if (!handlerBody.trim()) return;

    setRuntimeError(null);
    setErrorLine(null);
    const workingControls = overrideState?.controlsSnapshot ?? controls;
    const liveProxies: Record<string, Record<string, unknown>> = {};
    const snapshotItems: Record<string, string[]> = {};

    for (const c of workingControls) {
      const effText = c.id === ctrl.id && overrideState?.text !== undefined ? overrideState.text : c.text;
      const effChecked = c.id === ctrl.id && overrideState?.checked !== undefined ? overrideState.checked : Boolean(c.checked);
      const effValue = c.id === ctrl.id && overrideState?.value !== undefined ? overrideState.value : (c.value ?? 0);
      const effSelIdx = c.id === ctrl.id && overrideState?.selectedIndex !== undefined ? overrideState.selectedIndex : (c.selectedIndex ?? -1);

      if (c.kind === 'listbox' || c.kind === 'combobox') {
        const itemsArr = [...(c.items || [])];
        snapshotItems[c.name] = itemsArr;
        liveProxies[c.name] = {
          Name: c.name,
          Text: effText,
          Enabled: c.enabled !== false,
          Visible: c.visible !== false,
          BackColor: c.backColor || '#ffffff',
          ForeColor: c.foreColor || '#0f172a',
          SelectedIndex: effSelIdx,
          SelectedItem: effSelIdx >= 0 ? itemsArr[effSelIdx] ?? '' : effText,
          Items: {
            Add: (item: unknown) => {
              itemsArr.push(String(item));
            },
            Clear: () => {
              itemsArr.length = 0;
            },
            RemoveAt: (idx: number) => {
              if (idx >= 0 && idx < itemsArr.length) itemsArr.splice(idx, 1);
            },
            get Count() {
              return itemsArr.length;
            },
            get length() {
              return itemsArr.length;
            },
          },
        };
      } else {
        liveProxies[c.name] = {
          Name: c.name,
          Text: effText,
          Checked: effChecked,
          Value: effValue,
          Enabled: c.enabled !== false,
          Visible: c.visible !== false,
          BackColor: c.backColor || '',
          ForeColor: c.foreColor || '',
        };
      }
    }

    const poppedBoxes: { title: string; message: string }[] = [];
    const combinedCSharp = `${classesCode}\n\n${handlerBody}`;

    const res = runCode({
      language: 'csharp',
      code: combinedCSharp,
      extraGlobals: {
        ...liveProxies,
        __onMessageBox: (message: string, title: string) => {
          poppedBoxes.push({ title, message });
        },
      },
    });

    if (!res.success) {
      sound.wrong();
      setRuntimeError(res.error || 'C# kodunda hata oluştu.');
      const classesLinesCount = classesCode ? classesCode.split('\n').length + 2 : 0;
      const rawErrLine = res.errorLine ? Math.max(1, res.errorLine - classesLinesCount) : 1;
      if (codeViewMode === 'full') {
        const parsed = parseFullFormClassCode(fullFormDraft, handlers);
        const methodStart = parsed.methodLines[key] ?? parsed.methodLines[activeEventKey];
        setErrorLine(methodStart ? methodStart + rawErrLine + 1 : rawErrLine);
      } else {
        setErrorLine(rawErrLine);
      }
      emitMascotEvent({
        mood: 'oops',
        message: 'C# olay kodunda bir hata var. Satır sonu `;` ve kontrol adlarını kontrol et!',
        contextTopic: project.title,
        contextCode: combinedCSharp,
        lastError: res.error,
      });
      return false;
    }

    if (eventName === 'Click') sound.correct();

    const nextControls = workingControls.map((c) => {
      const proxy = liveProxies[c.name];
      if (!proxy) return c;
      const baseUpdate: Partial<FormControl> = {
        text: String(proxy.Text ?? c.text),
        enabled: Boolean(proxy.Enabled),
        visible: Boolean(proxy.Visible),
        backColor: typeof proxy.BackColor === 'string' && proxy.BackColor ? proxy.BackColor : c.backColor,
        foreColor: typeof proxy.ForeColor === 'string' && proxy.ForeColor ? proxy.ForeColor : c.foreColor,
      };
      if (c.kind === 'listbox' || c.kind === 'combobox') {
        const nextItems = [...snapshotItems[c.name]];
        return {
          ...c,
          ...baseUpdate,
          items: nextItems,
          selectedIndex:
            c.selectedIndex !== undefined && c.selectedIndex >= nextItems.length
              ? nextItems.length - 1
              : c.selectedIndex,
        };
      }
      return {
        ...c,
        ...baseUpdate,
        checked: c.kind === 'checkbox' || c.kind === 'radiobutton' ? Boolean(proxy.Checked) : c.checked,
        value:
          c.kind === 'progressbar' || c.kind === 'trackbar' || c.kind === 'numericupdown'
            ? Number(proxy.Value ?? c.value ?? 0)
            : c.value,
      };
    });

    const nextClicked = [...clickedButtons, ctrl.name];
    const nextBoxes = [...messageBoxes, ...poppedBoxes];
    const nextLogs = [
      `▶ ${key}() (${res.durationMs} ms)${res.output ? ` → ${res.output.trim()}` : ''}`,
      ...logs,
    ].slice(0, 10);

    setControls(nextControls);
    setClickedButtons(nextClicked);
    setLogs(nextLogs);
    if (poppedBoxes.length > 0) setMessageBoxes(nextBoxes);

    const allMet = project.goals.every((g) =>
      g.check({
        controls: nextControls,
        logs: nextLogs,
        clickedButtons: nextClicked,
        messageBoxes: nextBoxes.map((b) => b.message),
        classesCode,
      })
    );

    if (allMet && !completedProjects.includes(project.id)) {
      setCompletedProjects((prev) => [...prev, project.id]);
      const isNewBadge = !profile.badges.includes('winforms_builder');
      onUpdateProfile((p) => awardXp(p, 70, 'winforms_builder'));
      sound.levelUp();
      emitMascotEvent({
        mood: 'celebrate',
        message: isNewBadge
          ? `"${project.title}" C# uygulaman başarıyla çalıştı ve C# Form Mimarı rozetini kazandın! (+70 XP)`
          : `"${project.title}" C# projesini başarıyla tamamladın! (+70 XP)`,
      });
    }
    return true;
  };

  const goalCtx: RuntimeCheckCtx = {
    controls,
    logs,
    clickedButtons,
    messageBoxes: messageBoxes.map((b) => b.message),
    classesCode,
  };

  const selectedEvents = useMemo(() => {
    if (!selectedControl) return ['Form1_Load'];
    return (AVAILABLE_EVENTS_FOR_KIND[selectedControl.kind] || ['Click']).map(
      (ev) => `${selectedControl.name}_${ev}`
    );
  }, [selectedControl]);

  const allHandlerKeys = useMemo(() => {
    const keys = new Set<string>(Object.keys(handlers));
    if (activeEventKey) keys.add(activeEventKey);
    return Array.from(keys);
  }, [handlers, activeEventKey]);

  const activeHandlerCode = handlers[activeEventKey] ?? '';
  const fullFormMethodLines = useMemo(
    () => parseFullFormClassCode(fullFormDraft, handlers).methodLines,
    [fullFormDraft, handlers]
  );

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-4 pb-24 overflow-x-clip">
      <PageHeaderBar
        title="C# WinForms & OOP Tasarım Stüdyosu"
        subtitle="Visual Studio tarzı Form Tasarımcısı: Araç ekle, kontrole ÇİFT TIKLA veya ⚡ Olay Kodu Yaz'a bas, Çalıştır Modunda test et"
        onBack={onBack || (() => {})}
        aiQuestion={`"${project.title}" projesindeki C# OOP sınıfı ve form olayları (${activeEventKey}) nasıl çalışıyor? Bana sade anlatır mısın?`}
        aiTopic={project.title}
        aiCode={`${classesCode}\n\n// ${activeEventKey}:\n${activeHandlerCode}`}
      />

      {/* Preset Template Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Form Projeleri:
          </span>
          {PROJECTS.map((proj, idx) => {
            const active = proj.id === project.id;
            const done = completedProjects.includes(proj.id);
            const lvl = SKILL_LEVELS[proj.level];
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => loadProject(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <span>{proj.icon}</span>
                <span>{proj.title}</span>
                <span className="text-[10px] opacity-75">({lvl.label.split(' ')[0]})</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => loadProject(projectIdx)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 cursor-pointer"
          title="Formu başlangıç haline sıfırla"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Sıfırla</span>
        </button>
      </div>

      {/* Dedicated Mobile 4-Tab Switcher (< xl) */}
      <div className="xl:hidden grid grid-cols-4 gap-1.5 rounded-xl border border-slate-800 bg-[#111827] p-1.5">
        {(
          [
            { id: 'toolbox', label: '🧰 Araçlar' },
            { id: 'canvas', label: '🪟 Form Tuvali' },
            { id: 'code', label: '💻 Form1.cs Kod' },
            { id: 'props', label: '⚙️ Özellikler' },
          ] as const
        ).map((tab) => {
          const active = mobilePane === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.click();
                setMobilePane(tab.id);
                if (tab.id === 'code') {
                  setWorkspaceTab('code');
                } else if (tab.id === 'canvas' && (workspaceTab === 'code' || workspaceTab === 'classes')) {
                  setWorkspaceTab('design');
                }
              }}
              className={`px-2 py-2 rounded-lg text-[11px] font-semibold transition cursor-pointer text-center truncate ${
                active
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main 3-Column Visual Studio Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT COLUMN (2 cols): Categorized Toolbox + Goals */}
        <div className={`${mobilePane === 'toolbox' ? 'block' : 'hidden xl:block'} xl:col-span-2 space-y-3`}>
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-indigo-400" />
                Araç Kutusu (20)
              </h2>
            </div>

            <div className="space-y-3 max-h-[470px] overflow-y-auto pr-0.5">
              {TOOLBOX_GROUPS.map((grp) => (
                <div key={grp.group} className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">
                    {grp.group}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-1 gap-1">
                    {grp.items.map((tool) => (
                      <button
                        key={tool.kind}
                        type="button"
                        onClick={() => handleAddControl(tool)}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 text-xs font-medium text-slate-200 transition cursor-pointer min-w-0"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <span>{tool.icon}</span>
                          <span className="truncate">{tool.label}</span>
                        </span>
                        <Plus className="w-3 h-3 text-indigo-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Görevler
            </h2>
            <div className="space-y-1.5">
              {project.goals.map((g, i) => {
                const ok = g.check(goalCtx);
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-2 text-[11px] px-2 py-1.5 rounded-lg border ${
                      ok
                        ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${ok ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span>{g.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (7 cols or 12 wide): Visual Studio Tabbed Designer / Runner / Form1.cs / Models.cs */}
        <div className={`${mobilePane === 'canvas' || mobilePane === 'code' ? 'block' : 'hidden xl:block'} ${wideDesigner ? 'xl:col-span-12' : 'xl:col-span-7'} space-y-3`}>
          {/* VS Document Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#111827] px-3 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWorkspaceTab('design');
                  setMobilePane('canvas');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  workspaceTab === 'design'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <MousePointer2 className="w-3.5 h-3.5" />
                <span>Tasarım [Design]</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWorkspaceTab('run');
                  setMobilePane('canvas');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  workspaceTab === 'run'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>▶ Çalıştır [Runtime]</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setFullFormDraft(buildFullFormClassCode(handlers, controls).code);
                  setWorkspaceTab('code');
                  setMobilePane('code');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  workspaceTab === 'code'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{formTitle} (Olay Kodu)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWorkspaceTab('classes');
                  setMobilePane('code');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  workspaceTab === 'classes'
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Models.cs (Sınıflar)</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400">
                {formW}×{formH}
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWideDesigner((v) => !v);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                  wideDesigner
                    ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {wideDesigner ? (
                  <>
                    <Minimize2 className="w-3 h-3" /> Normal
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3 h-3" /> Geniş Tasarım
                  </>
                )}
              </button>
            </div>
          </div>

          {/* TAB 1 & 2: DESIGNER OR LIVE FORM SURFACE */}
          {(workspaceTab === 'design' || workspaceTab === 'run') && (
            <>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-300">
                  {workspaceTab === 'design' ? (
                    <>
                      💡 <strong className="text-white">İpucu:</strong> Bileşeni sürükle (sağ tık ile de taşı/kaydır), köşeden boyutlandır veya{' '}
                      <strong className="text-indigo-300">ÇİFT TIKLA</strong> ile doğrudan{' '}
                      <code className="text-amber-300">Form1.cs</code> olay kodunu aç!
                    </>
                  ) : (
                    <>
                      ▶ <strong className="text-emerald-300">Canlı Uygulama Modu:</strong> Butonlara bas, metin yaz ve C# olaylarının sonucunu gör.
                    </>
                  )}
                </span>
                {selectedControl && workspaceTab === 'design' && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEventCodeForControl(selectedControl)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold cursor-pointer"
                    >
                      <Zap className="w-3 h-3" />
                      <span>⚡ Olay Kodu Yaz ({selectedControl.name}_{DEFAULT_EVENT_FOR_KIND[selectedControl.kind]})</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteSelected}
                      title="Seçili bileşeni sil (Delete)"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-200 font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>🗑️ Sil</span>
                    </button>
                  </div>
                )}
              </div>

              <div
                ref={canvasScrollRef}
                onContextMenu={(e) => e.preventDefault()}
                className="overflow-auto rounded-xl border border-slate-800 bg-slate-200"
              >
                {/* Windows Title Bar */}
                <div className="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between border-b border-slate-700">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <AppWindow className="w-4 h-4 text-indigo-400" />
                    <span>{formTitle}</span>
                    {workspaceTab === 'design' && (
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                        [Design]
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  </div>
                </div>

                {/* Interactive Form Canvas */}
                <div
                  ref={surfaceRef}
                  onContextMenu={(e) => e.preventDefault()}
                  onPointerDown={(e) => {
                    if (e.pointerType === 'mouse' && e.button === 2 && canvasScrollRef.current) {
                      e.preventDefault();
                      panStateRef.current = {
                        startX: e.clientX,
                        startY: e.clientY,
                        origScrollLeft: canvasScrollRef.current.scrollLeft,
                        origScrollTop: canvasScrollRef.current.scrollTop,
                      };
                      return;
                    }
                    if (workspaceTab === 'design') setSelectedControlId('');
                  }}
                  onDoubleClick={(e) => {
                    if (workspaceTab === 'design' && e.target === e.currentTarget) {
                      openEventInCodeEditor('Form1', 'form', 'Load');
                    }
                  }}
                  className="relative text-slate-900 select-none mx-auto"
                  style={{
                    width: `${formW}px`,
                    height: `${formH}px`,
                    backgroundColor: formBackColor,
                    backgroundImage:
                      workspaceTab === 'design'
                        ? 'radial-gradient(circle, rgba(100,116,139,0.32) 1px, transparent 1px)'
                        : undefined,
                    backgroundSize: workspaceTab === 'design' ? '8px 8px' : undefined,
                  }}
                >
                  {controls.length === 0 && workspaceTab === 'design' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                      <div className="rounded-xl border border-dashed border-slate-400 bg-white/75 px-6 py-5 max-w-sm space-y-1.5">
                        <div className="text-sm font-bold text-slate-800">Boş Windows Formu</div>
                        <p className="text-xs text-slate-600">
                          <strong>Araçlar</strong> sekmesinden Button, TextBox, Label veya ListBox ekle.
                          Kontrole <strong>çift tıkla</strong> veya <strong>⚡ Olay Kodu Yaz</strong> butonuna bas!
                        </p>
                      </div>
                    </div>
                  )}

                  {controls.map((ctl) => {
                    if (workspaceTab === 'run' && ctl.visible === false) return null;

                    const isSel = ctl.id === selectedControlId;
                    const startDrag = (e: React.PointerEvent, mode: 'move' | 'resize') => {
                      if (workspaceTab !== 'design') return;
                      if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
                      e.stopPropagation();
                      if (e.button === 2) e.preventDefault();
                      try {
                        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore synthetic events
                      }
                      setSelectedControlId(ctl.id);
                      dragStateRef.current = {
                        id: ctl.id,
                        mode,
                        startX: e.clientX,
                        startY: e.clientY,
                        origX: ctl.x,
                        origY: ctl.y,
                        origW: ctl.w,
                        origH: ctl.h,
                        moved: false,
                      };
                    };

                    const designOutline =
                      workspaceTab === 'design'
                        ? isSel
                          ? 'ring-2 ring-indigo-600 cursor-move touch-none'
                          : 'hover:ring-1 hover:ring-indigo-400 cursor-move touch-none'
                        : isSel
                        ? 'ring-1 ring-indigo-500/40'
                        : '';

                    const textStyle: React.CSSProperties = {
                      fontSize: ctl.fontSize ? `${ctl.fontSize}px` : undefined,
                      fontWeight: ctl.fontBold ? 700 : undefined,
                      textAlign: ctl.textAlign,
                      color: ctl.foreColor || undefined,
                    };

                    const isDisabled = workspaceTab === 'run' && ctl.enabled === false;

                    return (
                      <div
                        key={ctl.id}
                        onContextMenu={(e) => e.preventDefault()}
                        onPointerDown={(e) => {
                          if (workspaceTab === 'design') {
                            startDrag(e, 'move');
                          } else {
                            e.stopPropagation();
                            setSelectedControlId(ctl.id);
                          }
                        }}
                        onPointerUp={(e) => {
                          try {
                            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
                              (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                            }
                          } catch {
                            // Ignore
                          }
                          if (workspaceTab !== 'design') return;
                          const ds = dragStateRef.current;
                          if (ds && ds.id === ctl.id && !ds.moved && e.button !== 2) {
                            const now = Date.now();
                            if (
                              lastTapRef.current &&
                              lastTapRef.current.id === ctl.id &&
                              now - lastTapRef.current.time <= 380
                            ) {
                              lastTapRef.current = null;
                              dragStateRef.current = null;
                              openEventCodeForControl(ctl);
                              return;
                            }
                            lastTapRef.current = { id: ctl.id, time: now };
                          }
                        }}
                        onDoubleClick={(e) => {
                          if (workspaceTab !== 'design') return;
                          e.stopPropagation();
                          dragStateRef.current = null;
                          lastTapRef.current = null;
                          openEventCodeForControl(ctl);
                        }}
                        title={
                          workspaceTab === 'design'
                            ? `${ctl.name} (${ctl.kind}) — Çift tıkla: Olay kodunu aç · Sürükle: Taşı`
                            : ctl.name
                        }
                        style={{
                          left: `${ctl.x}px`,
                          top: `${ctl.y}px`,
                          width: `${ctl.w}px`,
                          height: `${ctl.h}px`,
                          opacity: ctl.visible === false ? 0.45 : isDisabled ? 0.55 : 1,
                        }}
                        className={`absolute rounded ${designOutline} ${
                          ctl.kind === 'panel' ? 'z-0' : 'z-10'
                        }`}
                      >
                        <div className={`w-full h-full ${workspaceTab === 'design' ? 'pointer-events-none' : ''}`}>
                        {ctl.kind === 'panel' && (
                          <div
                            className="w-full h-full rounded border border-slate-300 px-2.5 pt-1 text-[11px] font-semibold"
                            style={{ backgroundColor: ctl.backColor || 'rgba(255,255,255,0.72)', color: ctl.foreColor || '#475569' }}
                          >
                            {ctl.text}
                          </div>
                        )}

                        {ctl.kind === 'label' && (
                          <div
                            className="w-full h-full flex items-center text-xs font-semibold text-slate-800 truncate px-0.5"
                            style={{
                              ...textStyle,
                              justifyContent:
                                ctl.textAlign === 'center'
                                  ? 'center'
                                  : ctl.textAlign === 'right'
                                  ? 'flex-end'
                                  : 'flex-start',
                              backgroundColor: ctl.backColor || undefined,
                            }}
                          >
                            {ctl.text}
                          </div>
                        )}

                        {ctl.kind === 'textbox' && (
                          <input
                            type={ctl.passwordChar ? 'password' : 'text'}
                            readOnly={workspaceTab === 'design' || ctl.readOnly}
                            disabled={isDisabled}
                            value={ctl.text}
                            placeholder={ctl.placeholder || ctl.name}
                            onChange={(e) => {
                              const nextVal = e.target.value;
                              updateControlProp(ctl.id, { text: nextVal });
                              if (workspaceTab === 'run' && handlers[`${ctl.name}_TextChanged`]) {
                                executeControlEvent(ctl, 'TextChanged', { text: nextVal });
                              }
                            }}
                            style={{
                              ...textStyle,
                              backgroundColor: ctl.backColor || '#ffffff',
                            }}
                            className="w-full h-full rounded border border-slate-300 px-2.5 text-xs text-slate-900 shadow-inner focus:outline-none focus:border-indigo-500"
                          />
                        )}

                        {ctl.kind === 'richtextbox' && (
                          <textarea
                            readOnly={workspaceTab === 'design' || ctl.readOnly}
                            disabled={isDisabled}
                            value={ctl.text}
                            placeholder={ctl.placeholder || ctl.name}
                            onChange={(e) => {
                              const nextVal = e.target.value;
                              updateControlProp(ctl.id, { text: nextVal });
                              if (workspaceTab === 'run' && handlers[`${ctl.name}_TextChanged`]) {
                                executeControlEvent(ctl, 'TextChanged', { text: nextVal });
                              }
                            }}
                            style={{
                              ...textStyle,
                              backgroundColor: ctl.backColor || '#ffffff',
                            }}
                            className="w-full h-full rounded border border-slate-300 p-2 text-xs text-slate-900 shadow-inner focus:outline-none focus:border-indigo-500 resize-none"
                          />
                        )}

                        {ctl.kind === 'button' && (
                          <button
                            type="button"
                            disabled={isDisabled}
                            onClick={() => {
                              if (workspaceTab === 'run') {
                                executeControlEvent(ctl, 'Click');
                              }
                            }}
                            style={{
                              fontSize: ctl.fontSize ? `${ctl.fontSize}px` : undefined,
                              fontWeight: ctl.fontBold === false ? 500 : 700,
                              backgroundColor: ctl.backColor || undefined,
                              color: ctl.foreColor || undefined,
                            }}
                            className={`w-full h-full rounded text-xs shadow-sm transition flex items-center justify-center ${
                              workspaceTab === 'run' ? 'cursor-pointer active:scale-[0.98]' : 'cursor-move'
                            } ${
                              ctl.backColor
                                ? ''
                                : ctl.tone === 'primary'
                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                                : ctl.tone === 'success'
                                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                                : ctl.tone === 'danger'
                                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                                : 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300'
                            }`}
                          >
                            {ctl.text}
                          </button>
                        )}

                        {ctl.kind === 'listbox' && (
                          <div
                            className="w-full h-full rounded border border-slate-300 p-1.5 overflow-y-auto text-xs space-y-0.5"
                            style={{ backgroundColor: ctl.backColor || '#ffffff' }}
                          >
                            {(ctl.items || []).length === 0 ? (
                              <div className="text-slate-400 italic text-[11px]">(Liste boş)</div>
                            ) : (
                              (ctl.items || []).map((it, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => {
                                    if (workspaceTab !== 'run') return;
                                    updateControlProp(ctl.id, { selectedIndex: i, text: it });
                                    if (handlers[`${ctl.name}_SelectedIndexChanged`]) {
                                      executeControlEvent(ctl, 'SelectedIndexChanged', {
                                        selectedIndex: i,
                                        text: it,
                                      });
                                    }
                                  }}
                                  className={`w-full text-left px-2 py-1 rounded text-[11px] font-mono truncate cursor-pointer ${
                                    ctl.selectedIndex === i
                                      ? 'bg-indigo-600 text-white'
                                      : 'hover:bg-slate-100 text-slate-800'
                                  }`}
                                >
                                  {it}
                                </button>
                              ))
                            )}
                          </div>
                        )}

                        {ctl.kind === 'combobox' && (
                          <select
                            disabled={workspaceTab === 'design' || isDisabled}
                            value={ctl.text}
                            onChange={(e) => {
                              const idx = (ctl.items || []).indexOf(e.target.value);
                              const nextIdx = idx >= 0 ? idx : 0;
                              updateControlProp(ctl.id, {
                                text: e.target.value,
                                selectedIndex: nextIdx,
                              });
                              if (workspaceTab === 'run' && handlers[`${ctl.name}_SelectedIndexChanged`]) {
                                executeControlEvent(ctl, 'SelectedIndexChanged', {
                                  text: e.target.value,
                                  selectedIndex: nextIdx,
                                });
                              }
                            }}
                            className="w-full h-full rounded border border-slate-300 bg-white px-2 text-xs text-slate-900"
                          >
                            {(ctl.items || ['Seçenek 1']).map((it, idx) => (
                              <option key={idx} value={it}>
                                {it}
                              </option>
                            ))}
                          </select>
                        )}

                        {ctl.kind === 'checkbox' && (
                          <label className="w-full h-full flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              disabled={workspaceTab === 'design' || isDisabled}
                              checked={Boolean(ctl.checked)}
                              onChange={(e) => {
                                const chk = e.target.checked;
                                updateControlProp(ctl.id, { checked: chk });
                                if (workspaceTab === 'run' && handlers[`${ctl.name}_CheckedChanged`]) {
                                  executeControlEvent(ctl, 'CheckedChanged', { checked: chk });
                                }
                              }}
                              className="rounded border-slate-400"
                            />
                            <span className="truncate" style={textStyle}>{ctl.text}</span>
                          </label>
                        )}

                        {ctl.kind === 'radiobutton' && (
                          <label className="w-full h-full flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                            <input
                              type="radio"
                              disabled={workspaceTab === 'design' || isDisabled}
                              checked={Boolean(ctl.checked)}
                              onChange={(e) => {
                                const chk = e.target.checked;
                                const updated = controls.map((other) =>
                                  other.kind === 'radiobutton'
                                    ? { ...other, checked: other.id === ctl.id ? chk : false }
                                    : other
                                );
                                setControls(updated);
                                if (workspaceTab === 'run' && handlers[`${ctl.name}_CheckedChanged`]) {
                                  executeControlEvent(ctl, 'CheckedChanged', {
                                    checked: chk,
                                    controlsSnapshot: updated,
                                  });
                                }
                              }}
                            />
                            <span className="truncate" style={textStyle}>{ctl.text}</span>
                          </label>
                        )}

                        {ctl.kind === 'numericupdown' && (
                          <input
                            type="number"
                            disabled={workspaceTab === 'design' || isDisabled}
                            min={ctl.min ?? 0}
                            max={ctl.max ?? 100}
                            value={ctl.value ?? 0}
                            onChange={(e) => {
                              const val = Number(e.target.value) || 0;
                              updateControlProp(ctl.id, { value: val, text: String(val) });
                              if (workspaceTab === 'run' && handlers[`${ctl.name}_ValueChanged`]) {
                                executeControlEvent(ctl, 'ValueChanged', { value: val, text: String(val) });
                              }
                            }}
                            className="w-full h-full rounded border border-slate-300 bg-white px-2 text-xs text-slate-900 font-mono"
                          />
                        )}

                        {ctl.kind === 'trackbar' && (
                          <div className="w-full h-full flex items-center gap-2 px-1">
                            <input
                              type="range"
                              disabled={workspaceTab === 'design' || isDisabled}
                              min={ctl.min ?? 0}
                              max={ctl.max ?? 100}
                              value={ctl.value ?? 50}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                updateControlProp(ctl.id, { value: val });
                                if (workspaceTab === 'run' && handlers[`${ctl.name}_ValueChanged`]) {
                                  executeControlEvent(ctl, 'ValueChanged', { value: val });
                                }
                              }}
                              className="w-full accent-indigo-600"
                            />
                            <span className="text-[10px] font-mono text-slate-700 w-7 text-right">
                              {ctl.value ?? 50}
                            </span>
                          </div>
                        )}

                        {ctl.kind === 'datetimepicker' && (
                          <input
                            type="date"
                            disabled={workspaceTab === 'design' || isDisabled}
                            value={/^\d{4}-\d{2}-\d{2}$/.test(ctl.text) ? ctl.text : '2026-05-19'}
                            onChange={(e) => {
                              const nextDate = e.target.value;
                              updateControlProp(ctl.id, { text: nextDate });
                              if (workspaceTab === 'run' && handlers[`${ctl.name}_ValueChanged`]) {
                                executeControlEvent(ctl, 'ValueChanged', { text: nextDate });
                              }
                            }}
                            className="w-full h-full rounded border border-slate-300 bg-white px-2 text-xs text-slate-900"
                          />
                        )}

                        {ctl.kind === 'progressbar' && (
                          <div className="w-full h-full rounded-full bg-slate-200 border border-slate-300 overflow-hidden relative flex items-center">
                            <div
                              className="h-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${Math.max(0, Math.min(100, ctl.value ?? 0))}%` }}
                            />
                            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-900">
                              %{Math.round(ctl.value ?? 0)}
                            </span>
                          </div>
                        )}

                        {ctl.kind === 'picturebox' && (
                          <div
                            className="w-full h-full rounded border border-slate-300 bg-white flex items-center justify-center text-3xl"
                            style={{ backgroundColor: ctl.backColor || '#ffffff' }}
                          >
                            {ctl.text || '🖼️'}
                          </div>
                        )}

                        {ctl.kind === 'maskedtextbox' && (
                          <input
                            type="text"
                            readOnly={workspaceTab === 'design'}
                            value={ctl.text}
                            onChange={(e) => {
                              const val = e.target.value;
                              setControls((prev) =>
                                prev.map((c) => (c.id === ctl.id ? { ...c, text: val } : c))
                              );
                            }}
                            placeholder="(___) ___-____"
                            className="w-full h-full px-2.5 rounded border border-indigo-300 bg-white text-slate-900 text-xs font-mono tracking-wider"
                          />
                        )}

                        {ctl.kind === 'linklabel' && (
                          <button
                            type="button"
                            onClick={() => {
                              if (workspaceTab === 'run') executeControlEvent(ctl, 'Click');
                            }}
                            className="w-full h-full flex items-center text-xs font-semibold text-indigo-600 underline hover:text-indigo-800 truncate cursor-pointer"
                          >
                            {ctl.text || 'LinkLabel'}
                          </button>
                        )}

                        {ctl.kind === 'checkedlistbox' && (
                          <div className="w-full h-full rounded border border-slate-300 bg-white text-slate-900 text-xs overflow-y-auto p-1.5 space-y-1">
                            {(ctl.items && ctl.items.length > 0 ? ctl.items : ['Madde 1', 'Madde 2']).map(
                              (item, i) => (
                                <label key={i} className="flex items-center gap-1.5 text-[11px] truncate">
                                  <input type="checkbox" disabled={workspaceTab === 'design'} className="accent-indigo-600" />
                                  <span className="truncate">{item}</span>
                                </label>
                              )
                            )}
                          </div>
                        )}

                        {ctl.kind === 'tabcontrol' && (
                          <div className="w-full h-full rounded border border-slate-300 bg-white flex flex-col overflow-hidden">
                            <div className="flex bg-slate-100 border-b border-slate-300 text-[11px] font-semibold">
                              <span className="px-3 py-1 bg-white border-r border-slate-300 text-indigo-700">
                                Sekme 1
                              </span>
                              <span className="px-3 py-1 text-slate-500 border-r border-slate-200">
                                Sekme 2
                              </span>
                            </div>
                            <div className="flex-1 p-2 text-[11px] text-slate-500 flex items-center justify-center">
                              {ctl.text || 'TabPage İçeriği'}
                            </div>
                          </div>
                        )}

                        {ctl.kind === 'datagridview' && (
                          <div className="w-full h-full rounded border border-slate-400 bg-white text-slate-900 overflow-hidden flex flex-col text-[10px]">
                            <div className="grid grid-cols-3 bg-slate-200 border-b border-slate-300 font-bold">
                              <span className="px-1.5 py-1 border-r border-slate-300">ID</span>
                              <span className="px-1.5 py-1 border-r border-slate-300">Ad</span>
                              <span className="px-1.5 py-1">Puan</span>
                            </div>
                            <div className="grid grid-cols-3 border-b border-slate-200">
                              <span className="px-1.5 py-1 border-r border-slate-200">1</span>
                              <span className="px-1.5 py-1 border-r border-slate-200">Ada</span>
                              <span className="px-1.5 py-1">95</span>
                            </div>
                            <div className="grid grid-cols-3">
                              <span className="px-1.5 py-1 border-r border-slate-200">2</span>
                              <span className="px-1.5 py-1 border-r border-slate-200">Kerem</span>
                              <span className="px-1.5 py-1">100</span>
                            </div>
                          </div>
                        )}

                        {ctl.kind === 'timer' && (
                          <div className="w-full h-full rounded-lg border border-amber-400 bg-amber-50 text-amber-900 px-2 flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold shadow-sm">
                            <span>⏱️</span>
                            <span className="truncate">{ctl.text || '1000 ms'}</span>
                          </div>
                        )}

                        </div>
                        {workspaceTab === 'design' && isSel && (
                          <div
                            onPointerDown={(e) => startDrag(e, 'resize')}
                            title="Boyutlandırmak için sürükle"
                            className="absolute -right-2 -bottom-2 sm:-right-1.5 sm:-bottom-1.5 w-5 h-5 sm:w-3.5 sm:h-3.5 rounded-sm bg-indigo-600 border-2 border-white cursor-nwse-resize touch-none z-30"
                          />
                        )}
                      </div>
                    );
                  })}

                  {/* Floating Quick Action Bar right above/below selected control in Design mode */}
                  {workspaceTab === 'design' && selectedControl && (
                    <div
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        left: `${Math.max(4, Math.min(formW - 230, selectedControl.x))}px`,
                        top: `${
                          selectedControl.y >= 42
                            ? selectedControl.y - 36
                            : Math.min(formH - 36, selectedControl.y + selectedControl.h + 8)
                        }px`,
                      }}
                      className="absolute z-30 inline-flex items-center gap-1 rounded-lg bg-slate-900 border border-slate-700 px-1.5 py-1 text-[11px] font-semibold text-white"
                    >
                      <button
                        type="button"
                        onClick={() => openEventCodeForControl(selectedControl)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer whitespace-nowrap"
                      >
                        <Zap className="w-3 h-3" />
                        <span>
                          ⚡ Olay Kodu Yaz ({selectedControl.name}_{DEFAULT_EVENT_FOR_KIND[selectedControl.kind]})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteSelected}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-600/25 hover:bg-rose-600/40 text-rose-200 cursor-pointer whitespace-nowrap"
                        title="Sil"
                      >
                        <span>🗑️ Sil</span>
                      </button>
                    </div>
                  )}

                  {/* Modal MessageBox Simulation */}
                  {messageBoxes.length > 0 && (
                    <div className="absolute inset-0 z-40 bg-black/45 flex items-center justify-center p-4">
                      <div className="w-full max-w-xs rounded-lg bg-white border border-slate-300 shadow-lg overflow-hidden text-slate-900 animate-pop">
                        <div className="bg-slate-800 text-white px-3 py-1.5 flex items-center justify-between text-xs font-bold">
                          <span>{messageBoxes[0].title}</span>
                          <button
                            type="button"
                            onClick={() => setMessageBoxes((prev) => prev.slice(1))}
                            className="hover:text-rose-300 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="p-4 text-xs sm:text-sm whitespace-pre-wrap">
                          {messageBoxes[0].message}
                        </div>
                        <div className="px-3 pb-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setMessageBoxes((prev) => prev.slice(1))}
                            className="px-4 py-1 rounded bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                          >
                            Tamam
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: FORM1.CS EVENT CODE EDITOR */}
          {workspaceTab === 'code' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-slate-800 bg-[#111827] p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                  <div className="inline-flex rounded-lg bg-slate-950 border border-slate-800 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setFullFormDraft(buildFullFormClassCode(handlers, controls).code);
                        setCodeViewMode('full');
                        setErrorLine(null);
                      }}
                      className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                        codeViewMode === 'full'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      📄 Tam Form1.cs (Gerçek C# Sınıfı)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCodeViewMode('single');
                        setErrorLine(null);
                      }}
                      className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                        codeViewMode === 'single'
                          ? 'bg-amber-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      ⚡ Tek Olay Görünümü
                    </button>
                  </div>

                  <select
                    value={activeEventKey}
                    onChange={(e) => {
                      setActiveEventKey(e.target.value);
                      setErrorLine(null);
                    }}
                    className="max-w-full min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs font-mono text-amber-300"
                  >
                    {allHandlerKeys.map((k) => (
                      <option key={k} value={k}>
                        private void {k}(object sender, EventArgs e)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setWorkspaceTab('design');
                      setMobilePane('canvas');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer"
                  >
                    ← Tasarıma Dön
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      emitMascotEvent({
                        openChat: true,
                        mood: 'thinking',
                        question: `Bu C# WinForms olay kodunu (${activeEventKey}) inceleyip ne yaptığını anlatır mısın?`,
                        contextTopic: project.title,
                        contextCode: codeViewMode === 'full' ? fullFormDraft : `${classesCode}\n\n${activeHandlerCode}`,
                        aiMode: 'review',
                      });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-indigo-300 text-xs font-semibold cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    AI&apos;a Sor
                  </button>
                </div>
              </div>

              {codeViewMode === 'full' ? (
                <>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      📄 <strong className="text-slate-200">Form1.cs</strong> — Odaklanılan metot:{' '}
                      <span className="text-amber-300 font-bold">{activeEventKey}</span>
                      {fullFormMethodLines[activeEventKey] && (
                        <span className="text-slate-500 ml-1.5">
                          (Satır {fullFormMethodLines[activeEventKey]})
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Metot gövdelerine doğrudan yaz; değişiklikler anında olaylara kaydedilir.
                    </span>
                  </div>

                  <CodeEditor
                    value={fullFormDraft}
                    onChange={(val) => {
                      setFullFormDraft(val);
                      setErrorLine(null);
                      setRuntimeError(null);
                      const parsed = parseFullFormClassCode(val, handlers);
                      setHandlers(parsed.handlers);
                    }}
                    language="csharp"
                    allowedLanguages={['csharp']}
                    activeLine={fullFormMethodLines[activeEventKey] ?? null}
                    errorLine={errorLine}
                    onRun={() => {
                      const [ctrlName, evName] = activeEventKey.split('_');
                      const target = controls.find((c) => c.name === ctrlName);
                      if (target) {
                        const ok = executeControlEvent(target, evName || 'Click');
                        if (ok) {
                          setWorkspaceTab('run');
                          setMobilePane('canvas');
                        }
                      } else {
                        setWorkspaceTab('run');
                        setMobilePane('canvas');
                      }
                    }}
                    runLabel={`${activeEventKey} Test Et`}
                    minHeight="360px"
                  />
                </>
              ) : (
                <>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-400">
                    <span className="text-indigo-400">private void</span>{' '}
                    <span className="text-amber-300 font-bold">{activeEventKey}</span>
                    (object sender, EventArgs e) {'{'}
                  </div>

                  <CodeEditor
                    value={activeHandlerCode}
                    onChange={(val) => {
                      setErrorLine(null);
                      setRuntimeError(null);
                      setHandlers((prev) => {
                        const next = { ...prev, [activeEventKey]: val };
                        setFullFormDraft(buildFullFormClassCode(next, controls).code);
                        return next;
                      });
                    }}
                    language="csharp"
                    allowedLanguages={['csharp']}
                    errorLine={errorLine}
                    onRun={() => {
                      const [ctrlName, evName] = activeEventKey.split('_');
                      const target = controls.find((c) => c.name === ctrlName);
                      if (target) {
                        const ok = executeControlEvent(target, evName || 'Click');
                        if (ok) {
                          setWorkspaceTab('run');
                          setMobilePane('canvas');
                        }
                      } else {
                        setWorkspaceTab('run');
                        setMobilePane('canvas');
                      }
                    }}
                    runLabel={`${activeEventKey} Test Et`}
                    minHeight="320px"
                  />
                </>
              )}
            </div>
          )}

          {/* TAB 4: MODELS.CS CLASSES */}
          {workspaceTab === 'classes' && (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <span>🧱 Form olaylarının kullandığı tüm OOP sınıfları (`class`, `constructor`, `override`) burada tanımlanır.</span>
                <button
                  type="button"
                  onClick={() => setWorkspaceTab('run')}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                >
                  ▶ Çalıştır Moduna Geç
                </button>
              </div>
              <CodeEditor
                value={classesCode}
                onChange={setClassesCode}
                language="csharp"
                allowedLanguages={['csharp']}
                minHeight="370px"
              />
            </div>
          )}

          {runtimeError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2.5 text-xs text-rose-200 font-mono">
              ❌ {errorLine ? `Satır ${errorLine}: ` : ''}{runtimeError}
            </div>
          )}

          {logs.length > 0 && (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-1 font-mono text-[11px] text-slate-300 max-h-28 overflow-y-auto">
              {logs.map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN (3 cols or 12 wide): Visual Studio Properties & Events Inspector */}
        <div className={`${mobilePane === 'props' ? 'block' : 'hidden xl:block'} ${wideDesigner ? 'xl:col-span-12' : 'xl:col-span-3'} space-y-3`}>
          <div className="rounded-xl border border-slate-800 bg-[#111827] overflow-hidden">
            {/* Inspector Header + Tabs */}
            <div className="px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setInspectorTab('props')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    inspectorTab === 'props'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  Özellikler (Properties)
                </button>
                <button
                  type="button"
                  onClick={() => setInspectorTab('events')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    inspectorTab === 'events'
                      ? 'bg-amber-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  Olaylar (Events)
                </button>
              </div>

              {selectedControl && (
                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  className="text-rose-400 hover:text-rose-300 cursor-pointer p-1"
                  title="Seçili kontrolü sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="p-3.5 max-h-[540px] overflow-y-auto">
              {inspectorTab === 'events' ? (
                <div className="space-y-2.5 text-xs">
                  <div className="text-[11px] text-slate-400">
                    {selectedControl
                      ? `${selectedControl.name} (${selectedControl.kind}) olayları:`
                      : 'Form1 olayları (bir kontrol seçersen onun olayları listelenir):'}
                  </div>
                  <div className="space-y-1.5">
                    {selectedEvents.map((evKey) => {
                      const hasCode = Boolean(handlers[evKey]?.trim());
                      const [cName, eName] = evKey.split('_');
                      return (
                        <button
                          key={evKey}
                          type="button"
                          onClick={() =>
                            selectedControl
                              ? openEventInCodeEditor(selectedControl.name, selectedControl.kind, eName)
                              : openEventInCodeEditor('Form1', 'form', 'Load')
                          }
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left cursor-pointer"
                        >
                          <div>
                            <div className="font-mono font-bold text-amber-300">{evKey}</div>
                            <div className="text-[10.5px] text-slate-400">
                              {cName} · {eName} olayı
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              hasCode
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {hasCode ? 'Kodlu → Aç' : '+ Oluştur'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : selectedControl ? (
                <div className="space-y-3 text-xs">
                  {/* Design Category */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                      Tasarım
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">(Name)</label>
                        <input
                          type="text"
                          value={selectedControl.name}
                          onChange={(e) =>
                            updateControlProp(selectedControl.id, {
                              name: e.target.value.replace(/[^a-zA-Z0-9_]/g, '') || selectedControl.name,
                            })
                          }
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">Text</label>
                        <input
                          type="text"
                          value={selectedControl.text}
                          onChange={(e) => updateControlProp(selectedControl.id, { text: e.target.value })}
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-white"
                        />
                      </div>
                    </div>

                    {(selectedControl.kind === 'textbox' || selectedControl.kind === 'richtextbox') && (
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">PlaceholderText</label>
                        <input
                          type="text"
                          value={selectedControl.placeholder || ''}
                          onChange={(e) => updateControlProp(selectedControl.id, { placeholder: e.target.value })}
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1 text-white"
                        />
                      </div>
                    )}
                  </div>

                  {/* Appearance Category */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                      Görünüm
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">FontSize</label>
                        <input
                          type="number"
                          min={9}
                          max={28}
                          value={selectedControl.fontSize ?? 12}
                          onChange={(e) =>
                            updateControlProp(selectedControl.id, { fontSize: Number(e.target.value) || 12 })
                          }
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">TextAlign</label>
                        <select
                          value={selectedControl.textAlign || 'left'}
                          onChange={(e) =>
                            updateControlProp(selectedControl.id, {
                              textAlign: e.target.value as FormControl['textAlign'],
                            })
                          }
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-white"
                        >
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-1.5 pt-4 text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(selectedControl.fontBold)}
                          onChange={(e) => updateControlProp(selectedControl.id, { fontBold: e.target.checked })}
                        />
                        <span>Kalın (Bold)</span>
                      </label>
                    </div>

                    {selectedControl.kind === 'button' && (
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Buton Stili (Tone)</label>
                        <div className="grid grid-cols-4 gap-1">
                          {(['primary', 'success', 'danger', 'neutral'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => updateControlProp(selectedControl.id, { tone: t, backColor: undefined })}
                              className={`py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                                selectedControl.tone === t && !selectedControl.backColor
                                  ? 'border-indigo-400 bg-indigo-500/20 text-white'
                                  : 'border-slate-700 bg-slate-950 text-slate-400'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">BackColor</label>
                      <div className="flex flex-wrap items-center gap-1">
                        {COLOR_SWATCHES.map((col) => (
                          <button
                            key={col}
                            type="button"
                            onClick={() => updateControlProp(selectedControl.id, { backColor: col })}
                            className={`w-5 h-5 rounded border cursor-pointer ${
                              selectedControl.backColor === col ? 'border-white scale-110' : 'border-slate-600'
                            }`}
                            style={{ backgroundColor: col }}
                            title={col}
                          />
                        ))}
                        {selectedControl.backColor && (
                          <button
                            type="button"
                            onClick={() => updateControlProp(selectedControl.id, { backColor: undefined })}
                            className="text-[10px] text-slate-400 hover:text-white ml-1 cursor-pointer"
                          >
                            Varsayılan
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Behavior Category */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                      Davranış &amp; Veri
                    </div>
                    <div className="flex flex-wrap gap-3 text-slate-300">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedControl.enabled !== false}
                          onChange={(e) => updateControlProp(selectedControl.id, { enabled: e.target.checked })}
                        />
                        <span>Enabled</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedControl.visible !== false}
                          onChange={(e) => updateControlProp(selectedControl.id, { visible: e.target.checked })}
                        />
                        <span>Visible</span>
                      </label>
                      {(selectedControl.kind === 'textbox' || selectedControl.kind === 'richtextbox') && (
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(selectedControl.readOnly)}
                            onChange={(e) => updateControlProp(selectedControl.id, { readOnly: e.target.checked })}
                          />
                          <span>ReadOnly</span>
                        </label>
                      )}
                      {selectedControl.kind === 'textbox' && (
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(selectedControl.passwordChar)}
                            onChange={(e) => updateControlProp(selectedControl.id, { passwordChar: e.target.checked })}
                          />
                          <span>Password (***)</span>
                        </label>
                      )}
                      {(selectedControl.kind === 'checkbox' || selectedControl.kind === 'radiobutton') && (
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(selectedControl.checked)}
                            onChange={(e) => updateControlProp(selectedControl.id, { checked: e.target.checked })}
                          />
                          <span>Checked</span>
                        </label>
                      )}
                    </div>

                    {(selectedControl.kind === 'listbox' || selectedControl.kind === 'combobox') && (
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-0.5">
                          Items (Her satır 1 öğe)
                        </label>
                        <textarea
                          rows={3}
                          value={(selectedControl.items || []).join('\n')}
                          onChange={(e) =>
                            updateControlProp(selectedControl.id, {
                              items: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white text-[11px]"
                        />
                      </div>
                    )}

                    {(selectedControl.kind === 'progressbar' ||
                      selectedControl.kind === 'trackbar' ||
                      selectedControl.kind === 'numericupdown') && (
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-400 block">Value</label>
                          <input
                            type="number"
                            value={selectedControl.value ?? 0}
                            onChange={(e) =>
                              updateControlProp(selectedControl.id, { value: Number(e.target.value) || 0 })
                            }
                            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 font-mono text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Min</label>
                          <input
                            type="number"
                            value={selectedControl.min ?? 0}
                            onChange={(e) =>
                              updateControlProp(selectedControl.id, { min: Number(e.target.value) || 0 })
                            }
                            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 font-mono text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block">Max</label>
                          <input
                            type="number"
                            value={selectedControl.max ?? 100}
                            onChange={(e) =>
                              updateControlProp(selectedControl.id, { max: Number(e.target.value) || 100 })
                            }
                            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 font-mono text-white"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Layout Category */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                      Konum &amp; Boyut (Layout)
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { k: 'x', label: 'X' },
                          { k: 'y', label: 'Y' },
                          { k: 'w', label: 'W' },
                          { k: 'h', label: 'H' },
                        ] as const
                      ).map((dim) => (
                        <div key={dim.k}>
                          <label className="text-[10px] text-slate-400 block">{dim.label}</label>
                          <input
                            type="number"
                            value={selectedControl[dim.k]}
                            onChange={(e) =>
                              updateControlProp(selectedControl.id, {
                                [dim.k]: Math.max(8, Number(e.target.value) || 8),
                              })
                            }
                            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-1.5 py-1 font-mono text-white text-[11px]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEventInCodeEditor(selectedControl.name, selectedControl.kind)}
                    className="w-full py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-200 font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>
                      {selectedControl.name}_{DEFAULT_EVENT_FOR_KIND[selectedControl.kind]} Kodunu Aç
                    </span>
                  </button>
                </div>
              ) : (
                /* Form-level properties when no control selected */
                <div className="space-y-3 text-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    Form1 Özellikleri
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-0.5">Form Başlığı (Text)</label>
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-0.5">Width (px)</label>
                      <input
                        type="number"
                        min={360}
                        max={900}
                        value={formW}
                        onChange={(e) => setFormW(Math.max(360, Math.min(900, Number(e.target.value) || 560)))}
                        className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-0.5">Height (px)</label>
                      <input
                        type="number"
                        min={260}
                        max={700}
                        value={formH}
                        onChange={(e) => setFormH(Math.max(260, Math.min(700, Number(e.target.value) || 420)))}
                        className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Form BackColor</label>
                    <div className="flex flex-wrap gap-1">
                      {['#f1f5f9', '#ffffff', '#e2e8f0', '#eff6ff', '#ecfdf5', '#fefce8', '#1e293b'].map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setFormBackColor(col)}
                          aria-label={`Form rengi ${col}`}
                          title={col}
                          className={`w-6 h-6 rounded border cursor-pointer ${
                            formBackColor === col ? 'border-indigo-400 scale-110' : 'border-slate-600'
                          }`}
                          style={{ backgroundColor: col }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 pt-1">
                    Bir bileşenin özelliklerini düzenlemek için formdan üzerine tıkla; olay kodunu açmak için{' '}
                    <strong className="text-slate-200">çift tıkla</strong>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
