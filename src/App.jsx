import React, { useState } from 'react';
import { 
  Check, 
  TrendingUp, 
  ShieldAlert, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronUp,
  MapPin,
  Zap
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // w-full と overflow-x-hidden を追加して、画面幅いっぱいに広げつつ横スクロールを防止
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-slate-50 font-sans text-slate-800 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 z-50 w-full">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="font-bold text-xl bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center gap-2">
            <MapPin className="w-6 h-6 text-slate-900" />
            <span>MEO Reply Pro</span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('problem')} className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200">お悩み</button>
            <button onClick={() => scrollToSection('solution')} className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200">強み</button>
            <button onClick={() => scrollToSection('price')} className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200">料金プラン</button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-2.5 rounded-full font-semibold hover:from-slate-800 hover:to-slate-700 transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30">
              無料相談する
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-700 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-4 flex flex-col gap-4 shadow-lg">
            <button onClick={() => scrollToSection('problem')} className="text-left font-medium p-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">お悩み</button>
            <button onClick={() => scrollToSection('solution')} className="text-left font-medium p-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">強み</button>
            <button onClick={() => scrollToSection('price')} className="text-left font-medium p-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">料金プラン</button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-3 rounded-lg font-semibold text-center shadow-lg">無料相談する</button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-50 w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(15,23,42,0.03),transparent_50%)]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block bg-gradient-to-r from-slate-100 to-slate-50 text-slate-800 px-5 py-2 rounded-full text-sm font-semibold mb-8 border border-slate-200/50 shadow-sm">
            口コミ返信代行・MEO対策サービス
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8 text-slate-900 tracking-tight">
            <span className="whitespace-nowrap">口コミ返信、放置していませんか？</span><br />
            <span className="inline-block mt-2">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">「ただの返信」</span>を
            </span>
            <br className="md:hidden" />
            <span className="inline-block">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">「集客装置」</span>に変える。
            </span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            忙しいオーナー様に代わり、最短2営業日以内にプロが返信。<br />
            顧客満足度UPと検索順位向上（MEO）を同時に実現します。
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl shadow-slate-900/30 hover:from-slate-800 hover:to-slate-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-3xl">
              毎月3社限定 無料診断・見積り
            </button>
            <button onClick={() => scrollToSection('solution')} className="bg-white text-slate-700 border-2 border-slate-200 px-10 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm">
              サービス詳細を見る
            </button>
          </div>
          <p className="mt-6 text-xs text-slate-500 font-light">※無理な営業は一切いたしませんのでご安心ください</p>
        </div>
      </section>

      {/* Pain Points */}
      <section id="problem" className="py-20 bg-white w-full">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 tracking-tight">
            こんな<span className="text-red-600">お悩み</span>ありませんか？
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "店舗運営が忙しく、口コミ返信まで手が回らない",
              "どんな文章で返信すればいいか分からず放置気味",
              "★1の低評価がついた時、感情的になってしまいそう",
              "Googleマップの順位が上がらず集客に繋がらない"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-7 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-slate-300">
                <div className="bg-red-50 p-2.5 rounded-full shrink-0 border border-red-100">
                  <X className="w-5 h-5 text-red-600" />
                </div>
                <p className="font-medium text-slate-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-gradient-to-br from-red-50 to-red-50/50 border border-red-100 rounded-2xl text-center shadow-sm">
            <p className="text-red-900 font-semibold text-lg leading-relaxed">
              その「放置」、実は大きな機会損失を生んでいます。<br />
              お客様はお店を選ぶ時、<span className="underline decoration-2 decoration-red-300 underline-offset-2">「お店からの返信」を必ず見ています。</span>
            </p>
          </div>
        </div>
      </section>

      {/* Solution / USP */}
      <section id="solution" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.03),transparent_50%)]"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 tracking-tight">
            当サービスが選ばれる3つの理由
          </h2>
          <p className="text-center text-slate-400 mb-16 text-lg font-light">低価格なだけの代行業者とは、ここが違います。</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-800/90 to-slate-800/70 p-8 rounded-2xl border border-slate-700/50 shadow-xl hover:shadow-2xl hover:border-slate-600 transition-all duration-300 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-slate-700 to-slate-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 leading-relaxed">MEO(検索)対策を<br/>意識したライティング</h3>
              <p className="text-slate-300 leading-relaxed font-light">
                単なる「ありがとうございます」だけの返信はしません。「地域名」や「メニュー名」などのキーワードを自然に盛り込み、Google検索で上位表示されやすい土台を作ります。
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800/90 to-slate-800/70 p-8 rounded-2xl border border-slate-700/50 shadow-xl hover:shadow-2xl hover:border-slate-600 transition-all duration-300 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-slate-700 to-slate-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <ShieldAlert className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 leading-relaxed">炎上リスク回避の<br/>プロトコル</h3>
              <p className="text-slate-300 leading-relaxed font-light">
                ネガティブな口コミこそ、お店の誠実さをアピールするチャンスです。感情的な反論は避け、第三者が見て「信頼できるお店だ」と感じる大人の対応を行います。
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800/90 to-slate-800/70 p-8 rounded-2xl border border-slate-700/50 shadow-xl hover:shadow-2xl hover:border-slate-600 transition-all duration-300 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-slate-700 to-slate-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Zap className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 leading-relaxed">AI × 人力による<br/>高品質・スピード対応</h3>
              <p className="text-slate-300 leading-relaxed font-light">
                最新AI技術で傾向を分析しつつ、最終チェックは必ず「人の目」で行います。機械的な違和感を排除し、かつ最短2営業日以内のスピーディーな対応を実現します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="price" className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50 w-full">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 tracking-tight text-slate-900">
            シンプルでわかりやすい料金体系
          </h2>
          <p className="text-center text-slate-600 mb-16 font-light">お客様のニーズに合わせて選べる3つのプラン</p>
          
          <div className="grid md:grid-cols-3 gap-8 items-end">
            {/* Light Plan */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200/60 hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-600 mb-2">ライトプラン</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-slate-900">5,000</span>
                <span className="text-sm text-slate-500">円/月(税込)</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> 返信数：月10件まで
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> 対応：3営業日以内
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-400">
                  <X className="w-4 h-4 text-slate-300 shrink-0" /> MEOキーワード対策
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-400">
                  <X className="w-4 h-4 text-slate-300 shrink-0" /> スパム削除申請
                </li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="w-full py-3 rounded-lg border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200">
                まずは試す
              </button>
            </div>

            {/* Standard Plan (Focus) */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl shadow-2xl border-2 border-slate-700 relative transform md:-translate-y-4 text-white">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-slate-700 to-slate-600 text-white px-5 py-1.5 rounded-full text-sm font-semibold shadow-xl">
                人気No.1 おすすめ
              </div>
              <h3 className="text-lg font-bold text-white mb-2">スタンダードプラン</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">20,000</span>
                <span className="text-sm text-slate-300">円/月(税込)</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 font-semibold text-slate-100">
                  <Check className="w-5 h-5 text-white shrink-0" /> 返信数：月30件まで
                </li>
                <li className="flex items-center gap-3 font-semibold text-slate-100">
                  <Check className="w-5 h-5 text-white shrink-0" /> 対応：2営業日以内
                </li>
                <li className="flex items-center gap-3 font-semibold text-slate-100">
                  <Check className="w-5 h-5 text-white shrink-0" /> MEOキーワード対策
                </li>
                <li className="flex items-center gap-3 font-semibold text-slate-100">
                  <Check className="w-5 h-5 text-white shrink-0" /> スパム削除申請
                </li>
                <li className="flex items-center gap-3 font-semibold text-slate-100">
                  <Check className="w-5 h-5 text-white shrink-0" /> 月次レポート送付
                </li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="w-full py-4 rounded-lg bg-white text-slate-900 font-semibold hover:bg-slate-100 shadow-lg shadow-slate-900/30 transition-all duration-200">
                このプランで相談する
              </button>
            </div>

            {/* Premium Plan */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200/60 hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-600 mb-2">プレミアムプラン</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-slate-900">50,000</span>
                <span className="text-sm text-slate-500">円/月(税込)</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> 返信数：無制限
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> 対応：即日（平日）
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> MEO・スパム対策完備
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-slate-600 shrink-0" /> 投稿代行オプション付
                </li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="w-full py-3 rounded-lg border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200">
                お問い合わせ
              </button>
            </div>
          </div>
          <p className="text-center mt-10 text-sm text-slate-500 font-light">※初期費用：キャンペーンにつき現在0円（通常10,000円）<br/>※契約期間の縛りはありません。</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white w-full">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 tracking-tight text-slate-900">よくあるご質問</h2>
          <div className="space-y-4">
            {[
              { q: "過去の溜まっている口コミにも返信してくれますか？", a: "はい、オプションまたは初期対応として柔軟に対応可能です。直近3ヶ月分まではプラン内で対応させていただくケースが多いです。" },
              { q: "専門的な内容（医療・技術など）の返信はどうしますか？", a: "専門知識が必要な質問が含まれる場合は、下書きを作成した上でオーナー様に内容確認をお願いする承認フローを取っております。勝手な判断で返信することはございません。" },
              { q: "Googleのアカウント情報を渡すのが不安です。", a: "パスワードをお預かりする必要はありません。Googleビジネスプロフィールの「管理者権限」をメールアドレス招待で付与いただくだけで運用可能です。" },
              { q: "最低契約期間はありますか？", a: "いいえ、ありません。効果を実感いただけない場合は翌月から解約可能です。" }
            ].map((faq, i) => (
              <div key={i} className="border border-slate-200/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-white text-left font-semibold hover:from-slate-100 hover:to-slate-50 transition-all duration-200"
                >
                  <span className="flex items-center gap-3 text-slate-800"><span className="text-slate-600 font-bold">Q.</span> {faq.q}</span>
                  {openFaqIndex === i ? <ChevronUp className="w-5 h-5 text-slate-500"/> : <ChevronDown className="w-5 h-5 text-slate-500"/>}
                </button>
                {openFaqIndex === i && (
                  <div className="p-5 bg-white text-slate-600 leading-relaxed border-t border-slate-100">
                    <span className="font-semibold text-slate-500 mr-2">A.</span> {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
            まずは、あなたの店舗の<br/>「機会損失」をチェックしませんか？
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-12 font-light leading-relaxed">
            現在、<span className="font-semibold text-white border-b-2 border-slate-400">毎月3社限定</span>で無料診断を実施中です。<br/>
            無理な営業は一切いたしません。まずはお気軽にご相談ください。
          </p>

          <div className="bg-white text-slate-800 rounded-3xl p-8 md:p-12 max-w-2xl mx-auto shadow-2xl border border-slate-100">
            <h3 className="text-2xl font-bold mb-8 flex items-center justify-center gap-3 text-slate-900">
              <MessageCircle className="text-slate-700" /> 無料相談・お見積りフォーム
            </h3>
            
            <form 
              action="https://formsubmit.co/seishangtian@gmail.com" 
              method="POST" 
              className="space-y-5"
            >
              {/* Formsubmit設定用Hiddenフィールド */}
              <input type="hidden" name="_subject" value="【MEO Reply Pro】新規お問い合わせ" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid md:grid-cols-2 gap-5">
                <div className="text-left">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">店舗名・会社名</label>
                  <input type="text" name="company" required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all duration-200" placeholder="例：カフェ東京" />
                </div>
                <div className="text-left">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">お名前</label>
                  <input type="text" name="name" required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all duration-200" placeholder="例：山田 太郎" />
                </div>
              </div>
              <div className="text-left">
                <label className="block text-sm font-semibold text-slate-700 mb-2">メールアドレス</label>
                <input type="email" name="email" required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all duration-200" placeholder="例：info@example.com" />
              </div>
              <div className="text-left">
                <label className="block text-sm font-semibold text-slate-700 mb-2">ご相談内容（任意）</label>
                <textarea name="message" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl h-32 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all duration-200 resize-none" placeholder="現在の口コミ件数や、お困りの点があればご記入ください"></textarea>
              </div>
              
              <button className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold text-lg py-4 rounded-xl hover:from-slate-800 hover:to-slate-700 shadow-xl shadow-slate-900/30 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl mt-6">
                無料で診断を申し込む
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-10 text-center text-sm w-full border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <p className="font-light">&copy; 2024 MEO Reply Pro. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;