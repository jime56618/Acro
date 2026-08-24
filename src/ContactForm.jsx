import { useEffect, useRef, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';
const ZOHO_BOOKING_URL = import.meta.env.VITE_ZOHO_BOOKING_URL || '#';
const PRIVACY_POLICY_URL = import.meta.env.VITE_PRIVACY_POLICY_URL || '#';

const CIUDADES = ['Campeche', 'Quintaroo', 'Tabasco', 'Yucatan', 'Otro'];
const GRADOS_ESTUDIO = [
  'Secundaria',
  'Preparatoria',
  'Técnico',
  'Licenciatura',
  'Maestría',
  'Doctorado',
];

const INITIAL_FORM = {
  nombre: '',
  telefono: '',
  correo: '',
  edad: '',
  lugar_residencia: '',
  grado_estudios: '',
  experiencia_ventas_comisiones: '',
  acepta_privacidad: false,
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const recaptchaRef = useRef(null);
  const recaptchaWidgetId = useRef(null);
  const recaptchaResponse = useRef(null);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || result) return;

    const renderRecaptcha = () => {
      if (!recaptchaRef.current || recaptchaWidgetId.current !== null) return;

      recaptchaWidgetId.current = window.grecaptcha.render(recaptchaRef.current, {
        sitekey: RECAPTCHA_SITE_KEY,
        theme: 'light',
        callback: (response) => {
          recaptchaResponse.current = response;
          setErrors((prev) => ({ ...prev, captcha: '' }));
        },
        'expired-callback': () => {
          recaptchaResponse.current = null;
        },
      });
    };

    window.onloadRecaptchaAcro = renderRecaptcha;

    if (window.grecaptcha?.render) {
      renderRecaptcha();
      return;
    }

    const existing = document.getElementById('recaptcha-acro-script');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'recaptcha-acro-script';
      script.src = 'https://www.google.com/recaptcha/api.js?onload=onloadRecaptchaAcro&render=explicit';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    return () => {
      delete window.onloadRecaptchaAcro;
    };
  }, [result]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'telefono') {
      nextValue = value.replace(/[^0-9]/g, '');
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateClient = () => {
    const nextErrors = {};

    if (!formData.nombre.trim()) nextErrors.nombre = 'El nombre es obligatorio.';
    if (!formData.telefono.trim()) nextErrors.telefono = 'El teléfono es obligatorio.';
    else if (!/^[0-9]+$/.test(formData.telefono)) nextErrors.telefono = 'Solo se permiten números.';
    if (!formData.correo.trim()) nextErrors.correo = 'El correo es obligatorio.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      nextErrors.correo = 'El correo debe tener un formato válido.';
    }
    if (!formData.edad) nextErrors.edad = 'La edad es obligatoria.';
    if (!formData.lugar_residencia) nextErrors.lugar_residencia = 'Selecciona tu lugar de residencia.';
    if (!formData.grado_estudios) nextErrors.grado_estudios = 'Selecciona tu grado de estudios.';
    if (!formData.experiencia_ventas_comisiones) {
      nextErrors.experiencia_ventas_comisiones = 'Selecciona una opción.';
    }
    if (!formData.acepta_privacidad) {
      nextErrors.privacidad = 'Debes aceptar los términos de privacidad.';
    }
    if (RECAPTCHA_SITE_KEY && !recaptchaResponse.current) {
      nextErrors.captcha = 'Por favor, completa el captcha.';
    }
    if (!API_URL) {
      nextErrors.general = 'Falta configurar VITE_API_URL en el entorno del sitio.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateClient()) return;

    setSubmitting(true);
    setErrors({});

    try {
      const response = await fetch(`${API_URL}/api/acro/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          telefono: formData.telefono.trim(),
          correo: formData.correo.trim(),
          edad: Number(formData.edad),
          lugar_residencia: formData.lugar_residencia,
          grado_estudios: formData.grado_estudios,
          experiencia_ventas_comisiones: formData.experiencia_ventas_comisiones,
          acepta_privacidad: formData.acepta_privacidad,
          recaptcha_response: recaptchaResponse.current,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors?.correo) {
          setErrors({ correo: Array.isArray(data.errors.correo) ? data.errors.correo[0] : data.errors.correo });
        } else if (data.errors?.telefono) {
          setErrors({ telefono: Array.isArray(data.errors.telefono) ? data.errors.telefono[0] : data.errors.telefono });
        } else {
          setErrors({
            general: data.message || 'No se pudo enviar el formulario. Intenta de nuevo.',
          });
        }
        return;
      }

      setResult({
        cumple_criterios: Boolean(data.cumple_criterios),
        zoho_url: data.zoho_url || ZOHO_BOOKING_URL,
      });
    } catch {
      setErrors({ general: 'Hubo un error de conexión. Por favor, intenta más tarde.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.cumple_criterios) {
    return (
      <div className="contact-success">
        <div className="contact-success-icon">✓</div>
        <h3>¡Perfecto!</h3>
        <p>Ahora puedes agendar tu llamada con nuestro equipo.</p>
        <a
          href={result.zoho_url}
          target="_blank"
          rel="noreferrer"
          className="btn contact-btn contact-btn-zoho"
        >
          Agendar mi llamada
        </a>
      </div>
    );
  }

  if (result) {
    return (
      <div className="contact-success">
        <div className="contact-success-icon">✓</div>
        <h3>Gracias por tu interés</h3>
        <p>Nos pondremos en contacto contigo muy pronto.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {errors.general && <p className="form-error-banner">{errors.general}</p>}

      <div className="contact-form-grid">
        <div className="form-group">
          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            type="text"
            name="nombre"
            placeholder="Ej. Juan García"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          {errors.nombre && <small className="form-error">{errors.nombre}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            type="tel"
            name="telefono"
            placeholder="10 dígitos"
            value={formData.telefono}
            onChange={handleChange}
            required
          />
          {errors.telefono && <small className="form-error">{errors.telefono}</small>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="correo">Correo electrónico</label>
        <input
          id="correo"
          type="email"
          name="correo"
          placeholder="correo@ejemplo.com"
          value={formData.correo}
          onChange={handleChange}
          required
        />
        {errors.correo && <small className="form-error">{errors.correo}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="edad">Edad</label>
        <input
          id="edad"
          type="number"
          name="edad"
          min="18"
          max="80"
          placeholder="Ej. 32"
          value={formData.edad}
          onChange={handleChange}
          required
        />
        {errors.edad && <small className="form-error">{errors.edad}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="lugar_residencia">Lugar de residencia</label>
        <select
          id="lugar_residencia"
          name="lugar_residencia"
          value={formData.lugar_residencia}
          onChange={handleChange}
          required
        >
          <option value="">Selecciona tu lugar de residencia</option>
          {CIUDADES.map((ciudad) => (
            <option key={ciudad} value={ciudad}>{ciudad}</option>
          ))}
        </select>
        {errors.lugar_residencia && <small className="form-error">{errors.lugar_residencia}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="grado_estudios">Grado de estudios</label>
        <select
          id="grado_estudios"
          name="grado_estudios"
          value={formData.grado_estudios}
          onChange={handleChange}
          required
        >
          <option value="">Selecciona tu grado de estudios</option>
          {GRADOS_ESTUDIO.map((grado) => (
            <option key={grado} value={grado}>{grado}</option>
          ))}
        </select>
        {errors.grado_estudios && <small className="form-error">{errors.grado_estudios}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="experiencia_ventas_comisiones">¿Tienes experiencia en ventas por comisiones?</label>
        <select
          id="experiencia_ventas_comisiones"
          name="experiencia_ventas_comisiones"
          value={formData.experiencia_ventas_comisiones}
          onChange={handleChange}
          required
        >
          <option value="">Selecciona una opción</option>
          <option value="Sí">Sí</option>
          <option value="No">No</option>
        </select>
        {errors.experiencia_ventas_comisiones && (
          <small className="form-error">{errors.experiencia_ventas_comisiones}</small>
        )}
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="acepta_privacidad"
            checked={formData.acepta_privacidad}
            onChange={handleChange}
          />
          <span>
            Acepto los{' '}
            <a href={PRIVACY_POLICY_URL} target="_blank" rel="noreferrer">
              términos de privacidad
            </a>
          </span>
        </label>
        {errors.privacidad && <small className="form-error">{errors.privacidad}</small>}
      </div>

      {RECAPTCHA_SITE_KEY && (
        <div className="form-group recaptcha-wrap">
          <div ref={recaptchaRef} />
          {errors.captcha && <small className="form-error">{errors.captcha}</small>}
        </div>
      )}

      <button type="submit" className="btn contact-btn" disabled={submitting}>
        {submitting ? 'Enviando...' : 'Enviar'}
      </button>
    </form>
  );
}
