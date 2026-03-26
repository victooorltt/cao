import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ArrowRight, X, User, Phone, Loader2, Mail, MessageSquare } from 'lucide-react' // Importamos nuevos iconos
import { supabase } from '../supabaseClient'

// --- ICONOS PERSONALIZADOS (Los mismos de antes) ---
const IconoTenis = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={800}
    height={800}
    fill="#fffffff"
    stroke="#fffffff"
    className="icon"
    viewBox="0 0 1024 1024"
    {...props}
  >
    <path
      fill="#fff"
      d="M882 576.4c136.2-136.2 152.4-340.7 36.3-456.9C802.1 3.4 597.5 19.6 461.4 155.8 380.6 236.6 342 341.5 348.3 437.7c7.1 108.8-29.5 216-106.6 293.1l-184 184c-17.9 17.9-17.9 47.3 0 65.3 17.9 17.9 47.3 17.9 65.3 0l184-184c77.1-77.1 184.2-113.7 293-106.6 96.3 6.3 201.2-32.3 282-113.1z"
    />
    <path
      fill="#fff0000"
      d="M90.3 1008.5c-16.4 0-31.7-6.3-43.2-17.9-11.5-11.5-17.9-26.9-17.9-43.2 0-16.4 6.3-31.7 17.9-43.2l184-184c36.4-36.4 63.7-79.8 81.4-129.1 17.3-48.3 24.3-99.6 20.9-152.4-3.3-50.3 5.3-103.3 24.9-153.2 20.4-52.1 51.6-99.3 92.6-140.3 68.4-68.4 155.5-110 245.4-117.1 44-3.5 86.3 1.5 125.7 14.7 41 13.8 77 36.1 107.1 66.1 30 30 52.3 66.1 66.1 107.1 13.3 39.4 18.2 81.7 14.7 125.7-7.1 89.8-48.7 177-117.1 245.4-41 41-88.2 72.1-140.3 92.6-49.9 19.6-102.9 28.2-153.2 24.9-53-3.6-104.3 3.4-152.6 20.7-49.3 17.6-92.7 45-129.1 81.4l-184 184c-11.6 11.5-26.9 17.8-43.3 17.8zM723.3 57c-8.2 0-16.4.3-24.8 1-82.7 6.5-163.2 45-226.5 108.4-38.1 38.1-66.9 81.8-85.9 130.1-18 45.8-25.9 94.3-22.9 140.3 3.7 56.9-3.9 112.2-22.6 164.5-19.1 53.5-48.9 100.7-88.4 140.2l-184 184c-5.8 5.8-9.1 13.7-9.1 22 0 8.4 3.2 16.2 9.1 22s13.7 9.1 22 9.1c8.4 0 16.2-3.2 22-9.1l184-184c39.5-39.5 86.7-69.3 140.2-88.4 52.2-18.7 107.6-26.3 164.5-22.6 45.9 3 94.5-4.9 140.3-22.9 48.3-18.9 92-47.8 130.1-85.9l10.6 10.6-10.6-10.6c63.3-63.3 101.8-143.8 108.4-226.5 6.5-81.8-19.1-156.1-72.1-209.1C860 82.5 795.3 57 723.3 57z"
    />
    <path
      fill="#ffffffff"
      d="M495.186 189.603a249.6 292.6 45.001 1 0 352.982 352.994 249.6 292.6 45.001 1 0-352.982-352.994Z"
    />
    <path
      fill="#fff0000"
      d="M628.4 653c-29 0-57-4.5-83.5-13.4-34.8-11.7-65.3-30.6-90.8-56-25.5-25.5-44.3-56-56-90.8-11.2-33.4-15.4-69.2-12.5-106.4 6-76 41.2-149.6 99-207.4C542.4 121.2 616 86.1 692 80c37.2-3 73 1.2 106.4 12.5 34.8 11.7 65.3 30.6 90.8 56 25.5 25.5 44.3 56 56 90.8 11.2 33.4 15.4 69.2 12.5 106.4-6 76-41.2 149.6-99 207.4-57.8 57.8-131.4 92.9-207.4 99-7.6.6-15.3.9-22.9.9zM715 109.1c-6.8 0-13.7.3-20.6.8-68.9 5.5-135.8 37.5-188.6 90.3-52.7 52.8-84.8 119.7-90.2 188.6-5.4 68 15.9 129.6 59.8 173.6 91.5 91.5 253.9 77.8 362.1-30.4 52.7-52.7 84.8-119.7 90.3-188.6 5.4-68-15.9-129.6-59.8-173.6-39.5-39.5-93.3-60.7-153-60.7z"
    />
    <path fill="#ffffffff" d="m392.1 568 78.1 77.4-107.6 30.4z" />
    <path
      fill="#fff0000"
      d="M362.6 685.8c-2.6 0-5.1-1-7-2.9-2.6-2.5-3.6-6.3-2.6-9.7l29.5-107.9c.9-3.4 3.6-6.1 7.1-7 3.4-.9 7.1.1 9.6 2.6l78.1 77.4c2.5 2.5 3.5 6.2 2.6 9.6-.9 3.4-3.5 6.2-7 7.1l-107.6 30.4c-.9.3-1.8.4-2.7.4zm34.6-98.7-20.3 74.2 74.1-21-53.8-53.2zm9.6-108.4c-1.7 0-3.4-.4-4.9-1.3-4.8-2.7-6.5-8.8-3.8-13.6L597.3 111c2.7-4.8 8.8-6.5 13.6-3.8 4.8 2.7 6.5 8.8 3.8 13.6L415.5 473.6c-1.8 3.2-5.2 5.1-8.7 5.1zm47.5 86.5c-1.7 0-3.4-.4-4.9-1.3-4.8-2.7-6.5-8.8-3.8-13.6l259.1-459c2.7-4.8 8.8-6.5 13.6-3.8 4.8 2.7 6.5 8.8 3.8 13.6L463 560.1c-1.8 3.2-5.2 5.1-8.7 5.1zm61.1 45c-1.7 0-3.4-.4-5-1.3-4.8-2.8-6.4-8.9-3.6-13.7l213.5-369.1c2.8-4.8 8.9-6.4 13.7-3.6 4.8 2.8 6.4 8.9 3.6 13.7L524 605.2c-1.8 3.2-5.2 5-8.6 5z"
    />
    <path
      fill="#fff0000"
      d="M761.9 323.7c-1.4 0-2.8-.3-4.2-.9L491 198.7c-5-2.3-7.2-8.3-4.8-13.3 2.3-5 8.3-7.2 13.3-4.8l266.7 124.1c5 2.3 7.2 8.3 4.8 13.3-1.7 3.6-5.3 5.7-9.1 5.7zm-54.4 54.4c-1.5 0-3.1-.3-4.5-1.1L449.4 248.6c-4.9-2.5-6.9-8.5-4.4-13.4s8.5-6.9 13.4-4.4l253.7 128.4c4.9 2.5 6.9 8.5 4.4 13.4-1.8 3.5-5.3 5.5-9 5.5zm-124.2 8.7c-1.4 0-2.9-.3-4.3-1l-161.8-76.4c-5-2.4-7.1-8.3-4.8-13.3 2.4-5 8.3-7.1 13.3-4.8l161.8 76.4c5 2.4 7.1 8.3 4.8 13.3-1.7 3.6-5.3 5.8-9 5.8zm-64.9 64.8c-1.7 0-3.4-.4-4.9-1.3L397 383.9c-4.8-2.7-6.5-8.8-3.7-13.6 2.7-4.8 8.8-6.5 13.6-3.7L523.3 433c4.8 2.7 6.5 8.8 3.7 13.6-1.8 3.2-5.1 5-8.6 5z"
    />
    <path
      fill="#ffffffff"
      d="M534.9 856.5a87.2 87.2 0 1 0 174.4 0 87.2 87.2 0 1 0-174.4 0Z"
    />
    <path
      fill="#fff0000"
      d="M622.1 953.6c-26 0-50.4-10.1-68.7-28.5-18.4-18.4-28.5-42.8-28.5-68.7s10.1-50.4 28.5-68.7 42.8-28.5 68.7-28.5 50.4 10.1 68.7 28.5c18.4 18.4 28.5 42.8 28.5 68.7s-10.1 50.4-28.5 68.7c-18.3 18.4-42.7 28.5-68.7 28.5zm0-174.3c-20.6 0-40 8-54.6 22.6-14.6 14.6-22.6 34-22.6 54.6s8 40 22.6 54.6c14.6 14.6 34 22.6 54.6 22.6s40-8 54.6-22.6c14.6-14.6 22.6-34 22.6-54.6s-8-40-22.6-54.6c-14.6-14.6-33.9-22.6-54.6-22.6z"
    />
    <path
      fill="#fff"
      d="M606.7 853.7c-34 34-12.2 98.4-46.2 64.4s-34-89.2 0-123.3c34-34 89.2-34 123.3 0 34 34.1-43 24.9-77.1 58.9z"
    />
    <path
      fill="#fff0000"
      d="M575.1 937.8c-7.9 0-15.3-6.2-21.6-12.6-18.4-18.4-28.5-42.8-28.5-68.7s10.1-50.4 28.5-68.7 42.8-28.5 68.7-28.5 50.4 10.1 68.7 28.5c6 6 13.6 15.1 10.9 25.7-3.2 12.9-18.4 17.5-37.5 23.3-16.8 5.1-37.8 11.4-50.4 24-13.3 13.3-16.7 32.4-19.5 47.8-2.5 14.1-4.6 25.2-14.8 28.4-1.6.5-3.1.8-4.5.8zm47-158.5c-20.6 0-40 8-54.6 22.6-14.6 14.6-22.6 34-22.6 54.6s8 40 22.6 54.6c2.1 2.1 3.7 3.5 4.9 4.5.8-3 1.5-7.2 2.1-10.5 2.9-16.2 7.4-40.7 25-58.4 16.2-16.2 39.8-23.3 58.8-29 8.2-2.5 20.4-6.2 23.6-9-.5-1-1.8-3.2-5.3-6.7-14.5-14.7-33.8-22.7-54.5-22.7z"
    />
  </svg>
)

// Pala de Pádel Mira si lo vas a cambiar!!
const IconoPadel = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    width={800}
    height={800}
    fill="#ffffffff"
    stroke="#ffffffff"
    style={{
      fillRule: "evenodd",
      clipRule: "evenodd",
      strokeLinejoin: "round",
      strokeMiterlimit: 2,
    }}
    viewBox="0 0 32 32"
    {...props}
  >
    <path
      d="M302 168.786c-.619-.534-2.346-2.038-3.684-3.356-.263-.258-1.038-1.027-1.16-1.142A9.97 9.97 0 0 1 294 157c0-5.519 4.481-10 10-10s10 4.481 10 10a9.958 9.958 0 0 1-2.479 6.587c-.284.325-1.344 1.416-1.514 1.591-1.359 1.391-3.335 3.075-4.007 3.64V174a1 1 0 0 1-1 1h-2a.997.997 0 0 1-1-1v-5.214Z"
      style={{
        fill: "#00000090e0ef",
      }}
      transform="rotate(-30 -111.343 629.71)"
    />
    <circle
      cx={316}
      cy={150}
      r={2}
      style={{
        fill: "#00000090e0ef",
      }}
      transform="translate(-289 -145)"
    />
    <path
      d="m303.523 168.763 2.379 4.12a2.003 2.003 0 0 0 2.732.732l1.732-1a2 2 0 0 0 .732-2.732l-2.359-4.087c.384-1.08 1.099-3.157 1.521-4.81.061-.241.442-1.753.528-2.187a10.953 10.953 0 0 0-1.262-7.639c-3.035-5.257-9.768-7.062-15.026-4.026-5.258 3.036-7.062 9.769-4.026 15.026a10.97 10.97 0 0 0 7.014 5.208c.161.038 1.202.312 1.553.403 1.57.408 3.456.792 4.482.992Zm3.843-1.344 2 3.464-1.732 1-2-3.464 1.732-1Zm.763-6.215c-.467 1.653-1.124 3.509-1.4 4.273l-2.424 1.4a87.192 87.192 0 0 1-4.369-.942l8.193-4.731Zm.678-2.7-11.614 6.705a8.961 8.961 0 0 1-4.987-4.049c-2.484-4.301-1.008-9.81 3.294-12.294s9.811-1.007 12.294 3.294a8.969 8.969 0 0 1 1.033 6.25l-.02.094ZM315 145.66a3.001 3.001 0 0 0 0 6 3.001 3.001 0 0 0 0-6Zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
      style={{
        fill: "#000",
      }}
      transform="translate(-288 -143.66)"
    />
  </svg>
)


const tabs = [
  { id: 'Tenis', label: 'Tenis', icon: IconoTenis },
  { id: 'Pádel', label: 'Pádel', icon: IconoPadel },
];

const ordenDias = { "Lunes": 1, "Martes": 2, "Miércoles": 3, "Jueves": 4, "Viernes": 5, "Sábado": 6, "Domingo": 7 }

export default function ReservasClub() {
  const [activeTab, setActiveTab] = useState('Tenis')
  const [clases, setClases] = useState([])
  const [cargando, setCargando] = useState(true)

  // --- ESTADOS PARA EL MODAL ---
  const [claseSeleccionada, setClaseSeleccionada] = useState(null) // Si no es null, el modal está abierto
  const [formData, setFormData] = useState({ nombre: '', telefono: '', email: '', comentarios: '' })
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    fetchClases()
  }, [])

  const fetchClases = async () => {
    try {
      setCargando(true)
      let { data, error } = await supabase
        .from('clases')
        .select('*')
        .is('alumno', null) 

      if (error) throw error

      const clasesOrdenadas = data.sort((a, b) => {
        const pesoDiaA = ordenDias[a.Día] || 99 
        const pesoDiaB = ordenDias[b.Día] || 99
        if (pesoDiaA === pesoDiaB) return a.hora.localeCompare(b.hora)
        return pesoDiaA - pesoDiaB
      })
      setClases(clasesOrdenadas)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setCargando(false)
    }
  }

  // 1. Abrir el modal
  const abrirModalReserva = (clase) => {
    setClaseSeleccionada(clase)
    setFormData({ nombre: '', telefono: '', email: '', comentarios: '' }) // Resetear formulario
  }

  // 2. Confirmar y enviar a Supabase
  const confirmarReserva = async (e) => {
    e.preventDefault()
    if (!formData.nombre || !formData.telefono || !formData.email) return
    
    setEnviando(true)
    try {
      // Guardamos Nombre y Teléfono (formato: "Victor - 600123456")
      const { error } = await supabase
        .from('clases')
        .update({ 
            // ✨ CAMBIO: Ahora guardamos cada dato en su columna limpia
            alumno: formData.nombre,    // Nombre en la columna 'alumno'
            telefono: formData.telefono, // Teléfono en su columna
            email: formData.email,        // Email en su columna
            comentarios: formData.comentarios // Comentarios en su columna
        })
        .eq('id', claseSeleccionada.id)

      if (error) throw error

      // Éxito
      fetchClases() // Recargar lista
      setClaseSeleccionada(null) // Cerrar modal
      alert("¡Reserva confirmada correctamente!") // Este alert sí es aceptable como feedback final, o puedes usar un toast

    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setEnviando(false)
    }
  }

  const clasesFiltradas = clases.filter(c => c.Deporte && c.Deporte.trim() === activeTab)
  let ultimoDiaRenderizado = null

  return (
    <section className="min-h-screen bg-stone-50 font-sans" style={{ paddingTop: '120px' }}>
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 bg-black w-full min-h-[120px] flex flex-col items-center justify-center py-8 px-4 rounded-2xl shadow-lg"
        >
          <span className="text-[#09f] text-xs font-bold tracking-[0.3em] uppercase">
            Escuela del centro asturiano de oviedo
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-stone-50 mt-4">
            Reserva tu <span className="italic font-semibold">Plaza</span>
          </h2>
        </motion.div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        

        {/* TABS */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white p-1 rounded-full shadow-sm border border-stone-200">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); ultimoDiaRenderizado = null }}
                  className={`flex items-center gap-2 px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive ? 'bg-stone-900 text-white shadow-md' : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* LISTA DE RESERVAS */}
        {cargando ? (
          <div className="text-center py-20 opacity-50 flex flex-col items-center">
             <Clock className="animate-spin mb-4 text-[#C9A962]"/> Cargando disponibilidad...
          </div>
        ) : (
          <div className="space-y-6 pb-20">
            <AnimatePresence mode='wait'>
              {clasesFiltradas.length === 0 ? (
                <motion.div
                  key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-center py-20 bg-white rounded-2xl border border-dashed border-stone-300"
                >
                  <div className="mx-auto w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                    {activeTab === 'Tenis' ? <IconoTenis className="text-stone-400 w-8 h-8"/> : <IconoPadel className="text-stone-400 w-8 h-8"/>}
                  </div>
                  <p className="text-stone-500 text-lg">No hay plazas de {activeTab} disponibles.</p>
                </motion.div>
              ) : (
                clasesFiltradas.map((clase, index) => {
                  const esNuevoDia = clase.Día !== ultimoDiaRenderizado
                  if (esNuevoDia) ultimoDiaRenderizado = clase.Día

                  return (
                    <motion.div
                      key={clase.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {esNuevoDia && (
                        <div className="flex items-center gap-4 mt-8 mb-4">
                          <div className="h-px bg-stone-300 flex-1"></div>
                          <span className="text-stone-400 font-serif italic text-lg pr-2">{clase.Día}</span>
                        </div>
                      )}

                      <div className="group relative bg-white rounded-xl p-6 border border-stone-100 shadow-sm hover:shadow-xl hover:border-[#C9A962]/30 transition-all duration-300 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-5 w-full sm:w-auto">
                          <div className="bg-stone-50 p-4 rounded-lg group-hover:bg-[#C9A962]/10 transition-colors">
                            <Clock className="w-6 h-6 text-stone-400 group-hover:text-[#C9A962]" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-light text-stone-800">{clase.hora.slice(0, 5)}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                                clase.Nivel === 'Avanzado' ? 'border-red-200 text-red-700 bg-red-50' :
                                clase.Nivel === 'Intermedio' ? 'border-yellow-200 text-yellow-700 bg-yellow-50' :
                                'border-green-200 text-green-700 bg-green-50'
                              }`}>
                                {clase.Nivel.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          // CAMBIO: Ahora abre el modal en lugar de reservar directo
                          onClick={() => abrirModalReserva(clase)}
                          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-stone-900 text-white text-sm tracking-wide hover:bg-[#C9A962] transition-colors rounded-lg group/btn"
                        >
                          Reservar
                          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform"/>
                        </button>
                      </div>
                    </motion.div>
                  )
                })
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* --- MODAL DE RESERVA --- */}
      <AnimatePresence>
        {claseSeleccionada && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Fondo oscuro (Backdrop) */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setClaseSeleccionada(null)}
              className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
            />

            {/* Ventana Modal */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              {/* Encabezado del Modal */}
              <div className="bg-stone-900 p-6 text-white flex justify-between items-start">
                <div>
                  <p className="text-[#09f] text-xs font-bold tracking-wider uppercase mb-1">Confirmar Reserva</p>
                  <h3 className="text-2xl font-light">
                    {claseSeleccionada.Día} <span className="text-white">a las</span> {claseSeleccionada.hora.slice(0, 5)}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-stone-300 text-sm">
                    {activeTab === 'Tenis' ? <IconoTenis className="w-4 h-4"/> : <IconoPadel className="w-4 h-4"/>}
                    {claseSeleccionada.Deporte} - {claseSeleccionada.Nivel}
                  </div>
                </div>
                <button onClick={() => setClaseSeleccionada(null)} className="text-stone-400 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              {/* Formulario */}
              <form onSubmit={confirmarReserva} className="p-6 space-y-4">
                {/* 1. CAMPO NOMBRE */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-600 ml-1">Nombre Completo</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
                    <input 
                      type="text" 
                      required
                      placeholder="Ej. Victor García"
                      value={formData.nombre}
                      onChange={e => setFormData({...formData, nombre: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#C9A962] focus:ring-1 focus:ring-[#C9A962] transition-all"
                    />
                  </div>
                </div>

                {/* 2. ✨ CAMPO EMAIL (NUEVO) */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-600 ml-1">Correo Electrónico</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
                    <input 
                      type="email" 
                      required
                      placeholder="ejemplo@gmail.com"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#C9A962] focus:ring-1 focus:ring-[#C9A962] transition-all"
                    />
                  </div>
                </div>

                {/* 3. CAMPO TELÉFONO */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-600 ml-1">Teléfono de contacto</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
                    <input 
                      type="tel" 
                      required
                      placeholder="Ej. 600 000 000"
                      value={formData.telefono}
                      onChange={e => setFormData({...formData, telefono: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#C9A962] focus:ring-1 focus:ring-[#C9A962] transition-all"
                    />
                  </div>
                </div>

                  {/* CAMPO COMENTARIOS */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-600 ml-1">Comentarios (Opcional)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-4 text-stone-400 w-5 h-5" />
                      <textarea 
                        rows={3}
                        placeholder="Ej. Es mi primera clase / Necesito raqueta..."
                        value={formData.comentarios}
                        onChange={e => setFormData({...formData, comentarios: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#C9A962] focus:ring-1 focus:ring-[#C9A962] transition-all resize-none"
                      />
                    </div>
                  </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setClaseSeleccionada(null)}
                    className="flex-1 py-3 px-4 bg-stone-100 text-stone-600 rounded-xl font-medium hover:bg-stone-200 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    disabled={enviando}
                    className="flex-1 py-3 px-4 bg-[#C9A962] text-white rounded-xl font-medium hover:bg-[#b89952] transition-colors flex items-center justify-center gap-2"
                  >
                    {enviando ? <Loader2 className="animate-spin w-5 h-5"/> : 'Confirmar'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}