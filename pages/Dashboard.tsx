import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, Clock, Search } from 'lucide-react';
import { JobService } from '../services/mockBackend';
import { Job } from '../types';

const Dashboard: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    JobService.getAll().then(data => {
      setJobs(data.slice(0, 2)); // Show only 2 for preview
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Olá, Usuário Demo 👋</h1>
          <p className="text-slate-600">Vamos turbinar sua busca por emprego hoje?</p>
        </div>
        <Link to="/create" className="mt-4 md:mt-0 inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          <Plus size={20} />
          Criar Novo Currículo
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - CVs */}
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Meus Currículos</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">CV - Administrativo</h3>
                    <p className="text-sm text-slate-500">Editado há 2 dias</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">Pronto</span>
              </div>
              <div className="mt-4 flex gap-3">
                <button className="flex-1 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 py-2 rounded-md border border-slate-200">Editar</button>
                <button className="flex-1 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 py-2 rounded-md">Baixar PDF</button>
              </div>
            </div>
          </section>

          <section className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
            <div className="flex items-start gap-4">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <Clock className="text-indigo-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-indigo-900">Dica do Dia</h3>
                <p className="text-indigo-700 text-sm mt-1">
                  Personalize a carta de apresentação para cada vaga. Nossa IA pode reescrever seu resumo focando nas palavras-chave da descrição do trabalho!
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar - Recommended Jobs */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Vagas Sugeridas</h2>
              <Link to="/jobs" className="text-sm text-brand-600 hover:text-brand-700 font-medium">Ver todas</Link>
            </div>
            
            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-24 bg-slate-100 rounded-xl"></div>
                <div className="h-24 bg-slate-100 rounded-xl"></div>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map(job => (
                  <div key={job.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-brand-300 transition-colors">
                    <h3 className="font-semibold text-slate-900 line-clamp-1">{job.title}</h3>
                    <p className="text-sm text-slate-600 mb-2">{job.company} • {job.city}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{job.type}</span>
                      <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded">R$ {job.salary_min}</span>
                    </div>
                    <button className="w-full text-sm text-brand-600 font-medium hover:underline text-left">
                      Ver detalhes →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white">
             <h3 className="font-bold text-lg mb-2">Seja Premium 👑</h3>
             <p className="text-slate-300 text-sm mb-4">Crie versões ilimitadas do seu CV e tenha acesso a vagas exclusivas.</p>
             <button className="w-full py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-slate-100">
               Desbloquear Agora
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;