import React from 'react';

interface Props {
  tamSayfa?: boolean;
  children: React.ReactNode;
}

/** Bir bölüm çökerse boş ekran yerine açıklama ve yenileme düğmesi gösterir. */
export class HataSiniri extends React.Component<Props, { hata: boolean }> {
  state = { hata: false };

  static getDerivedStateFromError() {
    return { hata: true };
  }

  componentDidCatch(err: unknown) {
    console.error('[KODARENA]', err);
  }

  render() {
    if (!this.state.hata) return this.props.children;
    return (
      <div
        role="alert"
        className={`flex flex-col items-center justify-center gap-4 px-6 text-center ${
          this.props.tamSayfa ? 'min-h-screen bg-zemin' : 'min-h-[60vh]'
        }`}
      >
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Bu bölüm açılamadı</h1>
        <p className="max-w-md text-sm text-slate-400">
          İnternetin kopmuş ya da site yenilenmiş olabilir. İlerlemen cihazında kayıtlı, sayfayı yenilemen yeter.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="min-h-[48px] px-6 rounded-xl bg-mercan hover:bg-mercan-acik text-[#2b0f0b] text-sm font-bold cursor-pointer"
        >
          Sayfayı yenile
        </button>
      </div>
    );
  }
}
