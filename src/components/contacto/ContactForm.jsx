import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Send, Loader2 } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <ScrollReveal>
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
          <div className="w-16 h-16 bg-[#14532D]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send className="w-8 h-8 text-[#14532D]" />
          </div>
          <h3 className="font-playfair text-2xl text-[#1C1917] mb-4">
            ¡Mensaje enviado!
          </h3>
          <p className="text-[#1C1917]/70">
            Gracias por contactarnos. Te responderemos lo antes posible.
          </p>
        </div>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal>
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
        <h3 className="font-playfair text-2xl text-[#1C1917] mb-8">
          Envíanos un mensaje
        </h3>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#1C1917]/70">Nombre completo</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border-[#1C1917]/20 rounded-xl h-12 focus:border-[#14532D] focus:ring-[#14532D]"
                placeholder="Tu nombre"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#1C1917]/70">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="border-[#1C1917]/20 rounded-xl h-12 focus:border-[#14532D] focus:ring-[#14532D]"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#1C1917]/70">Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="border-[#1C1917]/20 rounded-xl h-12 focus:border-[#14532D] focus:ring-[#14532D]"
                placeholder="600 000 000"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-[#1C1917]/70">Me interesa</Label>
              <Select 
                value={formData.interest} 
                onValueChange={(value) => setFormData({...formData, interest: value})}
              >
                <SelectTrigger className="border-[#1C1917]/20 rounded-xl h-12">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tenis">Escuela de Tenis</SelectItem>
                  <SelectItem value="padel">Escuela de Pádel</SelectItem>
                  <SelectItem value="ambos">Ambas escuelas</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-[#1C1917]/70">Mensaje</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="border-[#1C1917]/20 rounded-xl min-h-[150px] focus:border-[#14532D] focus:ring-[#14532D]"
              placeholder="¿En qué podemos ayudarte?"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#14532D] hover:bg-[#14532D]/90 text-white h-14 rounded-xl text-base font-medium"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Enviando...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                Enviar mensaje
                <Send className="w-5 h-5 ml-2" />
              </div>
            )}
          </Button>
        </div>
      </form>
    </ScrollReveal>
  );
}