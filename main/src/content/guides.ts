import type { Localized } from "./types"

type Step = { title: Localized; action: Localized; check: Localized; prompt?: Localized; command?: string; link?: { url: string; label: string } }
export type Guide = { title: Localized; intro: Localized; kind: "steps" | "choices"; steps: Step[] }
const l = (nl: string, en: string): Localized => ({ nl, en })

export const workflowGuide: Guide = {
  title: l("Zo zet ik mijn AI-werkwijze op", "How I set up my AI workflow"),
  intro: l("Mijn dagelijkse werkwijze in Codex en Claude Code. Kies de aanpak per project, zet lokale en gratis modellen klaar en controleer met echte voorbeelden of je werk beter is.", "My everyday workflow in Codex and Claude Code. Choose an approach for the project, set up local and free models, and use real examples to check that your work improved."),
  kind: "steps",
  steps: [
    { title: l("Kies de aanpak per project", "Choose the workflow for the project"),
      action: l("Ik zet mijn regels in AGENTS.md voor Codex en CLAUDE.md voor Claude Code. Voor schoolprojecten doorloop ik Brainstorming, Writing Plans, Executing Plans en Test-Driven Development. Voor een hackathon kies ik Ponytail en Incremental Implementation. Een bestaande bug begint met Systematic Debugging. Bij een langer lopend product bespreek ik het domein met Grill With Docs, schrijf ik een spec met To Spec en splits ik het werk met To Tickets.", "I keep my rules in AGENTS.md for Codex and CLAUDE.md for Claude Code. For school projects I use Brainstorming, Writing Plans, Executing Plans, and Test-Driven Development. For hackathons I choose Ponytail and Incremental Implementation. An existing bug starts with Systematic Debugging. On a longer-lived product I use Grill With Docs to clarify the domain, To Spec to capture requirements, and To Tickets to split the work."),
      prompt: l("Lees de projectregels, bepaal de flow en geef drie acceptatiecriteria. Wacht op mijn go vóór je iets aanpast.", "Read the project rules, choose the workflow, and give me three acceptance criteria. Wait for my go before editing."),
      check: l("Laat de agent eerst het projecttype en de eerstvolgende stap noemen. Laat hem bij een nieuwe feature de acceptatiecriteria opschrijven.", "Ask the agent to name the project type and its next action first. For a new feature, have it write down the acceptance criteria."),
      link: { url: "https://github.com/obra/superpowers", label: "Superpowers" } },
    { title: l("Verdeel het werk over modellen", "Divide work across models"),
      action: l("Codex of Claude houdt de hoofdtaak en beoordeelt het eindresultaat. In Claude Code kies ik Haiku voor korte zoek- of leesklussen, Sonnet voor implementatie en browserchecks en Opus voor lastige beslissingen of een gevraagde eindreview. In Codex gebruik ik hetzelfde onderscheid tussen een lichte helper en het hoofdmodel. Lange lokale logs laat ik samenvatten via Houtini met een klein Ollama-model. Exacte cijfers, wijzigingen en conclusies verifieer ik in de oorspronkelijke bron.", "Codex or Claude owns the task and assesses the result. In Claude Code I pick Haiku for short search or reading tasks, Sonnet for implementation and browser checks, and Opus for difficult decisions or a requested final review. In Codex I use the same split between a lightweight helper and the lead model. Houtini summarizes long local logs with a small Ollama model. I verify exact figures, changes, and conclusions against the original source."),
      check: l("Delegeer één zoekvraag met een scherp resultaat, zoals een bestandsnaam en regelnummer. Controleer het resultaat in de repo.", "Delegate one lookup with a precise result, such as a file and line number. Check the result in the repository.") },
    { title: l("Koppel een lokaal model", "Connect a local model"),
      action: l("Start Ollama en haal een klein model op. Registreer Houtini LM in Codex of Claude Code met je Ollama-adres en modelnaam. De handleiding toont de registratie voor beide clients.", "Start Ollama and pull a small model. Register Houtini LM in Codex or Claude Code with your Ollama address and model name. The guide covers both clients."),
      command: "ollama pull gemma3:4b",
      check: l("Vraag de Houtini discover-tool welk model actief is. Laat de helper daarna drie fictieve logregels samenvatten.", "Ask the Houtini discover tool which model is active. Then have the helper summarize three fictional log lines."),
      link: { url: "https://www.npmjs.com/package/@houtini/lm", label: "Houtini LM" } },
    { title: l("Debug en verifieer", "Debug and verify"),
      action: l("Installeer Superpowers via de instructies voor je editor. Gebruik Systematic Debugging om een fout te reproduceren en de oorzaak te vinden. Gebruik Verification Before Completion om met een verse testuitvoer te laten zien dat de fix werkt.", "Install Superpowers using the instructions for your editor. Use Systematic Debugging to reproduce a failure and isolate its cause. Use Verification Before Completion to demonstrate the fix with fresh test output."),
      check: l("Kun je één mislukte test vóór de fix en één geslaagde test erna aanwijzen?", "Can you point to one failing test before the fix and one passing test afterward?"),
      link: { url: "https://github.com/obra/superpowers", label: "Superpowers" } },
    { title: l("Ontwerp, bouw en test een interface", "Design, build, and test an interface"),
      action: l("Ik gebruik UI UX Pro Max bij visuele keuzes, Impeccable voor kritiek op een bestaande UI en Make Interfaces Feel Better voor interactiedetails. Met Break UI geef ik een scherm lange of onverwachte waarden. De ingebouwde browser gebruik ik met UI Check All Widths. Accessibility komt erbij voor toetsenbord, focus, contrast en labels. Voor een architectuur of workflow gebruik ik Archify.", "I use UI UX Pro Max for visual decisions, Impeccable to critique an existing UI, and Make Interfaces Feel Better for interaction details. Break UI feeds a screen long or unexpected values. I use the built-in browser with UI Check All Widths. Accessibility covers keyboard access, focus, contrast, and labels. I use Archify to explain an architecture or workflow."),
      prompt: l("Test de normale flow en de langste labels op 375, 768 en 1280 px. Controleer focus en vermeld per breedte wat je echt gezien hebt.", "Test the normal flow and longest labels at 375, 768, and 1280 px. Check focus and report what you actually observed at each width."),
      check: l("Open dezelfde flow op 375, 768 en 1280 px. Probeer een lange titel en voer de belangrijkste actie met het toetsenbord uit.", "Open the same flow at 375, 768, and 1280 px. Try a long title and perform the main action with the keyboard."),
      link: { url: "https://github.com/tt-a1i/archify", label: "Archify" } },
    { title: l("Gebruik de juiste skill voor dagelijkse taken", "Choose a skill for everyday work"),
      action: l("Ik pak Obsidian-context op met TVerse Brain en vat beslissingen samen in een projecthandoff als ik daarom vraag. Schedule helpt bij agenda en deadlines. Voor documenten kies ik een passende Docs-, PDF-, PowerPoint- of spreadsheetworkflow. Voor extern onderzoek gebruik ik Deep Research wanneer meerdere bronnen vergeleken moeten worden. Met Brag maak ik een korte productdemo met synthetische data. Met Caveman Commit maak ik een kort commitbericht zodra ik vraag om te committen.", "I load Obsidian context with TVerse Brain and record decisions in a project handoff when asked. Schedule helps with calendar events and deadlines. For documents I choose the relevant Docs, PDF, PowerPoint, or spreadsheet workflow. I use Deep Research to compare multiple external sources. Brag makes short product demos with synthetic data. Caveman Commit produces concise commit messages when I ask for a commit."),
      check: l("Laat de agent zeggen welk bestand of welke bron hij gebruikt en welk concreet resultaat je na afloop kunt openen.", "Ask the agent to name the file or source it uses and what concrete result you can open afterward.") },
    { title: l("Vergelijk op dezelfde voorbeelden", "Compare using the same examples"),
      action: l("Ik bewaarde de bestaande Mind-kaarten en draaide tien reels opnieuw. Eén overzicht van tien hero-secties werd een kaart over één voorbeeldsite. De eerste run vond twee van zeven bekende repo’s. Dat gaf mij vaste controles voor de volgende proef.", "I saved the existing Mind cards and reran ten reels. One roundup of ten hero sections became a card about a single example site. The first run found two of seven known repositories. Those failures gave me fixed checks for the next trial."),
      prompt: l("Gebruik voor oud en nieuw dezelfde invoer. Rapporteer per voorbeeld de juiste feiten, gemiste feiten, bronlinks en verwerkingstijd.", "Use the same inputs for old and new. For each example report correct facts, missing facts, source links, and runtime."),
      check: l("Beoordeel oud en nieuw per reel op onderwerp, concrete inzichten en correcte repo’s.", "Compare old and new per reel for the main subject, concrete takeaways, and correct repositories.") },
    { title: l("Optioneel: voeg een cloudhelper toe", "Optional: add a cloud helper"),
      action: l("Maak een aparte OpenRouter-sleutel. Bewaar die als gebruikersgeheim en geef hem via de omgeving door aan je MCP-server. Mijn Python-helper leest HOUTINI_OPENROUTER_KEY uit de Windows-gebruikersomgeving en exposeert alleen een teksttool in Codex en Claude Code. Hij pint nvidia/nemotron-3.5-super-vl:free en zet de maximale invoer- en uitvoerprijs op $0. Geef alleen expliciet goedgekeurde openbare tekst mee. Bij een limietmelding wacht ik of gebruik ik Ollama.", "Create a separate OpenRouter key. Store it as a user secret and pass it to your MCP server through the environment. My Python helper reads HOUTINI_OPENROUTER_KEY from the Windows user environment and exposes a single text tool in Codex and Claude Code. It pins nvidia/nemotron-3.5-super-vl:free and caps input and output prices at $0. Send only explicitly approved public text. If the free endpoint hits a limit, I wait or use Ollama."),
      prompt: l("Gebruik de gratis OpenRouter-helper voor deze openbare release notes. Geef drie wijzigingen terug en noem het gebruikte model.", "Use the free OpenRouter helper for these public release notes. Return three changes and name the model used."),
      check: l("Test met openbare release notes en kijk welk model antwoordt.", "Try it on public release notes and check which model responds."),
      link: { url: "https://openrouter.ai/collections/free-models", label: "OpenRouter" } },
    { title: l("Leg beslissingen en open punten vast", "Record decisions and open items"),
      action: l("Bij een overdracht noteer ik doel, gekozen aanpak, uitgevoerde tests en de eerstvolgende stap. Voor een compleet beeld voeg ik een Archify-schema toe. Ik vraag codereview, Security Review of vereenvoudiging expliciet aan. In gezamenlijke schoolrepositories houd ik persoonlijke AI-plannen en handoffs lokaal.", "For a handoff I capture the goal, chosen approach, tests run, and next action. I add an Archify diagram when a system needs a visual explanation. I explicitly request code review, security review, or simplification. In shared school repositories I keep personal AI plans and handoffs local."),
      check: l("Kan iemand de volgende stap uitvoeren met alleen de handoff, het project en de gelinkte bronnen?", "Can someone carry out the next step using only the handoff, the project, and the linked sources?"),
      link: { url: "https://github.com/tt-a1i/archify", label: "Archify" } },
  ],
}

export function workflowGuideStep(value: string | string[] | undefined) {
  const step = typeof value === "string" && /^\d+$/.test(value) ? Number(value) - 1 : 0
  return step >= 0 && step < workflowGuide.steps.length ? step : 0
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
