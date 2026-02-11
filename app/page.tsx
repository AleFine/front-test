'use client';

import { useState, useEffect } from "react";

const C = {
  cyan: "#22d3ee",
  cyanDark: "#06b6d4",
  teal: "#096371",
  bg0: "#000000",
  bg1: "#0d0d0d",
  bg2: "#161616",
  bg3: "#1c1c1c",
  bg4: "#1e1e1e",
  bg5: "#262626",
  bg6: "#1e2d2f",
  text: "#e2f8fb",
  muted: "#6b8a8e",
  glass: "rgba(6,179,212,0.06)",
  glassBorder: "rgba(34,211,238,0.12)",
};

const GF = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&display=swap');`;

const TRANSACTIONS = [
  { id: "#019c4ce2-a68f-7bb2-9be2-e52fd1409f96", method: "MONZI_USDT_TRC20", amount: "$200 USD", status: "AWAITING_PAYMENT", date: "11/02/2026, 08:27:28" },
  { id: "#019c4b79-0ba5-7dde-98fa-2646019babfe", method: "MONZI_USDT_TRC20", amount: "$100 USD", status: "EXPIRED", date: "11/02/2026, 01:52:30" },
];

const statusColors = {
  AWAITING_PAYMENT: { bg: "rgba(251,191,36,0.12)", color: "#fbbf24", label: "Esperando" },
  EXPIRED: { bg: "rgba(239,68,68,0.12)", color: "#ef4444", label: "Expirado" },
  COMPLETED: { bg: "rgba(34,211,238,0.12)", color: "#22d3ee", label: "Completado" },
};

const METHODS = [
  { id: "trc20", name: "USDT TRC20", type: "Cryptocurrency", sub: "Depósito instantáneo", range: "$100 – $1,000,000", fee: "0%", icon: "₮", available: true },
  { id: "bep20", name: "USDT BEP20", type: "Cryptocurrency", sub: "Depósito instantáneo", range: "$10 – $10,000,000", fee: "0%", icon: "₮", available: true },
  { id: "stripe", name: "Stripe", type: "External", sub: "Próximamente", range: "$10 – $100,000", fee: "3%", icon: "S", available: false },
];

const NavIcon = ({ children, active, onClick }) => (
  <button onClick={onClick} style={{
    width: 44, height: 44, borderRadius: 12,
    background: active ? `linear-gradient(135deg, ${C.teal}, ${C.cyanDark})` : "transparent",
    border: active ? "none" : `1px solid ${C.glassBorder}`,
    color: active ? "#fff" : C.muted,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, cursor: "pointer", transition: "all 0.2s",
    boxShadow: active ? `0 0 20px rgba(34,211,238,0.3)` : "none",
  }}>{children}</button>
);

const StatCard = ({ label, value, highlight, sub }) => (
  <div style={{
    background: highlight
      ? `linear-gradient(135deg, ${C.teal}99, ${C.bg6})`
      : C.bg3,
    border: `1px solid ${highlight ? C.cyanDark + "44" : C.glassBorder}`,
    borderRadius: 16, padding: "20px 24px",
    position: "relative", overflow: "hidden",
  }}>
    {highlight && <div style={{
      position: "absolute", top: -30, right: -30,
      width: 120, height: 120, borderRadius: "50%",
      background: `radial-gradient(circle, ${C.cyan}22, transparent 70%)`,
    }} />}
    <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{label}</div>
    <div style={{ color: highlight ? C.cyan : C.text, fontSize: 26, fontFamily: "'JetBrains Mono'", fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</div>
    {sub && <div style={{ color: C.teal, fontSize: 11, fontFamily: "'JetBrains Mono'", marginTop: 4 }}>{sub}</div>}
  </div>
);

const ActionBtn = ({ label, icon, primary, onClick }) => (
  <button onClick={onClick} style={{
    flex: 1, padding: "14px 0", borderRadius: 12, cursor: "pointer",
    background: primary ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg4,
    border: primary ? "none" : `1px solid ${C.glassBorder}`,
    color: primary ? "#001a1f" : C.text,
    fontFamily: "'Syne'", fontWeight: 700, fontSize: 13,
    letterSpacing: "0.04em", transition: "all 0.2s",
    boxShadow: primary ? `0 0 24px rgba(34,211,238,0.4)` : "none",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
  }}>
    <span style={{ fontSize: 16 }}>{icon}</span>{label}
  </button>
);

const Modal = ({ title, subtitle, onClose, children, step, steps }) => (
  <div style={{
    position: "fixed", inset: 0, zIndex: 100,
    background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
    display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
  }}>
    <div style={{
      background: C.bg3, border: `1px solid ${C.glassBorder}`,
      borderRadius: 24, width: "100%", maxWidth: 520,
      boxShadow: `0 0 60px rgba(34,211,238,0.12)`,
      overflow: "hidden",
    }}>
      <div style={{ padding: "28px 32px 0", borderBottom: `1px solid ${C.glassBorder}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 13, fontFamily: "'JetBrains Mono'", marginBottom: 8, display: "block", padding: 0 }}>← Volver</button>
            <div style={{ color: C.text, fontFamily: "'Syne'", fontSize: 20, fontWeight: 700 }}>{title}</div>
            {subtitle && <div style={{ color: C.muted, fontSize: 12, fontFamily: "'JetBrains Mono'", marginTop: 4 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, cursor: "pointer", fontSize: 18 }}>×</button>
        </div>
        {steps && (
          <div style={{ display: "flex", gap: 0, marginBottom: 0 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 12, position: "relative" }}>
                <div style={{
                  width: 24, height: 24, borderRadius: "50%", marginBottom: 4,
                  background: i + 1 <= step ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
                  border: i + 1 === step ? `2px solid ${C.cyan}` : "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: i + 1 <= step ? "#001a1f" : C.muted,
                  fontSize: 10, fontWeight: 700, fontFamily: "'JetBrains Mono'",
                  boxShadow: i + 1 === step ? `0 0 12px ${C.cyan}88` : "none",
                  transition: "all 0.3s",
                }}>{i + 1}</div>
                <div style={{ color: i + 1 === step ? C.cyan : C.muted, fontSize: 9, fontFamily: "'JetBrains Mono'", textAlign: "center", letterSpacing: "0.05em" }}>{s}</div>
                {i < steps.length - 1 && (
                  <div style={{
                    position: "absolute", top: 11, left: "50%", width: "100%",
                    height: 1, background: i + 1 < step ? C.cyanDark : C.glassBorder,
                    transition: "all 0.3s",
                  }} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: "24px 32px 28px" }}>{children}</div>
    </div>
  </div>
);

const Input = ({ label, placeholder, value, onChange, type = "text", note }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{label}</label>
    <input
      type={type} placeholder={placeholder} value={value} onChange={onChange}
      style={{
        width: "100%", padding: "14px 16px", borderRadius: 10,
        background: C.bg4, border: `1px solid ${C.glassBorder}`,
        color: C.text, fontFamily: "'JetBrains Mono'", fontSize: 14,
        outline: "none", boxSizing: "border-box",
      }}
      onFocus={e => e.target.style.borderColor = C.cyan}
      onBlur={e => e.target.style.borderColor = C.glassBorder}
    />
    {note && <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", marginTop: 6 }}>{note}</div>}
  </div>
);

const Select = ({ label, options, value, onChange }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{label}</label>
    <select value={value} onChange={onChange} style={{
      width: "100%", padding: "14px 16px", borderRadius: 10,
      background: C.bg4, border: `1px solid ${C.glassBorder}`,
      color: C.text, fontFamily: "'JetBrains Mono'", fontSize: 14,
      outline: "none", cursor: "pointer", boxSizing: "border-box",
    }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

// ────── DEPOSIT MODAL ──────
const DepositModal = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("Todo");
  const [amount, setAmount] = useState("");
  const filters = ["Todo", "Cryptocurrency", "External"];

  const filtered = filter === "Todo" ? METHODS : METHODS.filter(m => m.type === filter);

  return (
    <Modal title="Selecciona el método de depósito" subtitle="Elige el método que se ajuste a tus necesidades"
      onClose={onClose} step={step} steps={["Selecciona el método", "Ingresa la cantidad", "Confirmar depósito", "Realizar depósito"]}>

      {step === 1 && <>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 11,
              fontFamily: "'JetBrains Mono'", letterSpacing: "0.04em",
              background: filter === f ? `linear-gradient(135deg, ${C.teal}, ${C.cyanDark})` : C.bg5,
              border: filter === f ? "none" : `1px solid ${C.glassBorder}`,
              color: filter === f ? "#fff" : C.muted,
            }}>{f}</button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(m => (
            <button key={m.id} onClick={() => m.available && setSelected(m.id)} style={{
              background: selected === m.id ? `linear-gradient(135deg, ${C.bg6}, rgba(9,99,113,0.3))` : C.bg4,
              border: `1px solid ${selected === m.id ? C.cyanDark : C.glassBorder}`,
              borderRadius: 14, padding: "16px 20px", cursor: m.available ? "pointer" : "not-allowed",
              textAlign: "left", opacity: m.available ? 1 : 0.5, transition: "all 0.2s",
              boxShadow: selected === m.id ? `0 0 16px rgba(34,211,238,0.15)` : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: `linear-gradient(135deg, ${C.teal}, ${C.cyanDark})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 18, fontWeight: 700, fontFamily: "'JetBrains Mono'",
                }}>{m.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ color: C.text, fontFamily: "'Syne'", fontWeight: 600, fontSize: 14 }}>{m.name}</span>
                    <span style={{ fontSize: 9, padding: "2px 7px", borderRadius: 4, background: C.bg5, color: C.muted, fontFamily: "'JetBrains Mono'", textTransform: "uppercase" }}>{m.type}</span>
                  </div>
                  <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'" }}>{m.sub}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'" }}>{m.range}</div>
                  <div style={{ color: C.cyan, fontSize: 11, fontFamily: "'JetBrains Mono'", marginTop: 2 }}>Tarifa: {m.fee}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
        <button disabled={!selected} onClick={() => setStep(2)} style={{
          width: "100%", padding: 14, borderRadius: 12, marginTop: 16,
          background: selected ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
          border: "none", color: selected ? "#001a1f" : C.muted,
          fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, cursor: selected ? "pointer" : "not-allowed",
          boxShadow: selected ? `0 0 20px rgba(34,211,238,0.35)` : "none",
        }}>Continuar →</button>
      </>}

      {step === 2 && <>
        <div style={{ background: C.bg4, border: `1px solid ${C.glassBorder}`, borderRadius: 12, padding: "14px 18px", marginBottom: 20 }}>
          <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'", marginBottom: 4 }}>Método seleccionado</div>
          <div style={{ color: C.cyan, fontFamily: "'Syne'", fontWeight: 700 }}>{METHODS.find(m => m.id === selected)?.name}</div>
        </div>
        <Input label="Monto (USD)" placeholder="100.00" type="number" value={amount} onChange={e => setAmount(e.target.value)} note={`Rango: ${METHODS.find(m => m.id === selected)?.range}`} />
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["100", "500", "1000", "5000"].map(v => (
            <button key={v} onClick={() => setAmount(v)} style={{
              flex: 1, padding: "8px 0", borderRadius: 8, cursor: "pointer", fontSize: 12,
              fontFamily: "'JetBrains Mono'", background: amount === v ? C.teal : C.bg5,
              border: `1px solid ${amount === v ? C.cyanDark : C.glassBorder}`,
              color: amount === v ? "#fff" : C.muted,
            }}>${v}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setStep(1)} style={{ flex: 1, padding: 14, borderRadius: 12, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, fontFamily: "'Syne'", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>← Atrás</button>
          <button disabled={!amount} onClick={() => setStep(3)} style={{
            flex: 2, padding: 14, borderRadius: 12,
            background: amount ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
            border: "none", color: amount ? "#001a1f" : C.muted,
            fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, cursor: amount ? "pointer" : "not-allowed",
            boxShadow: amount ? `0 0 20px rgba(34,211,238,0.35)` : "none",
          }}>Confirmar →</button>
        </div>
      </>}

      {step === 3 && <>
        <div style={{ background: C.bg4, border: `1px solid ${C.glassBorder}`, borderRadius: 14, padding: 20, marginBottom: 20 }}>
          {[
            { l: "Método", v: METHODS.find(m => m.id === selected)?.name },
            { l: "Monto", v: `$${amount} USD` },
            { l: "Tarifa", v: METHODS.find(m => m.id === selected)?.fee },
            { l: "Total a recibir", v: `$${amount} USD` },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", paddingBottom: i < 3 ? 12 : 0, marginBottom: i < 3 ? 12 : 0, borderBottom: i < 3 ? `1px solid ${C.glassBorder}` : "none" }}>
              <span style={{ color: C.muted, fontSize: 12, fontFamily: "'JetBrains Mono'" }}>{row.l}</span>
              <span style={{ color: i === 3 ? C.cyan : C.text, fontSize: 13, fontFamily: "'JetBrains Mono'", fontWeight: i === 3 ? 600 : 400 }}>{row.v}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setStep(2)} style={{ flex: 1, padding: 14, borderRadius: 12, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, fontFamily: "'Syne'", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>← Atrás</button>
          <button onClick={() => setStep(4)} style={{
            flex: 2, padding: 14, borderRadius: 12,
            background: `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})`,
            border: "none", color: "#001a1f",
            fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, cursor: "pointer",
            boxShadow: `0 0 24px rgba(34,211,238,0.4)`,
          }}>Realizar Depósito ↗</button>
        </div>
      </>}

      {step === 4 && (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg, ${C.teal}, ${C.cyanDark})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 32, boxShadow: `0 0 32px rgba(34,211,238,0.4)` }}>✓</div>
          <div style={{ color: C.text, fontFamily: "'Syne'", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Solicitud Enviada</div>
          <div style={{ color: C.muted, fontSize: 13, fontFamily: "'JetBrains Mono'", marginBottom: 8 }}>Tu depósito de <span style={{ color: C.cyan }}>${amount} USD</span> ha sido procesado.</div>
          <div style={{ color: C.muted, fontSize: 12, fontFamily: "'JetBrains Mono'", marginBottom: 24 }}>Recibirás una notificación cuando sea confirmado.</div>
          <button onClick={onClose} style={{ padding: "14px 40px", borderRadius: 12, background: `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})`, border: "none", color: "#001a1f", fontFamily: "'Syne'", fontWeight: 700, cursor: "pointer", boxShadow: `0 0 20px rgba(34,211,238,0.35)` }}>Cerrar</button>
        </div>
      )}
    </Modal>
  );
};

// ────── WITHDRAW MODAL ──────
const WithdrawModal = ({ onClose }) => {
  const [amount, setAmount] = useState("");
  const [accepted, setAccepted] = useState(false);
  return (
    <Modal title="Retirar Fondos" subtitle="Ingrese el monto que desea retirar de su cuenta" onClose={onClose}>
      <div style={{ background: C.bg4, border: `1px solid ${C.glassBorder}`, borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", marginBottom: 8 }}>Método de retiro</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ flex: 1, padding: "10px 0", borderRadius: 8, background: C.teal, border: "none", color: "#fff", fontSize: 11, fontFamily: "'JetBrains Mono'", cursor: "pointer" }}>✓ Método configurado</button>
          <button style={{ flex: 1, padding: "10px 0", borderRadius: 8, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", cursor: "pointer" }}>+ Nuevo Método</button>
        </div>
      </div>
      <Input label="Monto a Retirar (USD)" placeholder="0.00" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <div style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 10, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ color: "#fbbf24", fontSize: 12, fontFamily: "'JetBrains Mono'", fontWeight: 600, marginBottom: 4 }}>⚠ Importante</div>
        <div style={{ color: "#fbbf2488", fontSize: 11, fontFamily: "'JetBrains Mono'" }}>Los retiros pueden tardar entre 1-3 días hábiles.</div>
        <div style={{ color: "#fbbf24", fontSize: 12, fontFamily: "'JetBrains Mono'", fontWeight: 600, marginTop: 8 }}>⏱ 1-3 días hábiles</div>
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, cursor: "pointer" }}>
        <div onClick={() => setAccepted(!accepted)} style={{
          width: 18, height: 18, borderRadius: 4, flexShrink: 0,
          background: accepted ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
          border: `1px solid ${accepted ? C.cyan : C.glassBorder}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#001a1f", fontSize: 12,
        }}>{accepted && "✓"}</div>
        <span style={{ color: C.muted, fontSize: 12, fontFamily: "'JetBrains Mono'" }}>Entiendo y acepto los términos</span>
      </label>
      <button disabled={!amount || !accepted} style={{
        width: "100%", padding: 14, borderRadius: 12,
        background: amount && accepted ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
        border: "none", color: amount && accepted ? "#001a1f" : C.muted,
        fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, cursor: amount && accepted ? "pointer" : "not-allowed",
        boxShadow: amount && accepted ? `0 0 24px rgba(34,211,238,0.4)` : "none",
      }}>Solicitar Retiro</button>
    </Modal>
  );
};

// ────── TRANSFER MODAL ──────
const TransferModal = ({ onClose }) => {
  const accounts = [
    { value: "wallet", label: "Billetera Principal" },
    { value: "mt5-104154", label: "First Account · MT5-104154" },
  ];
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  return (
    <Modal title="Transferir Entre Cuentas" subtitle="Mueve fondos entre tu wallet y cuentas MT5" onClose={onClose}>
      <Select label="Desde" options={[{ value: "", label: "Seleccionar origen" }, ...accounts]} value={from} onChange={e => setFrom(e.target.value)} />
      {from && to && from === to && <div style={{ color: "#ef4444", fontSize: 11, fontFamily: "'JetBrains Mono'", marginTop: -10, marginBottom: 10 }}>⚠ El origen y destino no pueden ser iguales</div>}
      <Select label="Hacia" options={[{ value: "", label: "Seleccionar destino" }, ...accounts]} value={to} onChange={e => setTo(e.target.value)} />
      <Input label="Monto" placeholder="0.00" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      {from && to && from !== to && amount && (
        <div style={{ background: C.bg6, border: `1px solid ${C.teal}44`, borderRadius: 10, padding: "12px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: C.muted, fontSize: 12, fontFamily: "'JetBrains Mono'" }}>Recibirás</span>
          <span style={{ color: C.cyan, fontSize: 14, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>${amount} USD</span>
        </div>
      )}
      <button disabled={!from || !to || !amount || from === to} style={{
        width: "100%", padding: 14, borderRadius: 12,
        background: from && to && amount && from !== to ? `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})` : C.bg5,
        border: "none", color: from && to && amount && from !== to ? "#001a1f" : C.muted,
        fontFamily: "'Syne'", fontWeight: 700, fontSize: 13,
        cursor: from && to && amount && from !== to ? "pointer" : "not-allowed",
        boxShadow: from && to && amount && from !== to ? `0 0 24px rgba(34,211,238,0.4)` : "none",
      }}>Realizar Transferencia ↗</button>
    </Modal>
  );
};

// ────── MAIN APP ──────
export default function App() {
  const [modal, setModal] = useState(null); // "deposit" | "withdraw" | "transfer"
  const [txFilter, setTxFilter] = useState("Depósitos");
  const [navPage, setNavPage] = useState("dashboard");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  return (
    <>
      <style>{`
        ${GF}
        * { margin:0; padding:0; box-sizing:border-box; }
        html,body,#root { height:100%; background:${C.bg2}; color:${C.text}; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:${C.bg2}; }
        ::-webkit-scrollbar-thumb { background:${C.teal}; border-radius:2px; }
        input,select,button { font-family:inherit; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(34,211,238,0.3)} 50%{box-shadow:0 0 40px rgba(34,211,238,0.6)} }
        .fade-up { opacity:0; animation:fadeUp 0.5s ease forwards; }
        .action-btn:hover { transform:translateY(-2px); filter:brightness(1.1); }
        .tx-row:hover { background:rgba(34,211,238,0.04) !important; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", fontFamily: "'Syne', sans-serif", overflow: "hidden" }}>

        {/* ── SIDEBAR ── */}
        <div style={{
          width: 72, background: C.bg1, borderRight: `1px solid ${C.glassBorder}`,
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "24px 0", gap: 8, flexShrink: 0,
        }}>
          {/* Logo */}
          <div style={{
            width: 44, height: 44, borderRadius: 12, marginBottom: 16,
            background: `linear-gradient(135deg, ${C.teal}, ${C.cyanDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, color: "#fff", boxShadow: `0 0 24px rgba(34,211,238,0.4)`,
          }}>α</div>

          <NavIcon active={navPage === "dashboard"} onClick={() => setNavPage("dashboard")}>⬡</NavIcon>
          <NavIcon active={navPage === "wallets"} onClick={() => setNavPage("wallets")}>◈</NavIcon>
          <NavIcon active={navPage === "history"} onClick={() => setNavPage("history")}>≡</NavIcon>
          <NavIcon active={navPage === "settings"} onClick={() => setNavPage("settings")}>⊙</NavIcon>

          <div style={{ flex: 1 }} />

          {/* User avatar */}
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.teal}88, ${C.cyanDark}88)`,
            border: `2px solid ${C.teal}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: C.cyan, fontSize: 14, fontWeight: 700,
          }}>U</div>
        </div>

        {/* ── MAIN ── */}
        <div style={{ flex: 1, overflow: "auto", position: "relative" }}>

          {/* Background decoration */}
          <div style={{
            position: "fixed", top: 0, right: 0, width: "50%", height: "50%", pointerEvents: "none", zIndex: 0,
            background: `radial-gradient(ellipse at 80% 10%, ${C.teal}18, transparent 60%)`,
          }} />
          <div style={{
            position: "fixed", bottom: 0, left: 100, width: "40%", height: "40%", pointerEvents: "none", zIndex: 0,
            background: `radial-gradient(ellipse at 20% 80%, rgba(9,99,113,0.12), transparent 60%)`,
          }} />

          <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "32px 32px" }}>

            {/* ── HEADER ── */}
            <div className="fade-up" style={{ animationDelay: "0ms", display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 36 }}>
              <div>
                <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Alpha Global Market</div>
                <h1 style={{ fontSize: 28, fontWeight: 800, color: C.text, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                  AGM <span style={{ color: C.cyan }}>E-Wallet</span>
                </h1>
                <p style={{ color: C.muted, fontSize: 13, fontFamily: "'JetBrains Mono'", marginTop: 6 }}>Gestiona tus fondos con seguridad desde un solo lugar</p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  padding: "8px 14px", borderRadius: 10, background: C.bg3,
                  border: `1px solid ${C.glassBorder}`,
                }}>
                  <div style={{ color: C.muted, fontSize: 9, fontFamily: "'JetBrains Mono'", letterSpacing: "0.1em", textTransform: "uppercase" }}>Estado</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.cyan, animation: "pulse 2s infinite" }} />
                    <span style={{ color: C.cyan, fontSize: 11, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>Activo</span>
                  </div>
                </div>
                <div style={{
                  padding: "8px 14px", borderRadius: 10, background: C.bg3,
                  border: `1px solid ${C.glassBorder}`,
                }}>
                  <div style={{ color: C.muted, fontSize: 9, fontFamily: "'JetBrains Mono'", letterSpacing: "0.1em", textTransform: "uppercase" }}>Red</div>
                  <div style={{ color: C.text, fontSize: 11, fontFamily: "'JetBrains Mono'", fontWeight: 500, marginTop: 2 }}>TRC20 / BEP20</div>
                </div>
              </div>
            </div>

            {/* ── STATS ROW ── */}
            <div className="fade-up" style={{ animationDelay: "80ms", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
              <StatCard label="Depositado" value="$0.00" />
              <StatCard label="Retirado" value="$0.00" />
              <StatCard label="Balance" value="$0.00" highlight sub="≈ 0.00 USDT" />
              <StatCard label="Bonificaciones" value="$0.00" />
            </div>

            {/* ── ACTION BUTTONS ── */}
            <div className="fade-up" style={{ animationDelay: "140ms", display: "flex", gap: 12, marginBottom: 32 }}>
              <ActionBtn label="Depositar" icon="↓" primary onClick={() => setModal("deposit")} />
              <ActionBtn label="Retirar" icon="↑" onClick={() => setModal("withdraw")} />
              <ActionBtn label="Transferir" icon="⇄" onClick={() => setModal("transfer")} />
              <button style={{
                padding: "14px 20px", borderRadius: 12, cursor: "pointer",
                background: `linear-gradient(135deg, rgba(34,211,238,0.1), rgba(9,99,113,0.2))`,
                border: `1px solid ${C.cyanDark}33`,
                color: C.cyan, fontFamily: "'JetBrains Mono'", fontSize: 12, fontWeight: 600,
                letterSpacing: "0.08em", whiteSpace: "nowrap",
              }}>⚡ DEPOSITA AHORA</button>
            </div>

            {/* ── TWO COLUMN ── */}
            <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, marginBottom: 24 }}>

              {/* Wallet Card */}
              <div className="fade-up" style={{ animationDelay: "200ms" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ color: C.text, fontFamily: "'Syne'", fontWeight: 700, fontSize: 16 }}>Tus billeteras</div>
                    <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", marginTop: 2 }}>Fondos disponibles en billetera principal</div>
                  </div>
                  <button style={{ padding: "8px 14px", borderRadius: 8, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", cursor: "pointer" }}>+ Crear</button>
                </div>

                {/* Main Wallet */}
                <div style={{
                  background: `linear-gradient(145deg, ${C.bg6}, rgba(9,99,113,0.25))`,
                  border: `1px solid ${C.teal}55`, borderRadius: 20, padding: 24,
                  position: "relative", overflow: "hidden",
                  boxShadow: `0 0 40px rgba(9,99,113,0.25)`,
                  animation: "glow 4s ease-in-out infinite",
                }}>
                  {/* Decorative circles */}
                  <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", border: `1px solid ${C.teal}33` }} />
                  <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", border: `1px solid ${C.teal}55` }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                    <div>
                      <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'", letterSpacing: "0.12em", textTransform: "uppercase" }}>Billetera Principal</div>
                      <div style={{ color: C.cyan, fontSize: 11, fontFamily: "'JetBrains Mono'", fontWeight: 600, marginTop: 2 }}>USD</div>
                    </div>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#001a1f", fontSize: 18, fontWeight: 800 }}>$</div>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <div style={{ color: "rgba(226,248,251,0.5)", fontSize: 11, fontFamily: "'JetBrains Mono'", marginBottom: 4 }}>Balance disponible</div>
                    <div style={{ color: "#fff", fontSize: 38, fontFamily: "'JetBrains Mono'", fontWeight: 600, letterSpacing: "-0.03em" }}>$0<span style={{ fontSize: 20, color: C.muted }}>.00</span></div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ color: C.teal, fontSize: 11, fontFamily: "'JetBrains Mono'" }}>≈ 0 USD</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {["●", "●", "●", "○"].map((d, i) => <span key={i} style={{ color: i < 3 ? C.cyan : C.teal, fontSize: 8 }}>{d}</span>)}
                    </div>
                  </div>
                </div>

                {/* Mini chart placeholder */}
                <div style={{ marginTop: 12, background: C.bg3, border: `1px solid ${C.glassBorder}`, borderRadius: 14, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'", marginBottom: 4 }}>ACTIVIDAD RECIENTE</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 32 }}>
                      {[4, 7, 3, 8, 5, 9, 6, 4, 7, 10, 6, 8].map((h, i) => (
                        <div key={i} style={{
                          flex: 1, borderRadius: 2, background: i === 11 ? C.cyan : `${C.teal}66`,
                          height: `${h * 10}%`, transition: "height 0.3s",
                        }} />
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: C.muted, fontSize: 9, fontFamily: "'JetBrains Mono'" }}>vs último mes</div>
                    <div style={{ color: C.cyan, fontSize: 13, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>+0%</div>
                  </div>
                </div>
              </div>

              {/* Transaction History */}
              <div className="fade-up" style={{ animationDelay: "260ms" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ color: C.text, fontFamily: "'Syne'", fontWeight: 700, fontSize: 16 }}>Historial de Transacciones</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <button style={{ padding: "6px 12px", borderRadius: 7, background: C.bg5, border: `1px solid ${C.glassBorder}`, color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                      ⊟ Filtros <span style={{ background: C.teal, color: "#fff", borderRadius: 4, padding: "0 5px", fontSize: 9 }}>0</span>
                    </button>
                  </div>
                </div>

                {/* Filter tabs */}
                <div style={{ display: "flex", gap: 2, background: C.bg4, borderRadius: 10, padding: 4, marginBottom: 14, width: "fit-content" }}>
                  {["Depósitos", "Retiros"].map(t => (
                    <button key={t} onClick={() => setTxFilter(t)} style={{
                      padding: "8px 20px", borderRadius: 7, cursor: "pointer",
                      background: txFilter === t ? C.bg3 : "transparent",
                      border: `1px solid ${txFilter === t ? C.glassBorder : "transparent"}`,
                      color: txFilter === t ? C.text : C.muted,
                      fontFamily: "'JetBrains Mono'", fontSize: 12,
                      boxShadow: txFilter === t ? `0 2px 8px rgba(0,0,0,0.3)` : "none",
                    }}>{t}</button>
                  ))}
                </div>

                {/* Table */}
                <div style={{ background: C.bg3, border: `1px solid ${C.glassBorder}`, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{
                    display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1.2fr 1.5fr",
                    padding: "12px 18px", background: C.bg4,
                    borderBottom: `1px solid ${C.glassBorder}`,
                  }}>
                    {["ID", "Método", "Monto", "Estado", "Fecha"].map(h => (
                      <div key={h} style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: "0.1em" }}>{h}</div>
                    ))}
                  </div>
                  {TRANSACTIONS.map((tx, i) => {
                    const s = statusColors[tx.status] || statusColors.COMPLETED;
                    return (
                      <div key={i} className="tx-row" style={{
                        display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1.2fr 1.5fr",
                        padding: "14px 18px",
                        borderBottom: i < TRANSACTIONS.length - 1 ? `1px solid ${C.glassBorder}` : "none",
                        transition: "background 0.15s",
                      }}>
                        <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tx.id.substring(0, 16)}…</div>
                        <div style={{ color: C.text, fontSize: 11, fontFamily: "'JetBrains Mono'" }}>{tx.method}</div>
                        <div style={{ color: C.cyan, fontSize: 12, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>{tx.amount}</div>
                        <div>
                          <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 5, background: s.bg, color: s.color, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>
                            {s.label || tx.status}
                          </span>
                        </div>
                        <div style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'" }}>{tx.date}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Details CTA */}
                <div style={{ marginTop: 14, background: C.bg3, border: `1px solid ${C.glassBorder}`, borderRadius: 14, padding: "18px 20px" }}>
                  <div style={{ color: C.text, fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Detalles de tu AGM E-Wallet</div>
                  <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", marginBottom: 14 }}>Visualiza y gestiona los movimientos de tu billetera digital AGM</div>
                  <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>◈</div>
                    <div style={{ color: C.muted, fontSize: 13, fontFamily: "'JetBrains Mono'", marginBottom: 4 }}>Aún no hay movimientos registrados</div>
                    <div style={{ color: C.muted, fontSize: 11, fontFamily: "'JetBrains Mono'", marginBottom: 16 }}>Empieza depositando fondos en tu AGM E-Wallet</div>
                    <button onClick={() => setModal("deposit")} style={{
                      padding: "10px 24px", borderRadius: 10,
                      background: `linear-gradient(135deg, ${C.cyan}, ${C.cyanDark})`,
                      border: "none", color: "#001a1f",
                      fontFamily: "'Syne'", fontWeight: 700, fontSize: 12, cursor: "pointer",
                      boxShadow: `0 0 16px rgba(34,211,238,0.3)`,
                    }}>↓ Depositar ahora</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom ticker */}
            <div className="fade-up" style={{ animationDelay: "300ms", background: C.bg3, border: `1px solid ${C.glassBorder}`, borderRadius: 12, padding: "10px 20px", display: "flex", gap: 32, overflow: "hidden" }}>
              {[
                { label: "BTC/USD", value: "98,432.50", change: "+2.4%" },
                { label: "ETH/USD", value: "3,218.90", change: "+1.8%" },
                { label: "USDT/USD", value: "1.0002", change: "+0.01%" },
                { label: "BNB/USD", value: "412.30", change: "-0.5%" },
                { label: "TRX/USD", value: "0.2341", change: "+3.2%" },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", whiteSpace: "nowrap" }}>
                  <span style={{ color: C.muted, fontSize: 10, fontFamily: "'JetBrains Mono'" }}>{t.label}</span>
                  <span style={{ color: C.text, fontSize: 11, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>${t.value}</span>
                  <span style={{ color: t.change.startsWith("+") ? "#22d3ee" : "#ef4444", fontSize: 10, fontFamily: "'JetBrains Mono'" }}>{t.change}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ── MODALS ── */}
      {modal === "deposit" && <DepositModal onClose={() => setModal(null)} />}
      {modal === "withdraw" && <WithdrawModal onClose={() => setModal(null)} />}
      {modal === "transfer" && <TransferModal onClose={() => setModal(null)} />}
    </>
  );
}
