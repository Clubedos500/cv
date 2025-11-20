import React, { useEffect, useState } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import { JobService } from '../services/mockBackend';
import { Job } from '../types';

const Jobs: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    JobService.getAll().then(setJobs);
  }, []);

  const filteredJobs = jobs.filter(j => 
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    j.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Encontre sua oportunidade</h1>
        <p className="text-slate-600">Vagas selecionadas para quem está começando agora.</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="relative flex items-center w-full h-12 rounded-lg focus-within:shadow-lg bg-white border border-slate-200 overflow-hidden">
          <div className="grid place-items-center h-full w-12 text-slate-300">
            <Search size={20} />
          </div>
          <input
            className="peer h-full w-full outline-none text-sm text-slate-700 pr-2"
            type="text"
            placeholder="Buscar por cargo, empresa ou palavra-chave..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 mt-3 justify-center">
          {['Jovem Aprendiz', 'Estágio', 'Sem Experiência', 'Remoto'].map(tag => (
             <button key={tag} onClick={() => setSearchTerm(tag)} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full transition-colors">
               {tag}
             </button>
          ))}
        </div>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <div key={job.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:border-brand-400 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center font-bold text-slate-700 text-xl">
                {job.company.charAt(0)}
              </div>
              {job.min_age < 18 && (
                 <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">16+</span>
              )}
            </div>
            
            <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">{job.title}</h3>
            <p className="text-slate-600 text-sm mb-3">{job.company}</p>
            
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
              <MapPin size={14} />
              {job.city}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {job.tags.map(tag => (
                <span key={tag} className="text-xs bg-slate-50 text-slate-600 border border-slate-100 px-2 py-1 rounded">{tag}</span>
              ))}
            </div>

            <button className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-brand-600 transition-colors">
              Candidatar-se
            </button>
          </div>
        ))}
      </div>
      
      {filteredJobs.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          Nenhuma vaga encontrada. Tente outros termos.
        </div>
      )}
    </div>
  );
};

export default Jobs;