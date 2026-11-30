import { useMemo, useState, useEffect } from 'react';
import { Megaphone, Cake } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BirthdaysModal from './BirthdaysModal';
import NoticesModal from './NoticesModal';

function getMonthDay(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split('-');
  return { month: parseInt(parts[1], 10), day: parseInt(parts[2], 10) };
}

export function NoticesSection() {
  const { notices } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (notices && notices.length > 0) {
      const shown = sessionStorage.getItem('notices_shown');
      if (!shown) {
        const timer = setTimeout(() => {
          setIsOpen(true);
          sessionStorage.setItem('notices_shown', 'true');
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [notices]);

  if (!notices || notices.length === 0) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          width: '100%',
          marginBottom: 16,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border)',
          backgroundColor: 'var(--cream)',
          boxShadow: '0 2px 12px rgba(91,53,24,0.07)',
          padding: 0,
          textAlign: 'left',
          cursor: 'pointer',
          display: 'block',
          outline: 'none',
        }}
        className="transition-all hover:opacity-95 hover:scale-[1.01]"
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          backgroundColor: 'var(--brown-dark)',
          borderBottom: '1px solid var(--gold)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Megaphone size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
            <span style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'var(--gold)',
              textTransform: 'uppercase',
            }}>
              Avisos importantes
            </span>
          </div>
          <span style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 14,
            color: 'var(--gold-light)',
            fontStyle: 'italic',
            display: 'flex',
            alignItems: 'center',
            gap: 4
          }}>
            Ver avisos ({notices.length}) 📢
          </span>
        </div>
      </button>

      {isOpen && (
        <NoticesModal
          notices={notices}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export function BirthdaysSection({ currentMonth }) {
  const { ministers } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const birthdays = useMemo(() => {
    const month = currentMonth.getMonth() + 1;
    return ministers
      .filter((m) => m.active && m.birthday)
      .map((m) => ({ ...m, md: getMonthDay(m.birthday) }))
      .filter((m) => m.md && m.md.month === month)
      .sort((a, b) => a.md.day - b.md.day);
  }, [ministers, currentMonth]);

  useEffect(() => {
    if (birthdays.length > 0) {
      const monthKey = currentMonth.getFullYear() + '-' + currentMonth.getMonth();
      const shown = sessionStorage.getItem(`birthdays_shown_${monthKey}`);
      if (!shown) {
        const timer = setTimeout(() => {
          setIsOpen(true);
          sessionStorage.setItem(`birthdays_shown_${monthKey}`, 'true');
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [birthdays, currentMonth]);

  if (birthdays.length === 0) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          width: '100%',
          marginBottom: 16,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border)',
          backgroundColor: 'var(--cream)',
          boxShadow: '0 2px 12px rgba(91,53,24,0.07)',
          padding: 0,
          textAlign: 'left',
          cursor: 'pointer',
          display: 'block',
          outline: 'none',
        }}
        className="transition-all hover:opacity-95 hover:scale-[1.01]"
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          backgroundColor: 'var(--brown-dark)',
          borderBottom: '1px solid var(--gold)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Cake size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
            <span style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'var(--gold)',
              textTransform: 'uppercase',
            }}>
              Aniversariantes do mês
            </span>
          </div>
          <span style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 14,
            color: 'var(--gold-light)',
            fontStyle: 'italic',
            display: 'flex',
            alignItems: 'center',
            gap: 4
          }}>
            Ver lista ({birthdays.length}) 🎂
          </span>
        </div>
      </button>

      {isOpen && (
        <BirthdaysModal
          birthdays={birthdays}
          currentMonth={currentMonth}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
