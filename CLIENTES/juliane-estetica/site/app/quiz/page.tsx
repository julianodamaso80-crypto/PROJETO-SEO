"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const WHATSAPP = "5521992469772";

type Branch = "corporal" | "facial";
type QType = "single" | "multi" | "gallery";
type Option = { label: string; image?: string };
type Question = {
  id: string;
  title: string;
  type: QType;
  hint?: string;
  options: Option[];
};

const CORPORAL: Question[] = [
  {
    id: "c-incomodo",
    title: "O que mais incomoda você hoje quando olha para o seu corpo?",
    type: "multi",
    hint: "Você pode escolher mais de uma opção",
    options: [
      { label: "Bumbum" },
      { label: "Pernas" },
      { label: "Panturrilha" },
      { label: "Região Íntima" },
      { label: "Braços" },
      { label: "Celulite" },
      { label: "Assimetria" },
      { label: "Flacidez" },
      { label: "Gordura localizada" },
      { label: "Perdi volume após emagrecer" },
      { label: "Outro" },
    ],
  },
  {
    id: "c-autoestima",
    title: "Como essa situação afeta sua autoestima no dia a dia?",
    type: "single",
    options: [
      { label: "Evito usar determinadas roupas." },
      { label: "Me sinto insegura na praia ou piscina." },
      { label: "Tenho vergonha nas fotos." },
      { label: "Isso diminui minha confiança." },
      { label: "Quero apenas melhorar um detalhe." },
    ],
  },
  {
    id: "c-tempo",
    title: "Há quanto tempo você pensa em fazer um tratamento para essa região?",
    type: "single",
    options: [
      { label: "Estou começando a pesquisar." },
      { label: "Há alguns meses." },
      { label: "Há mais de 1 ano." },
      { label: "Já fiz outros tratamentos e não tive o resultado esperado." },
    ],
  },
  {
    id: "c-investimento",
    title:
      "Quanto você está disposto(a) a investir em um tratamento realmente personalizado e de alta performance?",
    type: "single",
    options: [
      { label: "Entre R$ 2.000 e R$ 5.000." },
      { label: "Entre R$ 6.000 e R$ 10.000." },
      { label: "Acima de R$ 10.000" },
    ],
  },
  {
    id: "c-inicio",
    title:
      "Se o Body Up pudesse entregar o resultado que você procura, quando gostaria de começar?",
    type: "single",
    options: [
      { label: "O quanto antes." },
      { label: "Ainda este mês." },
      { label: "Nos próximos 2 ou 3 meses." },
      { label: "Estou apenas pesquisando." },
    ],
  },
  {
    id: "c-frase",
    title: "Qual frase mais representa você hoje?",
    type: "single",
    options: [
      { label: "Estou cansada de esconder meu corpo." },
      { label: "Quero voltar a me sentir bonita." },
      { label: "Quero investir em mim e elevar minha autoestima." },
      { label: "Sei que mereço esse cuidado, só preciso dar o primeiro passo." },
    ],
  },
];

const FACIAL: Question[] = [
  {
    id: "f-incomodo",
    title: "O que mais incomoda você hoje quando olha para o seu rosto?",
    type: "multi",
    hint: "Você pode escolher mais de uma opção",
    options: [
      { label: "Derretimento facial" },
      { label: "Olheiras" },
      { label: "Bigode chinês" },
      { label: "Linha de marionete" },
      { label: "Lábios" },
      { label: "Rosto redondo" },
      { label: "Assimetria" },
      { label: "Flacidez" },
      { label: "Papada" },
      { label: "Rosto sem contorno e definição" },
      { label: "Outro" },
    ],
  },
  {
    id: "f-autoestima",
    title: "Como essa situação afeta sua autoestima no dia a dia?",
    type: "single",
    options: [
      { label: "Não tiro foto sem filtro." },
      { label: "Fico parecendo que estou sempre cansada." },
      { label: "Tenho vergonha nas fotos." },
      { label: "Isso diminui minha confiança." },
      { label: "Quero apenas melhorar um detalhe." },
      { label: "Pareço ter mais idade do que tenho." },
    ],
  },
  {
    id: "f-resultado",
    title: "Qual desses resultados representa mais o que você deseja?",
    type: "gallery",
    options: [
      { label: "Resultado 1", image: "/resultados/harmonizacao-feminina-08.jpg" },
      { label: "Resultado 2", image: "/resultados/harmonizacao-feminina-04.jpg" },
      { label: "Resultado 3", image: "/resultados/harmonizacao-feminina-07.jpg" },
      { label: "Resultado 4", image: "/resultados/harmonizacao-feminina-12.jpg" },
    ],
  },
  {
    id: "f-investimento",
    title:
      "Quanto você está disposto(a) a investir em um tratamento realmente personalizado para te entregar resultados reais, que vão mudar a sua vida?",
    type: "single",
    options: [
      { label: "Entre R$ 2.000 e R$ 5.000." },
      { label: "Entre R$ 6.000 e R$ 10.000." },
      { label: "Acima de R$ 10.000" },
    ],
  },
  {
    id: "f-inicio",
    title:
      "Se o método Full Face pudesse entregar o resultado que você procura, quando gostaria de começar?",
    type: "single",
    options: [
      { label: "O quanto antes." },
      { label: "Ainda este mês." },
      { label: "Nos próximos 2 ou 3 meses." },
      { label: "Estou apenas pesquisando." },
    ],
  },
];

const BRANCH_META: Record<Branch, { questions: Question[]; method: string; label: string }> = {
  corporal: { questions: CORPORAL, method: "Body Up®", label: "Corporal" },
  facial: { questions: FACIAL, method: "Full Face®", label: "Facial" },
};

type Screen = "intro" | "lead" | "gender" | "direction" | "question" | "final";

export default function QuizPage() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [branch, setBranch] = useState<Branch | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [single, setSingle] = useState<Record<string, string>>({});
  const [multi, setMulti] = useState<Record<string, string[]>>({});
  const [lead, setLead] = useState({ nome: "", contato: "" });
  const [gender, setGender] = useState<string | null>(null);

  const leadValido =
    lead.nome.trim().length > 1 && lead.contato.trim().length >= 8;

  const questions = branch ? BRANCH_META[branch].questions : [];
  const question = screen === "question" ? questions[qIndex] : null;
  const total = questions.length;
  const progress =
    screen === "final" ? 100 : screen === "question" ? Math.round(((qIndex + 1) / (total + 1)) * 100) : 0;

  function goNext() {
    if (qIndex < total - 1) {
      setQIndex((i) => i + 1);
    } else {
      setScreen("final");
    }
  }

  function goBack() {
    if (screen === "final") {
      setScreen("question");
      setQIndex(total - 1);
    } else if (screen === "question") {
      if (qIndex === 0) {
        setScreen("direction");
      } else {
        setQIndex((i) => i - 1);
      }
    } else if (screen === "direction") {
      setScreen("gender");
    } else if (screen === "gender") {
      setScreen("lead");
    } else if (screen === "lead") {
      setScreen("intro");
    }
  }

  function chooseGender(g: string) {
    setGender(g);
    setScreen("direction");
  }

  function chooseBranch(b: Branch) {
    setBranch(b);
    setQIndex(0);
    setScreen("question");
  }

  function pickSingle(qId: string, value: string) {
    setSingle((prev) => ({ ...prev, [qId]: value }));
    window.setTimeout(goNext, 300);
  }

  function toggleMulti(qId: string, value: string) {
    setMulti((prev) => {
      const cur = prev[qId] ?? [];
      const next = cur.includes(value)
        ? cur.filter((v) => v !== value)
        : [...cur, value];
      return { ...prev, [qId]: next };
    });
  }

  const whatsappHref = useMemo(() => {
    if (!branch) return `https://wa.me/${WHATSAPP}`;
    const meta = BRANCH_META[branch];
    const linhas = meta.questions
      .filter((q) => q.type !== "gallery")
      .map((q) => {
        const resp =
          q.type === "multi"
            ? (multi[q.id] ?? []).join(", ")
            : single[q.id] ?? "";
        return resp ? `• ${q.title}\n  ${resp}` : "";
      })
      .filter(Boolean);
    const contato = [
      lead.nome.trim() && `Nome: ${lead.nome.trim()}`,
      lead.contato.trim() && `Contato: ${lead.contato.trim()}`,
      gender && `Gênero: ${gender}`,
    ]
      .filter(Boolean)
      .join("\n");
    const texto =
      `Olá! Concluí a avaliação do Método ${meta.method} (${meta.label}) e gostaria da minha análise personalizada. 💛\n\n` +
      (contato ? contato + "\n\n" : "") +
      (linhas.length ? "Minhas respostas:\n" + linhas.join("\n") : "");
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  }, [branch, single, multi, lead, gender]);

  const currentMethod = branch ? BRANCH_META[branch].method : "Body Up®";

  return (
    <div className="quiz-shell">
      <div className="quiz-bg" aria-hidden>
        <Image src="/quiz/bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="quiz-bg__veil" />
      </div>

      <div className="quiz-card">
        <div className="quiz-card__accent" />

        {screen !== "intro" && (
          <div className="quiz-progress">
            <div className="quiz-progress__track">
              <div className="quiz-progress__fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="quiz-progress__label">
              {screen === "final"
                ? "Concluído"
                : screen === "question"
                ? `${qIndex + 1} / ${total}`
                : "Início"}
            </span>
          </div>
        )}

        <div key={`${screen}-${qIndex}-${branch}`} className="quiz-step animate-fade-up">
          {/* ── INTRO ── */}
          {screen === "intro" && (
            <>
              <p className="eyebrow mb-4">Avaliação Dra. Ju</p>
              <h1 className="quiz-title">
                Você está a poucos passos de conquistar a sua melhor versão.
              </h1>
              <p className="quiz-lead">Parabéns por chegar até aqui!</p>
              <p className="quiz-lead">
                Você está prestes a iniciar um atendimento de alto padrão,
                desenvolvido para quem busca resultados elegantes, naturais e
                totalmente personalizados.
              </p>
              <p className="quiz-lead">
                Antes de seguir para o WhatsApp, responda às perguntas abaixo.
                Elas nos ajudarão a entender seus objetivos, identificar sua
                principal necessidade e avaliar qual dos métodos exclusivos da
                Dra. Ju é o mais indicado para você.
              </p>
              <button className="btn-primary quiz-cta" onClick={() => setScreen("lead")}>
                Começar avaliação →
              </button>
            </>
          )}

          {/* ── LEAD (nome, contato, e-mail) ── */}
          {screen === "lead" && (
            <>
              <h2 className="quiz-question">Antes de começarmos, como podemos falar com você?</h2>
              <p className="quiz-hint">Seus dados são usados apenas para o seu atendimento.</p>
              <div className="quiz-form">
                <label className="quiz-field">
                  <span className="quiz-field__label">Nome</span>
                  <input
                    type="text"
                    className="quiz-input"
                    placeholder="Seu nome completo"
                    value={lead.nome}
                    onChange={(e) => setLead((l) => ({ ...l, nome: e.target.value }))}
                    autoComplete="name"
                  />
                </label>
                <label className="quiz-field">
                  <span className="quiz-field__label">Contato (WhatsApp)</span>
                  <input
                    type="tel"
                    className="quiz-input"
                    placeholder="(21) 99999-9999"
                    value={lead.contato}
                    onChange={(e) => setLead((l) => ({ ...l, contato: e.target.value }))}
                    autoComplete="tel"
                  />
                </label>
              </div>
              <button
                className="btn-primary quiz-cta"
                disabled={!leadValido}
                onClick={() => setScreen("gender")}
              >
                Continuar →
              </button>
            </>
          )}

          {/* ── GÊNERO ── */}
          {screen === "gender" && (
            <>
              <h2 className="quiz-question">Você é homem ou mulher?</h2>
              <div className="quiz-direction">
                <button className="quiz-dir-card" onClick={() => chooseGender("Mulher")}>
                  <span className="quiz-dir-card__emoji">👩</span>
                  <span className="quiz-dir-card__label">Mulher</span>
                </button>
                <button className="quiz-dir-card" onClick={() => chooseGender("Homem")}>
                  <span className="quiz-dir-card__emoji">👨</span>
                  <span className="quiz-dir-card__label">Homem</span>
                </button>
              </div>
            </>
          )}

          {/* ── DIREÇÃO ── */}
          {screen === "direction" && (
            <>
              <h2 className="quiz-question">Que transformação você deseja iniciar hoje?</h2>
              <div className="quiz-direction">
                <button className="quiz-dir-card" onClick={() => chooseBranch("facial")}>
                  <span className="quiz-dir-card__emoji">💆‍♀️</span>
                  <span className="quiz-dir-card__label">Facial</span>
                  <span className="quiz-dir-card__sub">Método Full Face®</span>
                </button>
                <button className="quiz-dir-card" onClick={() => chooseBranch("corporal")}>
                  <span className="quiz-dir-card__emoji">✨</span>
                  <span className="quiz-dir-card__label">Corporal</span>
                  <span className="quiz-dir-card__sub">Método Body Up®</span>
                </button>
              </div>
            </>
          )}

          {/* ── PERGUNTAS ── */}
          {question && (
            <>
              <h2 className="quiz-question">{question.title}</h2>
              {question.hint && <p className="quiz-hint">{question.hint}</p>}

              {question.type === "gallery" ? (
                <div className="quiz-gallery">
                  {question.options.map((opt) => {
                    const active = single[question.id] === opt.label;
                    return (
                      <button
                        key={opt.label}
                        className={`quiz-photo ${active ? "is-active" : ""}`}
                        onClick={() => pickSingle(question.id, opt.label)}
                      >
                        <Image
                          src={opt.image as string}
                          alt="Resultado antes e depois"
                          fill
                          sizes="(max-width: 640px) 45vw, 240px"
                          className="object-contain"
                        />
                        {active && <span className="quiz-photo__check">✓</span>}
                      </button>
                    );
                  })}
                </div>
              ) : question.type === "multi" ? (
                <>
                  <div className="quiz-options">
                    {question.options.map((opt) => {
                      const active = (multi[question.id] ?? []).includes(opt.label);
                      return (
                        <button
                          key={opt.label}
                          className={`quiz-option ${active ? "is-active" : ""}`}
                          onClick={() => toggleMulti(question.id, opt.label)}
                        >
                          <span className="quiz-option__box">{active ? "✓" : ""}</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    className="btn-primary quiz-cta"
                    disabled={(multi[question.id] ?? []).length === 0}
                    onClick={goNext}
                  >
                    Continuar →
                  </button>
                </>
              ) : (
                <div className="quiz-options">
                  {question.options.map((opt) => {
                    const active = single[question.id] === opt.label;
                    return (
                      <button
                        key={opt.label}
                        className={`quiz-option ${active ? "is-active" : ""}`}
                        onClick={() => pickSingle(question.id, opt.label)}
                      >
                        <span className="quiz-option__dot" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* ── FINAL ── */}
          {screen === "final" && (
            <div className="text-center">
              <div className="quiz-badge">🎉</div>
              <h2 className="quiz-title">Parabéns!</h2>
              <p className="quiz-lead">Sua avaliação inicial foi concluída.</p>
              <p className="quiz-lead">
                Com base nas suas respostas, nossa equipe irá entender se o
                Método {currentMethod} é realmente indicado para você.
              </p>
              <p className="quiz-lead">
                Clique no botão abaixo para falar diretamente com uma
                especialista e receber sua análise personalizada pelo WhatsApp.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="quiz-whatsapp"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Quero minha avaliação personalizada no WhatsApp
              </a>
            </div>
          )}
        </div>

        {/* Navegação */}
        <div className="quiz-nav">
          {screen !== "intro" ? (
            <button className="quiz-back" onClick={goBack}>
              ← Voltar
            </button>
          ) : (
            <span />
          )}
          <Link href="/" className="quiz-exit">
            Sair
          </Link>
        </div>
      </div>
    </div>
  );
}
