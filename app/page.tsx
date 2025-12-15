import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import Intro from '@/components/sections/Intro';
import ServicesGrid from '@/components/sections/ServicesGrid';
import AlternatingFeatures from '@/components/sections/AlternatingFeatures';
import Testimonials from '@/components/sections/Testimonials';
import Gallery from '@/components/sections/Gallery';
import CTABlock from '@/components/sections/CTABlock';
import { placeholders } from '@/lib/placeholders';

export default function Home() {
  // Data - En producción, esto vendría de un CMS o base de datos
  const services = [
    {
      id: '1',
      title: 'Masaje Terapéutico',
      description: 'Alivia el dolor muscular, lumbar y en las piernas. Mejora la circulación y promueve el sueño reparador.',
      image: placeholders.services.injectables,
      href: '/servicios/masaje-terapeutico',
    },
    {
      id: '2',
      title: 'Masaje Prenatal',
      description: 'Diseñado especialmente para embarazadas. Alivia molestias del embarazo y promueve la relajación.',
      image: placeholders.services.faciales,
      href: '/servicios/masaje-prenatal',
    },
    {
      id: '3',
      title: 'Masaje Reductor',
      description: 'Reduce grasa localizada, mejora la celulitis y modela el cuerpo. Activa la circulación.',
      image: placeholders.services.corporal,
      href: '/servicios/masaje-reductor',
    },
    {
      id: '4',
      title: 'Depilación',
      description: 'Depilación profesional con técnicas suaves y productos de calidad.',
      image: placeholders.services.wellness,
      href: '/servicios/depilacion',
    },
    {
      id: '5',
      title: 'Limpieza Cutis',
      description: 'Limpieza facial profunda para una piel saludable y radiante.',
      image: placeholders.services.laser,
      href: '/servicios/limpieza-cutis',
    },
    {
      id: '6',
      title: 'Manicure & Pedicure',
      description: 'Cuidado completo de manos y pies con productos premium.',
      image: placeholders.services.skincare,
      href: '/servicios/manicure-pedicure',
    },
  ];

  const features = [
    {
      id: '1',
      eyebrow: 'TRATAMIENTO DESTACADO',
      title: 'Masaje Terapéutico para Embarazadas',
      description: 'Nuestro masaje prenatal está diseñado especialmente para brindarte bienestar durante el embarazo. Alivia el dolor muscular, mejora la circulación y promueve un sueño reparador. En un ambiente seguro y relajante.',
      image: placeholders.features.botox,
      href: '/servicios/masaje-prenatal',
    },
    {
      id: '2',
      eyebrow: 'EXPERIENCIA PREMIUM',
      title: 'Masaje Reductor',
      description: 'Técnica especializada que reduce la grasa localizada y mejora el aspecto de la celulitis. Activa el sistema circulatorio y estimula la producción de colágeno para modelar tu cuerpo de forma natural.',
      image: placeholders.features.hydrafacial,
      href: '/servicios/masaje-reductor',
    },
  ];

  const testimonials = [
    {
      id: '1',
      name: 'María González',
      treatment: 'Masaje Prenatal',
      quote: 'El masaje terapéutico para embarazadas fue increíble. Me ayudó mucho con el dolor de espalda y pude dormir mejor. El ambiente es muy relajante y el personal muy profesional.',
      rating: 5,
    },
    {
      id: '2',
      name: 'Carolina Martínez',
      treatment: 'Limpieza Cutis',
      quote: 'La limpieza cutis que me hicieron fue excelente. Mi piel quedó radiante y el servicio es impecable. Definitivamente volveré para más tratamientos.',
      rating: 5,
    },
    {
      id: '3',
      name: 'Andrea Silva',
      treatment: 'Masaje Reductor',
      quote: 'He probado varios tratamientos y todos son de excelente calidad. El masaje reductor me ayudó mucho y el ambiente del centro es muy acogedor. Recomiendo Natural Beauty 100%.',
      rating: 5,
    },
  ];

  const galleryImages = placeholders.gallery.map((src, index) => ({
    id: `${index + 1}`,
    src,
    alt: `Galería imagen ${index + 1}`,
  }));

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero
          headline="Natural Beauty"
          subheadline="Tratamientos de belleza personalizados para cuidar tu piel, tu cuerpo y tu bienestar. En un ambiente sereno y profesional en Las Condes."
          backgroundImage={placeholders.hero}
        />
        
        <Intro
          headline="Cuidamos tu Bienestar"
          body="En Natural Beauty, combinamos técnicas profesionales con un trato cálido y personalizado. Cada tratamiento está diseñado para realzar tu belleza natural y promover tu bienestar integral."
          signature="Natural Beauty Team"
        />
        
        <ServicesGrid
          headline="Tratamientos Diseñados Para Ti"
          services={services}
        />
        
        <AlternatingFeatures features={features} />
        
        <Testimonials
          headline="Lo Que Dicen Nuestros Clientes"
          testimonials={testimonials}
        />
        
        <Gallery
          headline="Resultados Que Hablan Por Sí Mismos"
          images={galleryImages}
        />
        
        <CTABlock
          headline="¿Lista Para Tu Transformación?"
          subheadline="Agenda tu consulta personalizada y descubre cómo podemos ayudarte a cuidar tu piel, tu cuerpo y tu bienestar."
        />
      </main>
      <Footer />
    </>
  );
}

