import Link from 'next/link';
import Button from '@/components/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-off-white px-4">
      <div className="text-center max-w-md">
        <h1 className="font-heading text-6xl md:text-8xl text-charcoal mb-4">404</h1>
        <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-6">
          Página no encontrada
        </h2>
        <p className="text-charcoal/70 mb-8 leading-relaxed">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" href="/">
            Volver al Inicio
          </Button>
          <Button variant="secondary" href="/contacto">
            Contacto
          </Button>
        </div>
      </div>
    </div>
  );
}

