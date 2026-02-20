import React, { useState } from 'react';
import { ArrowLeft, Check, Calendar as CalendarIcon, Search, ChevronDown, ChevronLeft, ChevronRight, Heart, Baby } from 'lucide-react';

type View = 'home' | 'schedule' | 'results' | 'confirm' | 'success';

interface AppointmentData {
  week?: string;
  type?: string;
  locationSearch?: string;
  date?: string;
  selectedDate?: string;
  selectedDoctor?: string;
  selectedLocation?: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [data, setData] = useState<AppointmentData>({
    type: 'Control regular',
    selectedDate: '25 de Enero - 16:00 PM',
    selectedDoctor: 'Garay, P.',
    selectedLocation: 'Hospital Rebagliati',
  });

  const updateData = (updates: Partial<AppointmentData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const HomeView = () => (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2rem] shadow-lg p-6 flex flex-col items-center text-center">
        <div className="bg-[#F4A3B4] w-full py-3 px-6 rounded-xl flex items-center justify-between relative mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Vida Materna</h1>
          <div className="absolute -right-2 -top-2 w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-sm">
            <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=100&h=100&q=80" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
        
        <h2 className="text-xl font-bold text-[#F4A3B4] mb-6">Citas Prenatales</h2>
        
        <div className="w-48 h-48 rounded-full bg-pink-50 mb-8 overflow-hidden border-4 border-pink-50 shadow-inner">
          <img src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&w=200&h=200&q=80" alt="Pregnant woman" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        
        <p className="text-slate-600 mb-8 px-2 italic text-sm">
          Gestiona tus controles prenatales de manera rápida y segura.
          Agenda nuevas citas o revisa las que ya tienes programadas.
        </p>
        
        <div className="w-full space-y-4">
          <button 
            onClick={() => setCurrentView('schedule')}
            className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm"
          >
            AGENDAR NUEVA CITA
          </button>
          <button 
            className="w-full border-2 border-[#F4A3B4] text-[#F4A3B4] font-bold rounded-xl py-4 px-4"
          >
            VER MIS CITAS PROGRAMADAS
          </button>
        </div>
      </div>
    </div>
  );

  const ScheduleView = () => (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center items-start pt-8">
      <div className="bg-white w-full max-w-md rounded-[2rem] shadow-lg p-6">
        <h2 className="text-base font-bold text-slate-800 mb-2">Semana de embarazo</h2>
        <div className="relative mb-1">
          <select className="w-full bg-[#F4A3B4] text-slate-800 rounded-xl p-3.5 appearance-none font-medium outline-none">
            <option>Selecciona la semana</option>
            <option>Semana 4-8</option>
            <option>Semana 9-13</option>
            <option>Semana 14-27</option>
            <option>Semana 28-40</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-800 w-5 h-5 pointer-events-none" />
        </div>
        <p className="text-[11px] text-slate-500 mb-6">Ayuda a priorizar el tipo de control según etapa de gestación</p>

        <h2 className="text-base font-bold text-slate-800 mb-3">Tipo de cita</h2>
        <div className="space-y-3 mb-1">
          {[
            { id: 'Control regular', desc: 'Seguimiento estándar del embarazo' },
            { id: 'Alto riesgo', desc: 'Control especializado con mayor duración' },
            { id: 'Ecografía', desc: 'Examen de ultrasonido obstétrico' }
          ].map(type => (
            <label key={type.id} className="flex items-center p-3.5 bg-[#F4A3B4] rounded-xl cursor-pointer">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 bg-white ${data.type === type.id ? 'border-[#F4A3B4]' : 'border-slate-300'}`}>
                {data.type === type.id && <div className="w-2.5 h-2.5 bg-[#F4A3B4] rounded-full" />}
              </div>
              <div>
                <div className="font-bold text-slate-800 text-sm">{type.id}</div>
                <div className="text-[11px] text-slate-700">{type.desc}</div>
              </div>
            </label>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 mb-6">El tipo de cita define la duración y requisitos</p>

        <h2 className="text-base font-bold text-slate-800 mb-2">Establecimiento de salud</h2>
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar establecimiento (nombre o distrito)" 
            className="w-full bg-[#FCE4EC] text-slate-700 rounded-xl p-3.5 pl-11 text-sm font-medium placeholder:text-slate-500 border border-transparent focus:border-[#F4A3B4] outline-none"
          />
        </div>

        <h2 className="text-base font-bold text-slate-800 mb-2">Fecha tentativa</h2>
        <div className="relative mb-1">
          <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Elige una fecha" 
            className="w-full bg-[#FCE4EC] text-slate-700 rounded-xl p-3.5 pl-11 text-sm font-medium placeholder:text-slate-500 border border-transparent focus:border-[#F4A3B4] outline-none"
          />
        </div>
        <p className="text-[11px] text-slate-500 mb-8">La disponibilidad dependerá del establecimiento y el tipo de cita</p>

        <button 
          onClick={() => setCurrentView('results')}
          className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm"
        >
          BUSCAR DISPONIBILIDAD
        </button>
      </div>
    </div>
  );

  const ResultsView = () => (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-8">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg flex flex-col overflow-hidden pb-4">
        <div className="bg-[#F4A3B4] py-4 text-center">
          <h1 className="text-lg font-bold text-slate-800 uppercase">Resultados de<br/>Disponibilidad</h1>
        </div>
        
        <div className="p-4 flex-1 space-y-4 mt-2">
          {/* Row 1 */}
          <div className="flex h-24 shadow-sm rounded-xl overflow-hidden border border-pink-100">
            <div className="w-1/3 bg-[#F5E6E8] p-3 flex items-center justify-center text-center">
              <span className="font-bold text-slate-800 text-sm">FECHA<br/>Y HORA:</span>
            </div>
            <div className="w-2/3 bg-[#FCE4EC] p-3 flex items-center justify-between border-l border-slate-300/30">
              <div className="text-slate-800 text-lg text-center w-full">25 enero<br/>16:00 PM</div>
              <ChevronDown className="text-slate-400 w-8 h-8 flex-shrink-0" strokeWidth={1} />
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex h-24 shadow-sm rounded-xl overflow-hidden border border-pink-100">
            <div className="w-1/3 bg-[#F5E6E8] p-3 flex items-center justify-center text-center">
              <span className="font-bold text-slate-800 text-sm">MÉDICO</span>
            </div>
            <div className="w-2/3 bg-[#FCE4EC] p-3 flex items-center justify-between border-l border-slate-300/30">
              <div className="text-slate-800 text-lg text-center w-full">Garay, P.</div>
              <ChevronDown className="text-slate-400 w-8 h-8 flex-shrink-0" strokeWidth={1} />
            </div>
          </div>

          {/* Row 3 - Expanded */}
          <div className="flex shadow-sm rounded-xl overflow-hidden border border-pink-100">
            <div className="w-1/3 bg-[#F5E6E8] p-3 flex items-center justify-center text-center">
              <span className="font-bold text-slate-800 text-sm">CENTRO<br/>DE SALUD</span>
            </div>
            <div className="w-2/3 bg-[#FCE4EC] border-l border-slate-300/30 flex flex-col">
              <div className="p-3 flex items-center justify-between border-b border-slate-300/30 h-24">
                <div className="text-slate-800 text-lg text-center w-full">______</div>
                <ChevronDown className="text-slate-400 w-8 h-8 flex-shrink-0" strokeWidth={1} />
              </div>
              <div className="flex flex-col">
                <div className="py-3 text-center text-slate-800 border-b border-slate-300/30 text-lg">Milagros</div>
                <div className="py-3 text-center text-slate-800 border-b border-slate-300/30 text-lg">R Castilla</div>
                <div className="py-3 text-center text-slate-800 text-lg">Grau</div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 mt-2">
          <button 
            onClick={() => setCurrentView('confirm')}
            className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm text-lg"
          >
            CONFIRMAR ELECCIÓN
          </button>
        </div>
      </div>
    </div>
  );

  const ConfirmView = () => (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-md flex flex-col">
        <div className="flex items-center justify-between p-4">
          <button onClick={() => setCurrentView('results')} className="p-2 -ml-2 text-slate-700">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold text-slate-800">Vida Materna</h1>
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center overflow-hidden">
            <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=100&h=100&q=80" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="bg-[#F4A3B4] py-3 text-center">
          <h2 className="text-lg font-bold text-slate-800 uppercase">Confirmación de cita</h2>
        </div>

        <div className="w-full h-48 bg-pink-50 relative">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&h=400&q=80" alt="Doctor and patient" className="w-full h-full object-cover opacity-90" referrerPolicy="no-referrer" />
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-center font-bold text-slate-800 text-lg mb-6">Por favor, revisa los detalles de tu cita</h3>

          <div className="space-y-3 mb-8">
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm">
              Fecha y Hora: 25 de Enero - 16:00 PM
            </div>
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm">
              Centro de salud: Hospital Rebagliati
            </div>
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm">
              Tipo de cita: Control prenatal
            </div>
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm">
              Obstetra a cargo: Garay, P.
            </div>
          </div>

          <div className="space-y-4 mt-auto">
            <button 
              onClick={() => setCurrentView('success')}
              className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm text-lg"
            >
              CONFIRMAR CITA
            </button>
            <button 
              onClick={() => setCurrentView('schedule')}
              className="w-full border-2 border-[#F4A3B4] text-[#F4A3B4] font-bold rounded-xl py-4 px-4 text-lg"
            >
              REGRESAR Y CAMBIAR DATOS
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const SuccessView = () => (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-md flex flex-col">
        <div className="bg-[#F4A3B4] py-4 text-center mt-12">
          <h1 className="text-xl font-bold text-slate-800 uppercase">Cita Confirmada</h1>
        </div>

        <div className="flex flex-col items-center p-6 flex-1">
          <div className="w-16 h-16 bg-[#F4A3B4] rounded-full flex items-center justify-center mb-6 shadow-sm mt-4">
            <Check className="w-8 h-8 text-white" strokeWidth={3} />
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-8 text-center">Tu cita ha sido programada con éxito</h2>

          <div className="w-full space-y-3 mb-10">
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm border border-pink-100 shadow-sm">
              Fecha y Hora: 25 de Enero - 16:00 PM
            </div>
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm border border-pink-100 shadow-sm">
              Obstetra: Garay, P.
            </div>
            <div className="bg-[#FCE4EC] p-3 text-slate-800 font-medium text-sm border border-pink-100 shadow-sm">
              Ubicación: Hospital Rebagliati
            </div>
          </div>

          <div className="w-full space-y-4 mb-10">
            <button className="w-full border-2 border-[#F4A3B4] text-[#F4A3B4] font-bold rounded-xl py-4 px-4 flex items-center justify-center gap-2 text-lg">
              <ChevronLeft className="w-5 h-5" />
              ABRIR MAPA
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm text-lg">
              AÑADIR AL CALENDARIO
            </button>
            <button 
              onClick={() => setCurrentView('home')}
              className="w-full bg-[#F4A3B4] text-white font-bold rounded-xl py-4 px-4 shadow-sm text-lg"
            >
              VOLVER AL INICIO
            </button>
          </div>

          <div className="text-center text-slate-700 italic font-medium mb-8">
            <p>“Recuerda llegar 15 min antes”</p>
            <p>“Traer DNI y carnet”</p>
          </div>

          <div className="mt-auto flex flex-col items-center text-[#F4A3B4] pb-6">
            <div className="relative w-12 h-12 mb-1 flex items-center justify-center">
              <Heart className="w-10 h-10 absolute" strokeWidth={1.5} />
              <Baby className="w-5 h-5 absolute mt-1" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase">VidaMaterna</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {currentView === 'home' && <HomeView />}
      {currentView === 'schedule' && <ScheduleView />}
      {currentView === 'results' && <ResultsView />}
      {currentView === 'confirm' && <ConfirmView />}
      {currentView === 'success' && <SuccessView />}
    </>
  );
}
