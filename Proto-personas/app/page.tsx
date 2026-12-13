"use client";

import React, { useState } from "react";
import { Navbar, ActiveTab } from "@/components/Navbar";
import { PersonaCard } from "@/components/PersonaCard";
import { JourneyVisualizer } from "@/components/JourneyVisualizer";
import { PainPointsMatrixComponent } from "@/components/PainPointsMatrix";
import { AntiPersonaStudio } from "@/components/AntiPersonaStudio";
import { ChatInterface } from "@/components/ChatInterface";
import { SurveyInsights } from "@/components/SurveyInsights";
import { personas, journeys, painPointsMatrix, getPersonaById } from "@/lib/data";
import {
  Shield,
  Sparkles,
  BookOpen,
  Compass,
  AlertTriangle,
  Users,
  Zap,
  Clock,
  Smartphone,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("survey");
  const [chatPersonaTarget, setChatPersonaTarget] = useState<string>("tiago");

  const mariaPersona = getPersonaById("maria")!;

  const handleOpenChatWithPersona = (personaId: string) => {
    setChatPersonaTarget(personaId);
    setActiveTab("chat");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0 });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Short intro, only on the landing tab: what PULSE is, in one line and three steps */}
        {activeTab === "survey" && (
          <section className="rounded-3xl bg-ink text-white p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Quem usa o PULSE, e porquê</h1>
              <p className="text-base text-slate-200 leading-relaxed">
                Seguro de acidentes para desporto ao ar livre, ligado no telemóvel só para a sessão. Aqui estão as personas, as jornadas
                e o que 34 praticantes nos disseram no survey.
              </p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              {[
                ["Atividade e local", "Diz o que vai fazer e onde."],
                ["Duração e preço", "Vê o preço antes de pagar, sem anuidade."],
                ["Ativa em menos de 1 minuto", "MB WAY ou Apple Pay; acaba no fim da sessão."],
              ].map(([t, d], i) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl bg-slate-800 p-4">
                  <span className="flex w-7 h-7 shrink-0 items-center justify-center rounded-full bg-teal-500 text-sm font-bold">{i + 1}</span>
                  <span>
                    <strong className="block text-white">{t}</strong>
                    <span className="text-slate-200">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Tab Views */}
        {activeTab === "survey" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">Resultados do survey</h2>
            </div>
            <SurveyInsights />
          </section>
        )}

        {activeTab === "personas" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Personas
                </h2>
                <p className="text-sm text-slate-500 max-w-3xl">
                  Três personas alvo e uma anti-persona. Abra cada uma ou compare-as lado a lado.
                </p>
              </div>
            </div>
            <PersonaCard
              personas={personas}
              onSelectForChat={handleOpenChatWithPersona}
            />
          </section>
        )}

        {activeTab === "journeys" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Jornadas
              </h2>
              <p className="text-sm text-slate-500 max-w-3xl">
                Do gatilho ao pós-sessão, com o que cada persona sente em cada passo.
              </p>
            </div>
            <JourneyVisualizer journeys={journeys} initialPersonaId={chatPersonaTarget} />
          </section>
        )}

        {activeTab === "matrix" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Dores e oportunidades
              </h2>
              <p className="text-sm text-slate-500 max-w-3xl">
                Os problemas dos seguros tradicionais e o que o PULSE faz diferente.
              </p>
            </div>
            <PainPointsMatrixComponent matrix={painPointsMatrix} />
          </section>
        )}

        {activeTab === "antipersona" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Anti-persona
              </h2>
              <p className="text-sm text-slate-500 max-w-3xl">
                A Maria mostra quem o PULSE não serve e como dizer que não com respeito.
              </p>
            </div>
            <AntiPersonaStudio
              antiPersona={mariaPersona}
              onOpenChatWithAntiPersona={() => handleOpenChatWithPersona("maria")}
              onOpenChatWithAnalyst={() => handleOpenChatWithPersona("analyst")}
            />
          </section>
        )}

        {activeTab === "chat" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Chat com as personas
              </h2>
              <p className="text-sm text-slate-500 max-w-3xl">
                Pergunte ao Tiago, à Rita, à Joana, à Maria ou a um analista de UX para testar mensagens.
              </p>
            </div>
            <ChatInterface initialPersonaId={chatPersonaTarget} />
          </section>
        )}
      </main>

      <footer className="py-10 text-center text-sm text-slate-500">
        PULSE · personas, jornadas e survey. Dados em <code>data/</code>, artefactos em <code>artifacts/</code>.
      </footer>
    </div>
  );
}
