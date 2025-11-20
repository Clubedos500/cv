import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Wand2, Loader2, Download, AlertCircle } from 'lucide-react';
import { generateResumeContent } from '../services/geminiService';
import { ResumeData, Education, Experience } from '../types';

const STEPS = ['Pessoal', 'Educação', 'Experiência', 'Habilidades', 'Revisão'];

const CVGenerator: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<ResumeData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    summary: '',
    skills: [],
    languages: [],
    education: [],
    experience: [],
    template: 'modern'
  });

  // Temporary states for adding items
  const [tempEdu, setTempEdu] = useState<Partial<Education>>({});
  const [tempExp, setTempExp] = useState<Partial<Experience>>({});

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const handleAIGeneration = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const generated = await generateResumeContent(formData);
      setFormData(prev => ({
        ...prev,
        summary: generated.summary,
        skills: [...prev.skills, ...generated.skills],
        coverLetter: generated.cover_letter,
        // Map enhanced descriptions back to experiences if IDs matched (omitted for brevity, just appending generic enhancement here conceptually)
      }));
      handleNext();
    } catch (err: any) {
      setError(err.message || "Erro ao gerar conteúdo");
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Info
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  placeholder="Ex: João Silva"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Cidade/Estado</label>
                <input 
                  type="text" 
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                  placeholder="Ex: São Paulo, SP"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefone/WhatsApp</label>
                <input 
                  type="tel" 
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
          </div>
        );
      
      case 1: // Education
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Adicionar Formação</h3>
              <div className="grid grid-cols-1 gap-3">
                <input 
                  placeholder="Instituição (Escola, Faculdade)" 
                  className="border rounded px-3 py-2 text-sm"
                  value={tempEdu.institution || ''}
                  onChange={e => setTempEdu({...tempEdu, institution: e.target.value})}
                />
                <input 
                  placeholder="Grau/Curso (Ex: Ensino Médio, Curso de Inglês)" 
                  className="border rounded px-3 py-2 text-sm"
                  value={tempEdu.degree || ''}
                  onChange={e => setTempEdu({...tempEdu, degree: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-2">
                   <input type="date" className="border rounded px-3 py-2 text-sm" onChange={e => setTempEdu({...tempEdu, startDate: e.target.value})} />
                   <input type="date" className="border rounded px-3 py-2 text-sm" onChange={e => setTempEdu({...tempEdu, endDate: e.target.value})} />
                </div>
                <button 
                  className="bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800"
                  onClick={() => {
                    if (tempEdu.institution) {
                      setFormData(prev => ({
                        ...prev, 
                        education: [...prev.education, { ...tempEdu, id: Date.now().toString() } as Education]
                      }));
                      setTempEdu({});
                    }
                  }}
                >
                  + Adicionar
                </button>
              </div>
            </div>
            
            {formData.education.length > 0 && (
              <div className="space-y-2">
                {formData.education.map(edu => (
                  <div key={edu.id} className="flex justify-between p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <div>
                      <p className="font-medium text-slate-900">{edu.institution}</p>
                      <p className="text-xs text-slate-500">{edu.degree}</p>
                    </div>
                    <button onClick={() => setFormData(prev => ({...prev, education: prev.education.filter(e => e.id !== edu.id)}))} className="text-red-500 text-xs hover:underline">Remover</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 2: // Experience (or Mock Experience for Youth)
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3 items-start">
               <AlertCircle className="text-blue-600 shrink-0" size={20} />
               <p className="text-sm text-blue-800">
                 Não tem emprego formal? Adicione <strong>voluntariado</strong>, <strong>projetos escolares</strong>, ou <strong>ajuda em negócios familiares</strong>. A IA vai profissionalizar isso!
               </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Adicionar Experiência</h3>
              <div className="grid grid-cols-1 gap-3">
                <input 
                  placeholder="Título (Ex: Voluntário, Organizador de Evento)" 
                  className="border rounded px-3 py-2 text-sm"
                  value={tempExp.title || ''}
                  onChange={e => setTempExp({...tempExp, title: e.target.value})}
                />
                <textarea 
                  placeholder="O que você fez? (Escreva simples, a IA melhora depois)" 
                  className="border rounded px-3 py-2 text-sm h-20"
                  value={tempExp.description || ''}
                  onChange={e => setTempExp({...tempExp, description: e.target.value})}
                />
                <button 
                  className="bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800"
                  onClick={() => {
                    if (tempExp.title) {
                      setFormData(prev => ({
                        ...prev, 
                        experience: [...prev.experience, { ...tempExp, id: Date.now().toString(), type: 'work', startDate: '2023' } as Experience]
                      }));
                      setTempExp({});
                    }
                  }}
                >
                  + Adicionar
                </button>
              </div>
            </div>

             {formData.experience.length > 0 && (
              <div className="space-y-2">
                {formData.experience.map(exp => (
                  <div key={exp.id} className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <p className="font-medium text-slate-900">{exp.title}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 3: // Skills & Generation Trigger
        return (
          <div className="text-center space-y-8 animate-in fade-in zoom-in duration-300 py-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-full mx-auto flex items-center justify-center shadow-lg shadow-brand-200">
              <Wand2 className="text-white" size={40} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">A Mágica Acontece Agora</h2>
              <p className="text-slate-600 max-w-md mx-auto">
                Nossa IA vai analisar seus dados, escrever um Resumo Profissional e polir suas descrições.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg max-w-md mx-auto text-sm">
                {error}
              </div>
            )}

            <button 
              onClick={handleAIGeneration}
              disabled={isGenerating}
              className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 mx-auto w-full max-w-xs shadow-xl"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" /> Gerando...
                </>
              ) : (
                'Gerar com IA'
              )}
            </button>
          </div>
        );

      case 4: // Preview
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-slate-900">Seu Currículo</h2>
               <button onClick={() => alert("Função de Download PDF simulada!")} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
                 <Download size={18} /> Baixar PDF
               </button>
            </div>

            <div className="bg-white shadow-2xl rounded-none mx-auto max-w-[210mm] min-h-[297mm] p-8 md:p-12 text-slate-800" style={{ fontFamily: 'serif' }}>
               {/* Header */}
               <div className="border-b-2 border-slate-800 pb-6 mb-6">
                 <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{formData.fullName}</h1>
                 <div className="text-sm flex gap-4 text-slate-600">
                    <span>{formData.city}</span>
                    <span>•</span>
                    <span>{formData.email}</span>
                    <span>•</span>
                    <span>{formData.phone}</span>
                 </div>
               </div>

               {/* Summary */}
               <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Resumo</h3>
                 <p className="text-sm leading-relaxed">{formData.summary || "Resumo gerado pela IA aparecerá aqui..."}</p>
               </div>

               {/* Experience */}
               <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Experiência</h3>
                 {formData.experience.map(exp => (
                   <div key={exp.id} className="mb-4">
                     <h4 className="font-bold text-md">{exp.title}</h4>
                     <p className="text-xs text-slate-500 mb-1">{exp.startDate} - Presente</p>
                     <p className="text-sm">{exp.description}</p>
                   </div>
                 ))}
               </div>

               {/* Education */}
               <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Formação</h3>
                 {formData.education.map(edu => (
                   <div key={edu.id} className="mb-2">
                     <h4 className="font-bold text-md">{edu.institution}</h4>
                     <p className="text-sm">{edu.degree}</p>
                   </div>
                 ))}
               </div>

               {/* Skills */}
               <div>
                 <h3 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Habilidades</h3>
                 <div className="flex flex-wrap gap-2">
                   {formData.skills.map((skill, idx) => (
                     <span key={idx} className="bg-slate-100 px-2 py-1 rounded text-xs font-medium">{skill}</span>
                   ))}
                 </div>
               </div>
            </div>

            {formData.coverLetter && (
              <div className="mt-12 bg-white shadow-lg p-8 rounded-lg">
                 <h3 className="text-lg font-bold mb-4">Bônus: Carta de Apresentação</h3>
                 <div className="p-6 bg-slate-50 rounded-lg text-sm italic leading-relaxed text-slate-700 border border-slate-200">
                   {formData.coverLetter}
                 </div>
              </div>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
           {STEPS.map((step, idx) => (
             <span key={idx} className={`text-xs font-bold uppercase ${idx <= currentStep ? 'text-brand-600' : 'text-slate-300'}`}>{step}</span>
           ))}
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
           <div className="h-full bg-brand-600 transition-all duration-500" style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}></div>
        </div>
      </div>

      <div className="bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">
        <div className="p-6 md:p-8 flex-1">
           <h2 className="text-2xl font-bold text-slate-800 mb-6">{STEPS[currentStep]}</h2>
           {renderStepContent()}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center">
          <button 
             onClick={handleBack}
             disabled={currentStep === 0}
             className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm ${currentStep === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-200'}`}
          >
            <ChevronLeft size={16} /> Voltar
          </button>

          {currentStep < 4 && currentStep !== 3 && (
             <button 
               onClick={handleNext}
               className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-slate-800 shadow-md hover:shadow-lg transition-all"
             >
               Próximo <ChevronRight size={16} />
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CVGenerator;