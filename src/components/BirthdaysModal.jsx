import { X, Cake, Gift, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { T } from '../styles/tokens';

export default function BirthdaysModal({ birthdays, currentMonth, onClose }) {
  const monthName = format(currentMonth, 'MMMM', { locale: ptBR });
  const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1);

  return (
    <div 
      style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 100, 
        display: 'flex', 
        alignItems: 'flex-end', 
        justifyContent: 'center', 
        backgroundColor: 'rgba(0,0,0,0.6)', 
        backdropFilter: 'blur(4px)' 
      }}
      className="sm:items-center sm:p-4 animate-fade-in"
    >
      <div 
        style={{ 
          backgroundColor: 'var(--cream)', 
          borderRadius: '24px 24px 0 0', 
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)', 
          width: '100%', 
          maxWidth: 440, 
          maxHeight: '80vh', 
          display: 'flex', 
          flexDirection: 'column',
          border: '1px solid var(--border)'
        }}
        className="sm:rounded-2xl"
      >
        {/* Header Festivo */}
        <div 
          style={{ 
            padding: '24px 20px 20px 20px', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center', 
            position: 'relative', 
            backgroundColor: 'var(--brown-dark)', 
            borderBottom: '3px solid var(--gold)',
            borderRadius: '24px 24px 0 0'
          }}
          className="sm:rounded-t-2xl"
        >
          {/* Botão fechar absoluto */}
          <button
            onClick={onClose}
            style={{ 
              position: 'absolute', 
              top: 14, 
              right: 14, 
              padding: 8, 
              borderRadius: '50%', 
              border: 'none', 
              background: 'rgba(255,255,255,0.1)', 
              cursor: 'pointer', 
              color: 'rgba(255,255,255,0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Fechar"
          >
            <X size={16} />
          </button>

          {/* Ícone Festivo */}
          <div style={{
            width: 56, 
            height: 56, 
            borderRadius: '50%',
            backgroundColor: 'var(--gold-light)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            marginBottom: 12,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            border: '2px solid var(--gold)'
          }}>
            <Cake size={26} style={{ color: 'var(--brown-dark)' }} />
          </div>

          <p style={{ ...T.label, color: 'var(--gold)', letterSpacing: '0.12em', fontSize: 10, textTransform: 'uppercase' }}>
            ✦ Parabéns aos Clérigos e Ministros ✦
          </p>
          <h2 style={{ 
            fontFamily: "'Cinzel', serif", 
            fontSize: 18, 
            fontWeight: 700, 
            color: '#F5EDE3', 
            marginTop: 4,
            letterSpacing: '0.04em'
          }}>
            Aniversariantes de {capitalizedMonth}
          </h2>
        </div>

        {/* Corpo com Lista */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '20px 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {birthdays.map((m) => (
              <div 
                key={m.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  backgroundColor: 'var(--brown-light)', 
                  borderRadius: 14, 
                  padding: '12px 16px', 
                  border: '1px solid var(--border)',
                  boxShadow: '0 2px 6px rgba(91,53,24,0.03)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(201,168,76,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brown)'
                  }}>
                    <Gift size={14} style={{ color: 'var(--brown)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <span style={{ ...T.body, fontWeight: 600, fontSize: 16, lineHeight: 1.2 }}>
                      {m.name}
                    </span>
                  </div>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 4, 
                  backgroundColor: 'var(--gold-light)', 
                  color: 'var(--brown-dark)', 
                  padding: '4px 10px', 
                  borderRadius: 999, 
                  fontSize: 11, 
                  fontWeight: 700,
                  fontFamily: "'Cinzel', serif"
                }}>
                  Dia {m.md.day}
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ 
            marginTop: 20, 
            textAlign: 'center', 
            fontStyle: 'italic', 
            fontFamily: "'EB Garamond', serif", 
            fontSize: 13, 
            color: 'var(--muted)' 
          }}>
            "O Senhor te abençoe e te guarde!" — Nm 6,24
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 24px 18px 24px', borderTop: '1px solid var(--border)', flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={onClose}
            style={{ 
              ...T.btnPrimary, 
              width: '100%', 
              justifyContent: 'center', 
              padding: '10px 0', 
              fontSize: 11,
              fontWeight: 600
            }}
          >
            <Sparkles size={13} style={{ marginRight: 2 }} /> Fechar e Celebrar!
          </button>
        </div>
      </div>
    </div>
  );
}
