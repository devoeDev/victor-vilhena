import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  MapPin,
  Mail,
  MonitorSmartphone,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

const SUBJECT_OPTIONS = [
  'Agendamento de Consulta',
  'Convite para Palestra / Aula',
  'Banca Acadêmica / Pesquisa',
  'Imprensa / Entrevista',
  'Outros Assuntos',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  subject: SUBJECT_OPTIONS[0],
  message: '',
  consent: false,
};

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const buildFormattedMessage = () => {
    return [
      `Olá! Mensagem enviada pelo site do ${SITE_CONFIG.brandName}:`,
      ``,
      `*Assunto:* ${form.subject}`,
      `*Nome:* ${form.name}`,
      `*E-mail:* ${form.email}`,
      form.phone ? `*Telefone/WhatsApp:* ${form.phone}` : null,
      `*Mensagem:* ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`[Site] ${form.subject} — ${form.name}`);
    const body = encodeURIComponent(
      `Nome: ${form.name}\nE-mail: ${form.email}\nTelefone: ${form.phone || 'Não informado'}\nAssunto: ${form.subject}\n\nMensagem:\n${form.message}`
    );
    return `mailto:${SITE_CONFIG.contact.academicEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage('Por favor, preencha nome, e-mail e mensagem.');
      return;
    }

    if (!form.consent) {
      setErrorMessage('Confirme a ciência sobre o caráter informativo deste canal antes de enviar.');
      return;
    }

    const endpoint = SITE_CONFIG.contactForm.endpoint.trim();

    // Se houver endpoint configurado (Formspree ou API própria), envia via POST JSON
    if (endpoint) {
      try {
        setStatus('submitting');
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            subject: form.subject,
            message: form.message,
          }),
        });

        if (!res.ok) {
          throw new Error('Não foi possível enviar no momento.');
        }

        setStatus('sent');
      } catch {
        setStatus('error');
        setErrorMessage(
          'Ocorreu um erro ao enviar pelo servidor. Você pode encaminhar a mensagem diretamente pelo WhatsApp ou e-mail abaixo.'
        );
      }
      return;
    }

    // Sem backend configurado: confirma preparo e libera envio em 1 clique
    setStatus('sent');
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section id="contato" className="py-20 sm:py-28 bg-white border-t border-forest/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-[11px] uppercase tracking-eyebrow text-botanical font-semibold">
            Agendamento & Contato
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ink font-medium leading-tight mt-3 mb-4">
            Inicie seu acompanhamento ou envie seu convite institucional.
          </h2>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            Para agendamentos de consulta, utilize o WhatsApp direto ou preencha o formulário ao
            lado para dúvidas, palestras, aulas e convites acadêmicos.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl overflow-hidden border border-forest/15 bg-organic grid lg:grid-cols-12 shadow-sm"
        >
          {/* Coluna Esquerda: Canais Diretos & WhatsApp */}
          <div className="lg:col-span-5 bg-forest text-organic p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-eyebrow text-botanical-soft font-semibold mb-4">
                <MessageCircle className="w-4 h-4" />
                Atendimento Direto
              </div>
              <h3 className="font-serif text-3xl text-white font-medium mb-3">
                Agende pelo WhatsApp
              </h3>
              <p className="text-sm text-organic/80 leading-relaxed mb-6">
                Nossa equipe informa os horários disponíveis, orienta sobre os documentos iniciais e
                conduz o agendamento de forma rápida.
              </p>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-organic hover:bg-white text-forest font-semibold text-sm px-6 py-3.5 rounded-full transition-colors mb-8"
              >
                WhatsApp {SITE_CONFIG.whatsapp.display}
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="space-y-5 pt-6 border-t border-white/15">
                <div className="flex items-start gap-3.5">
                  <MonitorSmartphone className="w-5 h-5 text-botanical-soft mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-eyebrow text-organic/65">Modalidades</p>
                    <p className="text-sm text-white/95 mt-0.5">{SITE_CONFIG.contact.modalities}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-botanical-soft mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-eyebrow text-organic/65">Localização</p>
                    <p className="text-sm text-white/95 mt-0.5">{SITE_CONFIG.contact.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-botanical-soft mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-eyebrow text-organic/65">
                      E-mail Institucional
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.academicEmail}`}
                      className="text-sm text-white/95 hover:text-botanical-soft transition-colors mt-0.5 inline-block break-all"
                    >
                      {SITE_CONFIG.contact.academicEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-organic/55 mt-8 pt-5 border-t border-white/10 leading-relaxed">
              {SITE_CONFIG.fullName} • {SITE_CONFIG.crm} • {SITE_CONFIG.rqe}
            </p>
          </div>

          {/* Coluna Direita: Formulário de Contato */}
          <div className="lg:col-span-7 p-8 sm:p-10 bg-organic">
            {status === 'sent' ? (
              <div className="h-full flex flex-col justify-center py-6">
                <div className="w-12 h-12 rounded-full bg-botanical/15 text-forest flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-3xl text-ink font-medium mb-2">
                  {SITE_CONFIG.contactForm.endpoint
                    ? 'Mensagem enviada com sucesso.'
                    : 'Mensagem pronta para envio.'}
                </h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
                  {SITE_CONFIG.contactForm.endpoint
                    ? `Obrigado, ${form.name}. Recebemos sua solicitação sobre "${form.subject}" e retornaremos em breve.`
                    : `Obrigado, ${form.name}. Escolha abaixo o canal preferido para concluir o envio com todos os dados já preenchidos:`}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <a
                    href={getWhatsAppUrl(buildFormattedMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-organic text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar pelo WhatsApp
                  </a>
                  <a
                    href={buildMailtoUrl()}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-mintsoft text-forest border border-forest/20 text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Abrir no E-mail
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-forest self-start transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Preencher nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h3 className="font-serif text-3xl text-ink font-medium">Envie uma mensagem</h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Consultas, convites acadêmicos, palestras ou imprensa.
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome"
                      className="w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="voce@exemplo.com"
                      className="w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: formatPhoneBR(e.target.value) })}
                      placeholder="(79) 99999-9999"
                      className="w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                    >
                      Assunto *
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Descreva brevemente sua solicitação ou informações do evento..."
                    className="w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition resize-y"
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded border-forest/30 text-forest focus:ring-forest accent-[#1B4323]"
                  />
                  <span className="text-xs text-ink-muted leading-relaxed">
                    Compreendo que este formulário é destinado a agendamentos e contatos
                    institucionais, não devendo ser utilizado para envio de dados clínicos sensíveis
                    ou urgências médicas.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark disabled:opacity-60 text-organic text-sm font-medium px-7 py-3.5 rounded-full transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
