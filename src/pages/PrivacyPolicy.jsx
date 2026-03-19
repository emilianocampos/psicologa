import React, { useEffect } from 'react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container mx-auto px-6 max-w-4xl py-24 min-h-[70vh]">
      <h1 className="text-4xl font-bold text-slate-800 mb-8 tracking-tight">Política de Privacidad</h1>
      
      <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
        <p className="text-lg leading-relaxed">
          En el consultorio de Dr. Martín Alvarez, la confidencialidad y la privacidad de nuestros pacientes son de suma importancia. Esta Política de Privacidad describe cómo recopilamos, utilizamos y protegemos su información personal.
        </p>

        <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">1. Recopilación de Información</h2>
        <p>
          Recopilamos información personal cuando usted se comunica con nosotros para agendar una sesión o realizar una consulta a través de nuestro formulario web o WhatsApp. Esto puede incluir, entre otros:
        </p>
        <ul className="list-disc pl-6 space-y-2 marker:text-primary-500">
          <li>Nombre y apellido</li>
          <li>Dirección de correo electrónico</li>
          <li>Número de teléfono</li>
          <li>Motivo de la consulta (opcional)</li>
        </ul>

        <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">2. Uso de la Información</h2>
        <p>
          La información recopilada se utiliza exclusivamente para:
        </p>
        <ul className="list-disc pl-6 space-y-2 marker:text-primary-500">
          <li>Responder a sus consultas y proporcionarle la información solicitada.</li>
          <li>Agendar y administrar sus sesiones terapéuticas.</li>
          <li>Enviarle recordatorios de citas o información relevante sobre su tratamiento.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">3. Confidencialidad y Secreto Profesional</h2>
        <p>
          Toda la información compartida durante las sesiones terapéuticas está estrictamente protegida por el <strong>secreto profesional</strong>, regulado por la Ley de Ejercicio Profesional de la Psicología. Sus datos clínicos y personales no serán compartidos con terceros bajo ninguna circunstancia, excepto en los casos en que la ley lo exija o cuando exista un riesgo inminente para su vida o la de terceros.
        </p>

        <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">4. Seguridad de los Datos</h2>
        <p>
          Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal contra el acceso, alteración, divulgación o destrucción no autorizados. Sin embargo, tenga en cuenta que ninguna transmisión por Internet es 100% segura.
        </p>

        <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">5. Contacto</h2>
        <p>
          Si tiene alguna pregunta sobre nuestra Política de Privacidad o el tratamiento de sus datos, no dude en contactarnos a través de nuestro correo electrónico: <a href="mailto:contacto@drmartinalvarez.com" className="text-primary-600 hover:underline">contacto@drmartinalvarez.com</a>.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
