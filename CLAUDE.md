# Podcast – player personale di Mattia

App web personale per ascoltare podcast (soprattutto italiani) fuori da Spotify.
Online: https://mattiabia.github.io/Podcast/podcast.html (GitHub Pages, branch main, root)
Repo: Mattiabia/Podcast (pubblica). Lingua dell'interfaccia e dei commenti: italiano.

## File
- podcast.html – tutta l'app (HTML+CSS+JS in un file, nessuna dipendenza)
- manifest.json, sw.js, icon-192.png, icon-512.png – per installarla come app (PWA).
  sw.js è minimo: non mette nulla in cache e chiede sempre la pagina più recente.
  aggiornaApp() ricarica l'app quando sul sito c'è una versione nuova (mai durante l'ascolto).
- README.md

## Come funziona
- Elenco podcast iniziale in DEFAULT_SUBS (id, title, feed). Se cambi l'elenco,
  aumenta SUBS_VER: al primo avvio l'app sostituisce l'elenco salvato e tiene
  solo i podcast aggiunti a mano dall'utente (id "p" + timestamp).
  Attenzione: i podcast iniziali che l'utente aveva rimosso ricompaiono.
- Feed RSS letti con fetch dal browser (servono i permessi CORS):
  megaphone, anchor, cloudfront funzionano. Spreaker NO via RSS: si usa la sua API
  (feed scritto come "spreaker:<show_id>" → api.spreaker.com/v2/shows/<id>/episodes).
  Gli episodi Spreaker non hanno descrizione. I feed Spreaker trovati con Cerca
  vengono convertiti da soli in "spreaker:<show_id>".
  Kermode (rss.pdrl.fm) non era leggibile.
- Ricerca nuovi podcast: iTunes Search API (country=IT, media=podcast), che restituisce feedUrl.
- Feed ordinati per data prima di tagliare a 30 episodi (alcuni feed sono in ordine crescente).
- Dati utente in localStorage (chiavi "pod_*"): subs, subsVer, prog (avanzamento),
  queue, cache (30 min), speed, current, resume,
  sugg (suggerimenti in attesa), scartati. Restano nel singolo browser, nessuna sincronizzazione.
- Viste: Novità, I miei podcast, Coda, Cerca, Esplora. Player con −15/+30, velocità,
  ripresa da dove si era rimasti, MediaSession per i comandi dalla schermata di blocco.
- L'app può essere aperta in più copie (installata e scheda di Chrome) con la stessa memoria:
  l'avanzamento si scrive solo con setProg(), che rilegge prima di salvare; rileggi() aggiorna le altre copie.
- Un episodio risulta terminato quando manca il 3% (da 30 secondi a 2 minuti) o con "Fatto".
  A fine episodio esce dalla coda e parte il primo rimasto in coda.
- Interruzioni (altro audio, telefonata, app chiusa da Android): la chiave "resume" resta
  valorizzata se la pausa non l'ha chiesta l'utente. Al ritorno nell'app l'ascolto riparte
  5 secondi prima, entro 3 ore. Ogni pausa voluta deve passare da userPause().
  Limite del web: la pagina non sa quando finisce l'audio di un'altra app.
- Testo dei feed reso innocuo: descrizioni ripulite con DOMParser, tutto passato da esc().

## Podcast attuali (SUBS_VER=2)
Fuori da qui, Altri Orienti, Democracy, Chiedilo alla Storia, Tintoria,
Dicono che è bello al cinema, Quiet please, La Riserva, Incompetenti, Storyline,
Sveja, Full Frontal, Limes, OttolinaTV, Il Mondo, Nova Lectio,
Globo, Globally, Altre Globalizzazioni, Schermi Pericolosi, Taiwan: perché?
Categorie (costante SEZIONI, per id; cambiarla non richiede di aumentare SUBS_VER):
Mondo (esteri e geopolitica), Italia (Democracy, Sveja), Cultura (Chiedilo alla Storia, Tintoria),
Cinema, Sport. Si cambiano anche dalla pagina del podcast (campo sez, che prevale: vedi sezDi).
Chi non ha categoria, come gli aggiunti da Cerca, sta in "Altri" in fondo.
Suggerimenti (scheda Esplora): updateSugg() cerca su iTunes i TEMI all'apertura, ogni 7 giorni,
2 nuovi per tema (massimo 4 in attesa). Solo podcast in italiano, con feed leggibile dal browser,
almeno 10 episodi e l'ultimo entro 45 giorni. "Aggiungi ai miei" li mette nella sezione del tema
(campo sez); "Scarta" e "Rimuovi podcast" li salvano in scartati e non vengono più proposti.
Tolti su richiesta: Bazar Atomico, Kermode & Mayo, Y Combinator (niente podcast in inglese).

## Gusti di Mattia
- Geopolitica, tipo Limes. Gli piace tutto ciò che fa Simone Pieranni. Segue OttolinaTV.
- Non trovati con feed pubblico: ArteSettima Podcast Special, LeftTalk.
- Grafica "Vivace", scelta il 25/12/2026 al posto della palette tenue, che non piaceva:
  colori saturi e contrasto forte, ma concentrati in pochi punti; copertine grandi; schede, mai linee divisorie.
  Fondo #121212 o crema #fff6e9 (tema automatico, prefers-color-scheme). Colore per sezione (temaDi):
  Mondo blu, Italia turchese, Cultura viola, Cinema arancio, Sport verde, Altri neutro; giallo solo per la coda.
  Sui colori pieni il testo è sempre nero (--on); i colori non si usano mai per il testo.
- In cima a Novità il riquadro grande dell'episodio in corso (heroRow). Toccando una scheda si apre
  la descrizione. Le schede finite sbiadiscono. Icone SVG in ICO.

## Come lavorare
- Dopo ogni modifica: commit, push, poi controlla che la pubblicazione su GitHub
  Pages (scheda Actions) sia andata a buon fine e che il sito online mostri la nuova versione.
- Il 29/11/2026 una pubblicazione è rimasta bloccata in coda per ore e si è sbloccata
  con un nuovo commit: se il sito non si aggiorna, controlla Actions.
- Il dispositivo principale è un telefono Android con Chrome: progetta e prova pensando al mobile.
- Se un'idea ha un problema, dimmelo chiaramente prima di farla.

## Idee non ancora fatte
Download per l'ascolto offline, sincronizzazione tra dispositivi, statistiche di ascolto.
