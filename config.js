// ============================================
// CONFIGURAZIONE CENTRALIZZATA CRM
// ============================================

// 🔑 INSERISCI QUI IL TUO URL DI GOOGLE APPS SCRIPT
const API_URL = 'https://script.google.com/macros/s/AKfycbyAxkLVfQpM3ZBn5xEc9qc1S_egsjVD9Bmx5KmlQodN_ZQRfKNdNA7rcjfv7OMPFheu_g/exec';

// 🔐 Password di accesso (cambiala con la tua)
const APP_PASSWORD = 'studio2026';

// 📅 Impostazioni generali
const CONFIG = {
    // Giorni predefiniti per il filtro scadenze
    defaultScadenzaGiorni: 15,
    
    // Anno di riferimento per le lavorazioni
    annoRiferimento: new Date().getFullYear() - 1,
    
    // Colori tema
    colors: {
        primary: '#2c3e50',
        secondary: '#3498db',
        success: '#27ae60',
        warning: '#f39c12',
        danger: '#e74c3c'
    },
    
    // Task predefiniti per ogni cliente
    taskTemplates: [
        { type: "scarico_fatture", label: "📥 Scarico fatture", giorni: 30, ordine: 1 },
        { type: "registrazione_fatture", label: "📝 Registrazione fatture", giorni: 45, ordine: 2 },
        { type: "liquidazione_iva", label: "💰 Liquidazione IVA", giorni: 48, ordine: 3 },
        { type: "registrazione_movimenti", label: "💳 Registrazione movimenti", giorni: 60, ordine: 4 },
        { type: "preparazione_dichiarazioni", label: "📊 Preparazione dichiarazioni", giorni: 75, ordine: 5 },
        { type: "richiesta_ok_invio", label: "✅ Richiesta OK per invio", giorni: 90, ordine: 6 },
        { type: "inviato_completo", label: "📤 Inviato / Completo", giorni: 105, ordine: 7 },
        { type: "preparazione_bilancio_ue", label: "📑 Preparazione bilancio UE", giorni: 120, ordine: 8 },
        { type: "richiesta_ok_parcheggio", label: "🔐 Richiesta OK per parcheggio", giorni: 135, ordine: 9 },
        { type: "parcheggiato_completo", label: "💾 Parcheggiato / Completo", giorni: 150, ordine: 10 }
    ]
};

// Non modificare oltre questa riga
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_URL, APP_PASSWORD, CONFIG };
}
