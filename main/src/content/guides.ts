import type { Localized } from "./types"

type Step = { title: Localized; action: Localized; check: Localized; command?: string; link?: { url: string; label: string } }
export type Guide = { title: Localized; intro: Localized; kind: "steps" | "choices"; steps: Step[] }
const l = (nl: string, en: string): Localized => ({ nl, en })

export const workflowGuide: Guide = {
  title: l("Zo zet ik mijn AI-werkwijze op", "How I set up my AI workflow"),
  intro: l("Koppel een lokaal model aan je editor, voeg twee skills toe en test een concrete wijziging. Je kunt elke stap apart proberen.", "Connect a local model to your editor, add two skills, and test a real change. You can try each step independently."),
  kind: "steps",
  steps: [
    { title: l("Koppel een lokaal model", "Connect a local model"),
      action: l("Start Ollama en haal een klein model op. Registreer Houtini LM in Codex of Claude Code met je Ollama-adres en modelnaam. De handleiding toont de registratie voor beide clients.", "Start Ollama and pull a small model. Register Houtini LM in Codex or Claude Code with your Ollama address and model name. The guide covers both clients."),
      command: "ollama pull gemma3:4b",
      check: l("Vraag de Houtini discover-tool welk model actief is. Laat de helper daarna drie fictieve logregels samenvatten.", "Ask the Houtini discover tool which model is active. Then have the helper summarize three fictional log lines."),
      link: { url: "https://www.npmjs.com/package/@houtini/lm", label: "Houtini LM" } },
    { title: l("Voeg twee skills toe", "Add two skills"),
      action: l("Installeer Superpowers via de instructies voor je editor. Gebruik Systematic Debugging om een fout te reproduceren en de oorzaak te vinden. Gebruik Verification Before Completion om met een verse testuitvoer te laten zien dat de fix werkt.", "Install Superpowers using the instructions for your editor. Use Systematic Debugging to reproduce a failure and isolate its cause. Use Verification Before Completion to demonstrate the fix with fresh test output."),
      check: l("Kun je één mislukte test vóór de fix en één geslaagde test erna aanwijzen?", "Can you point to one failing test before the fix and one passing test afterward?"),
      link: { url: "https://github.com/obra/superpowers", label: "Superpowers" } },
    { title: l("Vergelijk op dezelfde voorbeelden", "Compare using the same examples"),
      action: l("Ik bewaarde de bestaande Mind-kaarten en draaide tien reels opnieuw. Eén overzicht van tien hero-secties werd een kaart over één voorbeeldsite. De eerste run vond twee van zeven bekende repo’s. Dat gaf mij vaste controles voor de volgende proef.", "I saved the existing Mind cards and reran ten reels. One roundup of ten hero sections became a card about a single example site. The first run found two of seven known repositories. Those failures gave me fixed checks for the next trial."),
      check: l("Beoordeel oud en nieuw per reel op onderwerp, concrete inzichten en correcte repo’s.", "Compare old and new per reel for the main subject, concrete takeaways, and correct repositories.") },
    { title: l("Optioneel: voeg een cloudhelper toe", "Optional: add a cloud helper"),
      action: l("Ik gebruik een aparte MCP-helper met één gratis OpenRouter-model en een prijsplafond van $0. Geef die helper alleen expliciet goedgekeurde openbare tekst. Privéwerk gaat naar de lokale route.", "I use a separate MCP helper with one free OpenRouter model and a $0 price cap. Give it explicitly approved public text. Use the local path for private work."),
      check: l("Test met openbare release notes en kijk welk model antwoordt.", "Try it on public release notes and check which model responds."),
      link: { url: "https://openrouter.ai/collections/free-models", label: "OpenRouter" } },
  ],
}

export const vinylyticsGuide: Guide = {
  title: l("Probeer Vinylytics met je eigen luistergeschiedenis", "Try Vinylytics with your own listening history"),
  intro: l("Vraag je uitgebreide luistergeschiedenis op bij Spotify. Kies daarna waar je gegevens mogen staan.", "Request your Extended Streaming History from Spotify, then choose where your data should live."),
  kind: "choices",
  steps: [
    { title: l("Browser", "Browser"),
      action: l("Open de startpagina en importeer je Spotify-export. De geschiedenis komt in de database van je huidige browserprofiel.", "Open the getting-started page and import your Spotify export. Your history goes into a database in your current browser profile."),
      check: l("Open het overzicht en controleer of de vroegste datum overeenkomt met je export.", "Open the overview and check that the earliest date matches your export."),
      link: { url: "https://vinylytics-fm.vercel.app/get-started", label: "Vinylytics" } },
    { title: l("Lokaal", "Local"),
      action: l("Installeer Node.js 22, haal de repo op en voer dit uit vanuit de projectmap. Importeer je export in de app.", "Install Node.js 22, clone the repo, and run this from the project folder. Import your export in the app."),
      command: "npm ci\nnpm run local",
      check: l("Sluit de app en open ze opnieuw. Je historie moet nog beschikbaar zijn.", "Close and reopen the app. Your history should still be available."),
      link: { url: "https://github.com/Tiebe-Vaes/vinylytics#run-locally", label: "README" } },
    { title: l("Self-hosted", "Self-hosted"),
      action: l("Volg de handleiding voor Docker of een eigen HTTPS-host met PostgreSQL. Configureer Spotify OAuth om nieuwe plays te synchroniseren en importeer je export voor oude plays.", "Follow the guide for Docker or your own HTTPS host with PostgreSQL. Configure Spotify OAuth to sync new plays and import your export to backfill older plays."),
      check: l("Speel een nieuw nummer en controleer of het na de volgende synchronisatie verschijnt.", "Play a new track and check that it appears after the next sync."),
      link: { url: "https://github.com/Tiebe-Vaes/vinylytics#set-up-a-live-copy", label: "README" } },
  ],
}
