import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Ponte en contacto con ${personalInfo.name}`,
  openGraph: {
    title: `Contacto | ${personalInfo.name}`,
    description: `Envía un mensaje a ${personalInfo.name}`,
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16">

        <header className="mb-12">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            Contacto
          </h1>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            Si tienes un proyecto, una idea o simplemente quieres conectar,
            puedes escribirme por cualquiera de estos medios.
          </p>
        </header>

        <div className="space-y-4">

          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-gray-400 transition group"
          >
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-medium text-gray-900 group-hover:underline">
                {personalInfo.email}
              </p>
            </div>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-gray-400 transition group"
          >
            <div>
              <p className="text-sm text-gray-500">GitHub</p>
              <p className="text-lg font-medium text-gray-900 group-hover:underline">
                {personalInfo.github.replace('https://github.com/', '@')}
              </p>
            </div>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-gray-400 transition group"
          >
            <div>
              <p className="text-sm text-gray-500">LinkedIn</p>
              <p className="text-lg font-medium text-gray-900 group-hover:underline">
                Ver perfil
              </p>
            </div>
          </a>

        </div>

        <div className="mt-12 p-6 rounded-xl bg-gray-50 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Respuesta rápida
          </h2>
          <p className="mt-2 text-gray-600">
            Normalmente respondo en menos de 24 horas en días laborables.
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-block mt-4 px-5 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition"
          >
            Escribir mensaje
          </a>
        </div>

      </div>
    </div>
  );
}