import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Heart,
  Star,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Download,
  Turtle,
  CheckCircle2,
  AlertCircle,
  Trophy,
  Compass,
} from 'lucide-react';
import { QUESTION_BANK, OptionLetter, QuestionOption } from './data/questions';
import { PandaMascot, PandaMood } from './components/PandaMascot';
import { ParkBackground } from './components/ParkBackground';
import { OptionIcon } from './components/OptionIcons';
import { playSfx, speakChinese, isSpeechSupported } from './utils/speechAndAudio';
import { downloadSingleFileHtml } from './utils/singleFileExporter';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'VICTORY' | 'GAME_OVER';

const OPTION_STYLES: Record<
  OptionLetter,
  {
    container: string;
    badge: string;
    speakBtn: string;
    ring: string;
  }
> = {
  A: {
    container:
      'bg-[#DCFCE7] border-[#22C55E] text-[#14532D] hover:bg-[#BBF7D0]',
    badge: 'bg-white text-[#15803D] border-[#86EFAC]',
    speakBtn: 'bg-white/75 hover:bg-white text-[#15803D] border-l border-[#86EFAC]',
    ring: 'focus-visible:ring-[#16A34A]',
  },
  B: {
    container:
      'bg-[#FFEDD5] border-[#F97316] text-[#7C2D12] hover:bg-[#FED7AA]',
    badge: 'bg-white text-[#C2410C] border-[#FDBA74]',
    speakBtn: 'bg-white/75 hover:bg-white text-[#C2410C] border-l border-[#FDBA74]',
    ring: 'focus-visible:ring-[#EA580C]',
  },
  C: {
    container:
      'bg-[#E0F2FE] border-[#0EA5E9] text-[#0C4A6E] hover:bg-[#BAE6FD]',
    badge: 'bg-white text-[#0369A1] border-[#7DD3FC]',
    speakBtn: 'bg-white/75 hover:bg-white text-[#0369A1] border-l border-[#7DD3FC]',
    ring: 'focus-visible:ring-[#0284C7]',
  },
  D: {
    container:
      'bg-[#F3E8FF] border-[#A855F7] text-[#581C87] hover:bg-[#E9D5FF]',
    badge: 'bg-white text-[#7E22CE] border-[#D8B4FE]',
    speakBtn: 'bg-white/75 hover:bg-white text-[#7E22CE] border-l border-[#D8B4FE]',
    ring: 'focus-visible:ring-[#9333EA]',
  },
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(4);
  const [firstTryCount, setFirstTryCount] = useState(0);

  const [triedWrong, setTriedWrong] = useState<OptionLetter[]>([]);
  const [solved, setSolved] = useState(false);
  const [selectedCorrectOption, setSelectedCorrectOption] = useState<QuestionOption | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    title: string;
    detail: string;
  } | null>(null);

  const [pandaMood, setPandaMood] = useState<PandaMood>('idle');
  const [pandaMessage, setPandaMessage] = useState(
    'สวัสดีจ้า! ฉันคือแพนด้าน้อยนักสำรวจ พร้อมไปผจญภัยภาษาจีนกันหรือยัง?'
  );
  const [showHint, setShowHint] = useState(false);
  const [muted, setMuted] = useState(false);
  const [slowSpeech, setSlowSpeech] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQuestion = QUESTION_BANK[currentIndex];
  const speechAvailable = isSpeechSupported();

  const startGame = () => {
    playSfx('click', muted);
    setGameState('PLAYING');
    setCurrentIndex(0);
    setScore(0);
    setHearts(4);
    setFirstTryCount(0);
    setTriedWrong([]);
    setSolved(false);
    setSelectedCorrectOption(null);
    setFeedback(null);
    setShowHint(false);
    setPandaMood('idle');
    setPandaMessage('มาช่วยกันเติมคำศัพท์ภาษาจีนลงในช่องว่างให้ถูกต้องกันนะ!');
  };

  const handleSpeak = (text: string) => {
    speakChinese(text, {
      slow: slowSpeech,
      onStart: () => {
        setIsSpeaking(true);
        if (!solved && pandaMood !== 'sad') {
          setPandaMood('listening');
        }
      },
      onEnd: () => {
        setIsSpeaking(false);
        setPandaMood((prev) => (prev === 'listening' ? 'idle' : prev));
      },
    });
  };

  const handleSpeakSentence = () => {
    if (!currentQuestion) return;
    const text =
      solved && selectedCorrectOption
        ? `${currentQuestion.beforeBlank}${selectedCorrectOption.hanzi}${currentQuestion.afterBlank}`
        : `${currentQuestion.beforeBlank} ， ${currentQuestion.afterBlank}`;
    handleSpeak(text);
  };

  const handleSelectOption = (opt: QuestionOption) => {
    if (solved || triedWrong.includes(opt.letter)) return;

    if (opt.isCorrect) {
      const isFirstTry = triedWrong.length === 0;
      const earned = isFirstTry ? 15 : 10;
      playSfx('correct', muted);
      setSolved(true);
      setSelectedCorrectOption(opt);
      setScore((prev) => prev + earned);
      if (isFirstTry) {
        setFirstTryCount((prev) => prev + 1);
      }
      setPandaMood('happy');
      setPandaMessage(`เก่งมากเลย! +${earned} ดาว คำนี้แปลว่า "${opt.thaiMeaning}" จ้า`);
      setFeedback({
        type: 'correct',
        title: `ยอดเยี่ยม! ตอบถูกแล้ว (+${earned} ดาว)`,
        detail: `ความหมาย: ${currentQuestion.thaiMeaning}`,
      });

      const fullSentence = `${currentQuestion.beforeBlank}${opt.hanzi}${currentQuestion.afterBlank}`;
      speakChinese(fullSentence, {
        slow: slowSpeech,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    } else {
      playSfx('wrong', muted);
      const nextHearts = Math.max(0, hearts - 1);
      setHearts(nextHearts);
      setTriedWrong((prev) => [...prev, opt.letter]);
      setPandaMood('sad');
      setPandaMessage('อุ๊ย! ยังไม่ใช่คำนี้นะ ลองอ่านเหตุผลแล้วเลือกใหม่ดูอีกที!');
      setFeedback({
        type: 'wrong',
        title: `ยังไม่ถูกนะ (-1 หัวใจ · คำว่า ${opt.hanzi} แปลว่า "${opt.thaiMeaning}")`,
        detail: opt.wrongReason || 'คำนี้ยังไม่เข้ากับความหมายของประโยคนี้จ้า ลองเลือกคำอื่นดูนะ',
      });

      if (nextHearts === 0) {
        setTimeout(() => {
          setGameState('GAME_OVER');
          setPandaMood('sad');
          setPandaMessage('พลังใจหมดแล้ว ไม่เป็นไรนะ มาเริ่มต้นสำรวจใหม่ด้วยกัน!');
        }, 1200);
      }
    }
  };

  const handleNextQuestion = () => {
    playSfx('click', muted);
    if (currentIndex + 1 < QUESTION_BANK.length) {
      const nextIdx = currentIndex + 1;
      const nextQ = QUESTION_BANK[nextIdx];
      setCurrentIndex(nextIdx);
      setTriedWrong([]);
      setSolved(false);
      setSelectedCorrectOption(null);
      setFeedback(null);
      setShowHint(false);
      setPandaMood('idle');
      setPandaMessage(
        nextQ.levelCode !== currentQuestion.levelCode
          ? `เย้! เข้าสู่ด่าน ${nextQ.levelCode}: ${nextQ.stageTitle} แล้ว!`
          : 'ข้อต่อไปมาแล้ว สู้ ๆ นะนักสำรวจตัวน้อย!'
      );
    } else {
      playSfx('victory', muted);
      setGameState('VICTORY');
      setPandaMood('victory');
      setPandaMessage('ไชโย! เธอพาแพนด้าน้อยผจญภัยสำเร็จครบทุกด่านแล้ว!');
    }
  };

  const starRating = hearts >= 4 ? 3 : hearts >= 2 ? 2 : 1;

  return (
    <div className="min-h-screen relative flex flex-col items-center px-4 py-4 sm:px-6 sm:py-6">
      <ParkBackground />

      {/* Top Status HUD (Visible during Gameplay) */}
      {gameState === 'PLAYING' && (
        <header className="w-full max-w-5xl mb-4 sm:mb-6 bg-white/95 border-2 border-[#CBE5D2] rounded-2xl px-4 py-3 sm:px-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          {/* Zone 1: Level & Stage */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#15803D] shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-base sm:text-lg text-[#132A1F] whitespace-nowrap">
                {currentQuestion.levelCode}
                <span className="mx-2 text-[#86A896]">·</span>
                <span className="tabular-nums">
                  ข้อ {currentIndex + 1}/{QUESTION_BANK.length}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-[#4D6B5D] truncate">
                {currentQuestion.stageTitle}
              </div>
            </div>
          </div>

          {/* Zone 2: Star Score */}
          <div className="flex items-center gap-2 bg-[#FEF9C3] border border-[#FDE047] rounded-xl px-3.5 py-1.5">
            <Star className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
            <span className="font-display font-extrabold text-lg text-[#92400E] tabular-nums">
              {score}
            </span>
          </div>

          {/* Zone 3: Hearts & Audio Mute */}
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1.5"
              aria-label={`พลังชีวิตเหลือ ${hearts} จาก 4 ดวง`}
            >
              {[0, 1, 2, 3].map((i) => {
                const active = i < hearts;
                return (
                  <Heart
                    key={i}
                    className={`w-6 h-6 transition-transform duration-200 ${
                      active
                        ? 'fill-[#FB7185] text-[#E11D48] scale-100'
                        : 'fill-[#E2E8F0] text-[#CBD5E1] scale-90'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="w-10 h-10 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] flex items-center justify-center transition-colors cursor-pointer"
              aria-label={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
              title={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </header>
      )}

      {/* Main Content Container */}
      <main className="w-full max-w-5xl flex-1 flex flex-col justify-center">
        {/* TITLE MENU */}
        {gameState === 'TITLE_MENU' && (
          <section className="bg-white/95 border-2 border-[#CBE5D2] rounded-3xl p-6 sm:p-10 shadow-md max-w-3xl mx-auto w-full text-center animate-pop-in">
            <div className="flex justify-center mb-4">
              <div className="max-w-[260px] w-full">
                <PandaMascot mood="idle" message={pandaMessage} />
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A1F] tracking-tight mb-2 text-balance">
              Little Panda Explorer
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#15803D] mb-2">
              การผจญภัยของแพนด้าน้อยนักสำรวจ
            </p>
            <p className="text-sm sm:text-base text-[#4D6B5D] mb-6 max-w-xl mx-auto">
              เกมเติมคำภาษาจีนระดับประถมศึกษา (YCT 1–2 / HSK 1) พร้อมพินอิน คำแปลภาษาไทย และเสียงอ่านภาษาจีนกลาง
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left mb-7">
              <div className="bg-[#F2FBF4] border border-[#CBE5D2] rounded-2xl p-4">
                <div className="font-bold text-[#15803D] text-sm mb-1">1. อ่านและฟังประโยค</div>
                <p className="text-xs sm:text-sm text-[#3E5C4E] m-0">
                  กดปุ่มลำโพงเพื่อฟังเสียงอ่านประโยคและคำศัพท์ภาษาจีน
                </p>
              </div>
              <div className="bg-[#FEF9C3]/65 border border-[#FDE047] rounded-2xl p-4">
                <div className="font-bold text-[#92400E] text-sm mb-1">2. เลือกคำศัพท์ A–D</div>
                <p className="text-xs sm:text-sm text-[#6B4F1D] m-0">
                  สังเกตตัวอักษรจีนและพินอิน แล้วเลือกคำที่เข้ากับประโยคที่สุด
                </p>
              </div>
              <div className="bg-[#FFF1F2]/80 border border-[#FECDD3] rounded-2xl p-4">
                <div className="font-bold text-[#BE123C] text-sm mb-1">3. รักษาหัวใจ 4 ดวง</div>
                <p className="text-xs sm:text-sm text-[#7F1D1D] m-0">
                  ตอบถูกสะสมดาว ตอบผิดมีคำอธิบายให้เรียนรู้และลองใหม่ได้
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-bold text-lg border-b-4 border-[#047857] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                เริ่มผจญภัย (12 ข้อ)
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('click', muted);
                  downloadSingleFileHtml();
                }}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] font-bold text-sm sm:text-base border-b-4 border-[#7DD3FC] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                ดาวน์โหลดไฟล์เดี่ยว (.html)
              </button>
            </div>
          </section>
        )}

        {/* ACTIVE GAMEPLAY */}
        {gameState === 'PLAYING' && currentQuestion && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Stage: Panda Explorer Guide */}
            <aside className="lg:col-span-4 bg-white/95 border-2 border-[#CBE5D2] rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col items-center justify-between">
              <div className="w-full flex items-center justify-between text-xs font-semibold text-[#4D6B5D] mb-2">
                <span>แพนด้าน้อยผู้ช่วย</span>
                <span>หมวด: {currentQuestion.category}</span>
              </div>

              <PandaMascot mood={pandaMood} message={pandaMessage} />

              {/* Progress Dots */}
              <div className="w-full mt-4 pt-4 border-t border-[#E2F1E7]">
                <div className="flex items-center justify-between text-xs text-[#4D6B5D] mb-2 font-medium">
                  <span>ความคืบหน้าการเดินทาง</span>
                  <span className="tabular-nums">
                    {Math.round(((currentIndex + (solved ? 1 : 0)) / QUESTION_BANK.length) * 100)}%
                  </span>
                </div>
                <div className="w-full h-3 bg-[#E6F4EA] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                    style={{
                      width: `${((currentIndex + (solved ? 1 : 0)) / QUESTION_BANK.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </aside>

            {/* Right Stage: Sentence Card + 4 Choices + Feedback */}
            <section className="lg:col-span-8 bg-white/95 border-2 border-[#CBE5D2] rounded-3xl p-5 sm:p-7 shadow-sm flex flex-col justify-between">
              {/* Sentence Prompt Area */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-bold text-[#15803D]">
                    เติมคำภาษาจีนที่หายไปในประโยค
                  </span>
                  <span className="text-xs text-[#4D6B5D] font-medium">
                    {currentQuestion.levelCode} · {currentQuestion.stageTitle}
                  </span>
                </div>

                <div className="bg-[#F3FBF5] border-2 border-[#C5E8D0] rounded-2xl p-5 sm:p-6 text-center">
                  <div className="font-chinese text-2xl sm:text-3xl font-bold text-[#132A1F] leading-relaxed">
                    <span>{currentQuestion.beforeBlank}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[88px] px-4 py-1 mx-1.5 rounded-xl border-2 transition-all duration-200 ${
                        solved && selectedCorrectOption
                          ? 'bg-[#D1FAE5] border-[#10B981] text-[#065F46]'
                          : 'bg-white border-dashed border-[#10B981] text-[#059669]'
                      }`}
                    >
                      {solved && selectedCorrectOption ? selectedCorrectOption.hanzi : '[ ? ]'}
                    </span>
                    <span>{currentQuestion.afterBlank}</span>
                  </div>

                  {/* Pinyin Guide */}
                  <p className="mt-3 text-sm sm:text-base font-medium text-[#3E5C4E] m-0">
                    {solved ? currentQuestion.sentencePinyin : currentQuestion.blankedPinyin}
                  </p>

                  {/* Audio & Hint Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleSpeakSentence}
                      disabled={!speechAvailable}
                      className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 border-b-3 transition-colors cursor-pointer whitespace-nowrap ${
                        isSpeaking
                          ? 'bg-[#0284C7] text-white border-[#0369A1]'
                          : 'bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] border-[#7DD3FC]'
                      } disabled:opacity-50`}
                    >
                      <Volume2 className="w-4 h-4 shrink-0" />
                      {solved ? 'ฟังเสียงประโยคเต็ม' : 'ฟังเสียงประโยค (zh-CN)'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click', muted);
                        setSlowSpeech((s) => !s);
                      }}
                      className={`px-3.5 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5 border-b-3 transition-colors cursor-pointer whitespace-nowrap ${
                        slowSpeech
                          ? 'bg-[#FEF08A] text-[#854D0E] border-[#EAB308]'
                          : 'bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] border-[#CBD5E1]'
                      }`}
                      title="สลับความเร็วการอ่านภาษาจีน"
                    >
                      <Turtle className="w-4 h-4 shrink-0" />
                      {slowSpeech ? 'อ่านช้า: เปิด' : 'อ่านช้า'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click', muted);
                        setShowHint((h) => !h);
                      }}
                      className="px-3.5 py-2 rounded-xl font-bold text-sm bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] border-b-3 border-[#FCD34D] flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      คำใบ้
                    </button>
                  </div>

                  {showHint && (
                    <div className="mt-3 text-sm font-semibold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-4 py-2 animate-pop-in">
                      {currentQuestion.hintThai}
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Color-Coded Option Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5">
                {currentQuestion.options.map((opt) => {
                  const style = OPTION_STYLES[opt.letter];
                  const isTriedWrong = triedWrong.includes(opt.letter);
                  const isWinner = solved && opt.isCorrect;

                  return (
                    <div
                      key={opt.letter}
                      className={`flex items-stretch rounded-2xl border-2 border-b-[5px] overflow-hidden transition-all duration-150 ${
                        style.container
                      } ${
                        isTriedWrong
                          ? 'opacity-40 grayscale-[40%]'
                          : solved && !opt.isCorrect
                            ? 'opacity-50'
                            : isWinner
                              ? 'ring-4 ring-[#10B981]/40 scale-[1.01]'
                              : 'hover:-translate-y-0.5'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={solved || isTriedWrong}
                        onClick={() => handleSelectOption(opt)}
                        className={`flex-1 flex items-center gap-3 p-3.5 sm:p-4 text-left cursor-pointer disabled:cursor-default focus:outline-none ${style.ring}`}
                      >
                        {/* Letter Badge */}
                        <span
                          className={`w-9 h-9 rounded-xl border-2 font-display font-extrabold text-base flex items-center justify-center shrink-0 ${style.badge}`}
                        >
                          {opt.letter}
                        </span>

                        {/* Cute SVG Icon */}
                        <div className="w-10 h-10 rounded-xl bg-white/85 flex items-center justify-center shrink-0">
                          <OptionIcon type={opt.icon} className="w-8 h-8" />
                        </div>

                        {/* Hanzi + Pinyin */}
                        <div className="min-w-0 flex-1">
                          <div className="font-chinese font-bold text-xl leading-tight">
                            {opt.hanzi}
                          </div>
                          <div className="text-sm font-semibold opacity-90 truncate">
                            ({opt.pinyin})
                          </div>
                          {(isTriedWrong || isWinner) && (
                            <div className="text-xs font-bold mt-0.5 opacity-85">
                              {opt.thaiMeaning}
                            </div>
                          )}
                        </div>
                      </button>

                      {/* Mini Word Audio Button */}
                      <button
                        type="button"
                        onClick={() => handleSpeak(opt.hanzi)}
                        disabled={!speechAvailable}
                        aria-label={`ฟังเสียงคำว่า ${opt.hanzi}`}
                        title={`ฟังเสียงคำว่า ${opt.hanzi}`}
                        className={`px-3.5 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${style.speakBtn}`}
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Educational Feedback Panel */}
              {feedback && (
                <div
                  className={`mt-5 rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
                    feedback.type === 'correct'
                      ? 'bg-[#ECFDF5] border-[#34D399] text-[#065F46]'
                      : 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {feedback.type === 'correct' ? (
                      <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-[#E11D48] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold text-base">{feedback.title}</div>
                      <p className="text-sm sm:text-base mt-0.5 m-0 leading-relaxed">
                        {feedback.detail}
                      </p>
                    </div>
                  </div>

                  {feedback.type === 'correct' && (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-bold text-base border-b-4 border-[#047857] flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <span>
                        {currentIndex + 1 < QUESTION_BANK.length
                          ? 'ข้อถัดไป'
                          : 'ดูสรุปผลคะแนน'}
                      </span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        {/* SUMMARY SCREEN: VICTORY OR GAME OVER */}
        {(gameState === 'VICTORY' || gameState === 'GAME_OVER') && (
          <section className="bg-white/95 border-2 border-[#CBE5D2] rounded-3xl p-6 sm:p-10 shadow-md max-w-2xl mx-auto w-full text-center animate-pop-in">
            <div className="flex justify-center mb-4">
              <div className="max-w-[260px] w-full">
                <PandaMascot
                  mood={gameState === 'VICTORY' ? 'victory' : 'sad'}
                  message={pandaMessage}
                />
              </div>
            </div>

            {gameState === 'VICTORY' && (
              <div className="flex items-center justify-center gap-2 mb-3">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-10 h-10 ${
                      n <= starRating
                        ? 'fill-[#FBBF24] text-[#D97706]'
                        : 'fill-[#E2E8F0] text-[#CBD5E1]'
                    }`}
                  />
                ))}
              </div>
            )}

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A1F] mb-2">
              {gameState === 'VICTORY'
                ? 'ภารกิจนักสำรวจสำเร็จ!'
                : 'หมดพลังใจแล้ว มาลองใหม่นะ!'}
            </h2>
            <p className="text-sm sm:text-base text-[#4D6B5D] mb-6">
              {gameState === 'VICTORY'
                ? 'เก่งมากเลย! เธอช่วยแพนด้าน้อยผ่านครบทั้ง 12 ด่านในสวนสาธารณะแล้ว'
                : 'ไม่เป็นไรนะ การเรียนรู้ภาษาจีนต้องค่อย ๆ ฝึกฝน กดเล่นใหม่เพื่อแก้มือได้เลย!'}
            </p>

            {/* Clean Stats Summary */}
            <div className="grid grid-cols-3 gap-3 mb-7">
              <div className="bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-3.5">
                <div className="text-xs font-semibold text-[#92400E] mb-1">คะแนนสะสม</div>
                <div className="font-display font-extrabold text-2xl text-[#B45309] tabular-nums">
                  {score}
                </div>
              </div>
              <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-3.5">
                <div className="text-xs font-semibold text-[#065F46] mb-1">ตอบถูกครั้งเดียว</div>
                <div className="font-display font-extrabold text-2xl text-[#059669] tabular-nums">
                  {firstTryCount}/{QUESTION_BANK.length}
                </div>
              </div>
              <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-3.5">
                <div className="text-xs font-semibold text-[#9F1239] mb-1">หัวใจที่เหลือ</div>
                <div className="font-display font-extrabold text-2xl text-[#E11D48] tabular-nums">
                  {hearts}/4
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-bold text-lg border-b-4 border-[#047857] flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
              >
                {gameState === 'VICTORY' ? (
                  <Trophy className="w-5 h-5" />
                ) : (
                  <RotateCcw className="w-5 h-5" />
                )}
                <span>เล่นใหม่อีกครั้ง</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('click', muted);
                  downloadSingleFileHtml();
                }}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] font-bold text-sm sm:text-base border-b-4 border-[#7DD3FC] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                ดาวน์โหลดไฟล์เดี่ยว (.html)
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
