import React, { useState, createContext, useContext } from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/utils"

// 1. Creamos el contexto para compartir datos entre las piezas del Select
const SelectContext = createContext({
  value: "",
  setValue: () => {},
  open: false,
  setOpen: () => {},
  onValueChange: () => {},
})

// 2. Componente Principal (Padre)
const Select = ({ children, onValueChange, defaultValue, value: controlledValue }) => {
  // Manejamos si el componente es controlado o no
  const [internalValue, setInternalValue] = useState(defaultValue || "")
  const [open, setOpen] = useState(false)

  const value = controlledValue !== undefined ? controlledValue : internalValue

  const setValue = (newValue) => {
    setInternalValue(newValue)
    if (onValueChange) {
      onValueChange(newValue)
    }
  }

  return (
    <SelectContext.Provider value={{ value, setValue, open, setOpen, onValueChange }}>
      <div className="relative w-full">{children}</div>
    </SelectContext.Provider>
  )
}

// 3. El Gatillo (Botón que abre el menú)
const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => {
  const { open, setOpen } = useContext(SelectContext)
  
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  )
})
SelectTrigger.displayName = "SelectTrigger"

// 4. El Contenedor de Opciones (El menú desplegable)
const SelectContent = React.forwardRef(({ className, children, position = "popper", ...props }, ref) => {
  const { open } = useContext(SelectContext)
  
  if (!open) return null

  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white text-slate-950 shadow-md animate-in fade-in-0 zoom-in-95 mt-1 w-full",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      )}
      {...props}
    >
      <div className="p-1 w-full">{children}</div>
    </div>
  )
})
SelectContent.displayName = "SelectContent"

// 5. Cada Opción individual
const SelectItem = React.forwardRef(({ className, children, value, ...props }, ref) => {
  const { setValue, setOpen, value: selectedValue } = useContext(SelectContext)
  
  const isSelected = value === selectedValue

  const handleSelect = (e) => {
    e.stopPropagation() // Evita que el evento burbujee
    setValue(value)
    setOpen(false)
  }

  return (
    <div
      ref={ref}
      onClick={handleSelect}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        isSelected && "bg-slate-100",
        className
      )}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Check className="h-4 w-4" />}
      </span>
      <span className="truncate">{children}</span>
    </div>
  )
})
SelectItem.displayName = "SelectItem"

// 6. El Texto que muestra el valor seleccionado
const SelectValue = React.forwardRef(({ className, placeholder, ...props }, ref) => {
  const { value } = useContext(SelectContext)
  // Aquí hay un truco: Como el "value" suele ser un ID (ej: "web"), 
  // pero queremos mostrar el texto (ej: "Diseño Web"), lo ideal es pasar el texto.
  // Pero para simplificar, si hay valor mostramos el valor, si no el placeholder.
  return (
    <span
      ref={ref}
      className={cn("block truncate", className)}
      {...props}
    >
      {value ? value : placeholder}
    </span>
  )
})
SelectValue.displayName = "SelectValue"

// 7. Componentes auxiliares (Etiqueta, Separador) para que no de error si faltan
const SelectLabel = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)} {...props} />
))
SelectLabel.displayName = "SelectLabel"

const SelectSeparator = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("-mx-1 my-1 h-px bg-slate-100", className)} {...props} />
))
SelectSeparator.displayName = "SelectSeparator"

const SelectGroup = ({ children }) => {
    return <>{children}</>
}

// 8. Exportación final limpia
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
}