import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Sparkles, FileCheck, ShieldCheck, ArrowRight } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <Sparkles size={16} />
              Potencializado por IA
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl mb-6">
              Seu primeiro currículo <br />
              <span className="text-brand-600">Profissional em Minutos</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
              Sem experiência? Sem problemas. Nossa IA ajuda você a destacar suas habilidades, 
              projetos escolares e voluntariado para conseguir o primeiro emprego ou estágio.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link to="/register" className="px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-brand-600 hover:bg-brand-700 md:text-lg shadow-lg hover:shadow-xl transition-all">
                Criar Currículo Grátis
              </Link>
              <Link to="/jobs" className="px-8 py-4 border border-slate-200 text-base font-medium rounded-full text-slate-700 bg-white hover:bg-slate-50 md:text-lg hover:border-slate-300 transition-all">
                Ver Vagas
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              ⚡️ Menores de 18 anos precisam de aprovação parental.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">IA Generativa</h3>
              <p className="text-slate-600">Transformamos suas informações básicas em textos profissionais e atraentes para recrutadores.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 text-green-600">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Seguro para Menores</h3>
              <p className="text-slate-600">Fluxo especial com consentimento dos pais e vagas filtradas por idade (Jovem Aprendiz).</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 text-purple-600">
                <FileCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Templates Premium</h3>
              <p className="text-slate-600">Layouts testados por RHs. Exporte em PDF pronto para imprimir ou enviar por email.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial / CTA */}
      <div className="bg-brand-900 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Comece sua carreira hoje</h2>
          <p className="text-brand-100 text-lg mb-8">Junte-se a mais de 10.000 jovens que conseguiram o primeiro emprego usando o CV Joven AI.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
             <div className="bg-brand-800 p-4 rounded-lg">
                <p className="text-brand-50 italic">"Consegui meu estágio em 2 semanas. A IA melhorou muito como descrevi meus projetos da escola."</p>
                <p className="text-white font-bold mt-2">- Lucas, 17 anos</p>
             </div>
             <div className="bg-brand-800 p-4 rounded-lg">
                <p className="text-brand-50 italic">"Super fácil de usar. O modelo Clean é lindo e muito profissional."</p>
                <p className="text-white font-bold mt-2">- Beatriz, 19 anos</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;