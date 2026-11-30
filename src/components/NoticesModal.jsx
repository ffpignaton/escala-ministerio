import { X, Megaphone, Info } from 'lucide-react';
import { T } from '../styles/tokens';

export default function NoticesModal({ notices, onClose }) {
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
        {/* Header Elegante */}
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

          {/* Ícone */}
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
            <Megaphone size={24} style={{ color: 'var(--brown-dark)' }} />
          </div>

          <p style={{ ...T.label, color: 'var(--gold)', letterSpacing: '0.12em', fontSize: 10, textTransform: 'uppercase' }}>
            ✦ Comunidade e Avisos Importantes ✦
          </p>
          <h2 style={{ 
            fontFamily: "'Cinzel', serif", 
            fontSize: 18, 
            fontWeight: 700, 
            color: '#F5EDE3', 
            marginTop: 4,
            letterSpacing: '0.04em'
          }}>
            Avisos Paroquiais
          </h2>
        </div>

        {/* Corpo com Lista de Avisos */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '20px 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {notices.map((n) => (
              <div 
                key={n.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  backgroundColor: 'var(--brown-light)', 
                  borderRadius: 14, 
                  padding: '14px 16px', 
                  border: '1px solid var(--border)',
                  boxShadow: '0 2px 6px rgba(91,53,24,0.03)',
                  gap: 12
                }}
              >
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(201,168,76,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brown)',
                  flexShrink: 0,
                  marginTop: 2
                }}>
                  <Info size={14} style={{ color: 'var(--brown)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                  <span style={{ 
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 15.5, 
                    color: 'var(--text)', 
                    lineHeight: 1.5
                  }}>
                    {n.text}
                  </span>
                </div>
              </div>
            ))}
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
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
