// Centralized copy. Keep tone consistent: editorial, confident, not boastful.

export const BRAND = {
  name: "d&d.ai",
  tagline_en: "The Operating System for businesses that think.",
  tagline_gr:
    "Ένα σύστημα. Άπειροι AI agents. Συνδέεται με ό,τι ήδη έχεις — μέχρι να μην το χρειάζεσαι πια.",
}

export const NAV_LINKS = [
  { label: "Πρόβλημα", href: "#pain" },
  { label: "Σύστημα", href: "#core" },
  { label: "Agents", href: "#modules" },
  { label: "Connectors", href: "#connectors" },
  { label: "Επικοινωνία", href: "#partner" },
] as const

export const KINETIC_WORDS = [
  "πωλήσεις.",
  "παραγγελίες.",
  "οικονομικά.",
  "αποθέματα.",
  "αποφάσεις.",
] as const

export const HERO_STATS = [
  { value: "01", label: "system" },
  { value: "∞", label: "agents" },
  { value: "24/7", label: "thinking" },
  { value: "0", label: "swivel chairs" },
] as const

export const MANIFESTO = [
  "FIVE SYSTEMS IS FOUR TOO MANY",
  "YOUR ERP CAN'T THINK",
  "REPORTS ARE A LAGGING INDICATOR",
  "AGENTS DON'T SLEEP",
  "DATA SILOS ARE A CHOICE",
  "WELCOME TO THE INTELLIGENCE LAYER",
] as const

export const PAIN_POINTS = [
  {
    n: "01",
    title: "Πέντε συστήματα. Πέντε αλήθειες.",
    body: "Πωλήσεις στο CRM. Stock στο WMS. Παραστατικά στο ERP. Ένα Excel που κρατάει την επιχείρηση όρθια. Ποια από όλες είναι η αλήθεια;",
  },
  {
    n: "02",
    title: "Αναφορές που έρχονται 3 μέρες αργά.",
    body: "Όταν μάθεις τι συνέβη, έχει ήδη συμβεί. Όταν αντιδράσεις, είναι ήδη late. Διοικείς τον περασμένο μήνα.",
  },
  {
    n: "03",
    title: "Ο πελάτης μαθαίνει τελευταίος.",
    body: "Ο διευθυντής αποθήκης ξέρει το stock. Ο πωλητής όχι. Ο πελάτης παραγγέλνει κάτι που δεν υπάρχει — και φεύγει.",
  },
  {
    n: "04",
    title: "Σου είπαν ότι το AI θα σε σώσει.",
    body: "Σου έδωσαν ένα chatbot. Όχι νοημοσύνη — ένα πεδίο εισαγωγής με αυτοπεποίθηση. Δεν είναι το ίδιο πράγμα.",
  },
] as const

export const MODULES = [
  {
    code: "AGT-01",
    name: "Sales Agent",
    promise: "Στέλνει προσφορές. Κάνει follow-up. Κλείνει.",
    body: "Διαβάζει το pipeline σου, βαθμολογεί leads, γράφει εξατομικευμένες προσφορές, κάνει follow-up στους χλιαρούς, ειδοποιεί εσένα μόνο για όσους πρέπει να μιλήσεις προσωπικά.",
  },
  {
    code: "AGT-02",
    name: "Operations Agent",
    promise: "Παραγγελίες, αποθέματα, αναπληρώσεις — μόνος του.",
    body: "Παρακολουθεί stock σε πραγματικό χρόνο, προβλέπει ζήτηση, κάνει αυτόματες αναπληρώσεις, διαπραγματεύεται με προμηθευτές. Αν χρειαστεί έγκριση, σε ρωτάει σε μία πρόταση.",
  },
  {
    code: "AGT-03",
    name: "Finance Agent",
    promise: "Cash flow, τιμολόγηση, εισπράξεις. Χωρίς ξενύχτι.",
    body: "Προβλέπει ταμειακές ροές, εκδίδει παραστατικά, κυνηγάει εισπράξεις, εντοπίζει ασυνήθιστες κινήσεις, σου παρουσιάζει τι έχεις πραγματικά να ξοδέψεις.",
  },
  {
    code: "AGT-04",
    name: "Insights Agent",
    promise: "Ρώτα την επιχείρησή σου. Σου απαντάει.",
    body: "«Πόσα πούλησα σε retailers στη Β. Ελλάδα τον Μάρτιο, εκτός Α κατηγορίας;» Σου απαντάει σε δευτερόλεπτα — με γραφήματα, όχι με 4 διαφορετικά exports.",
  },
  {
    code: "AGT-05",
    name: "Workflow Agent",
    promise: "Φτιάξε αυτοματισμούς λέγοντας τι θες.",
    body: "Σχεδιάζεις διαδικασίες με κουβέντα, όχι με κώδικα. Ο agent τις εκτελεί μέσα από όλα τα συστήματά σου, στέλνει emails, ενημερώνει στήλες, κάνει εγκρίσεις.",
  },
  {
    code: "AGT-06",
    name: "Compliance Agent",
    promise: "Ίχνη, ανωμαλίες, έλεγχοι. Ασφαλώς.",
    body: "Κρατάει πλήρες audit trail κάθε action, εντοπίζει ασυνήθιστα μοτίβα, παρακολουθεί ρυθμιστικές αλλαγές, σε ειδοποιεί πριν γίνει πρόβλημα.",
  },
] as const

export const CONNECTORS = [
  "Entersoft",
  "Softone",
  "SAP",
  "Microsoft Dynamics",
  "Oracle NetSuite",
  "Singular",
  "Epsilon Net",
  "Megasoft",
] as const

export const FUTURE_LINES = [
  "In 2030, businesses won't have software.",
  "They'll have intelligence.",
  "Όχι chatbots. Όχι dashboards.",
  "Συστήματα που σκέφτονται μαζί σου.",
] as const

export const FOOTER_STATUS = [
  { label: "neural-core", value: "online" },
  { label: "agents", value: "6 / 12 ready" },
  { label: "uptime", value: "99.97%" },
  { label: "version", value: "0.1.α" },
] as const
