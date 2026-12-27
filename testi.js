/* Testi propri dell'app: ipotesi AHDI, dieta e monitoraggio per gruppo */
window.TESTI = {
ahdi: {
  tesi: "Nelle malattie immuno-mediate croniche il sistema immunitario non commette un errore di riconoscimento. Riconosce correttamente una struttura che, nella sede, nella forma o nella quantità in cui la incontra, non ha mai imparato a tollerare. La risposta continua perché quella struttura continua a essere esposta.",
  sigla: "AHDI è la sigla inglese di Antigenic Homeostasis Driven Immunopathology, cioè immunopatologia guidata dall'omeostasi antigenica.",
  self: [
    ["Il self anatomico", "È tutto ciò che le cellule di una persona producono. Una proteina codificata dal suo genoma le appartiene dovunque si trovi."],
    ["Il self immunologico", "È soltanto ciò che il sistema immunitario ha incontrato durante la propria educazione, soprattutto nel timo, nella forma e nella sede in cui lo ha incontrato."]
  ],
  fuori: "Le due categorie coincidono quasi sempre, ma non per le strutture che durante quell'educazione stavano chiuse: dentro il nucleo delle cellule, dentro i mitocondri, dentro il follicolo tiroideo, dentro la cartilagine profonda, oltre la barriera che protegge il sistema nervoso. Il sistema immunitario non registra di chi sia una struttura: registra dove si trova, in che forma e per quanto tempo. «Fuori» non significa fuori dal corpo, ma fuori dal compartimento in cui quella struttura è obbligata a stare. Gli anticorpi che si trovano in queste malattie, quindi, non documentano un errore: indicano quale struttura sia stata esposta, e dove cercare.",
  modi: [
    ["RIL","Rilascio","Materiale che esce dall'interno di una cellula o di una matrice.","Un ladro rovescia i cassetti sul pavimento. La padrona di casa, al suo ritorno, riconosce gli oggetti come suoi, uno per uno: non sono cambiati, è che qualcuno ha aperto i cassetti."],
    ["CLE","Difettosa clearance","Materiale rilasciato che non viene portato via.","La spazzatura del condominio è conferita in regola nell'area del cortile, ma il servizio di raccolta non passa più. Il portiere la vede ogni mattina, ma portarla via non è compito suo."],
    ["LOC","Localizzazione anomala","Una struttura che si trova in un compartimento che non è il suo.","Sul tagliere di una cucina il coltello è un utensile; nella tasca di qualcuno, per strada, è un'arma. Il coltello è lo stesso: è cambiato il posto."],
    ["MOD","Modificazione molecolare","Un cambiamento chimico che altera la forma con cui una proteina viene riconosciuta, come la trasformazione dell'arginina in citrullina.","Un condomino passa davanti al portiere col volto mascherato. Il portiere lo ferma, ed è giusto che lo fermi: ciò che vede non corrisponde a nessuno dei volti che ha imparato a conoscere."],
    ["PRC","Processamento anomalo","Una proteina tagliata in punti diversi dal consueto, con frammenti che il repertorio non ha mai incontrato.","La redazione taglia ogni giorno il giornale con le stesse forbici, lungo le pieghe del foglio. Un giorno il giornale arriva bagnato: il contenuto è identico, ma le pieghe si spostano e compaiono ritagli che nessuno aveva mai letto."],
    ["MHC","Presentazione anomala","Le molecole che presentano l'antigene compaiono in cellule o in condizioni in cui normalmente non ci sono.","La cucina è il tessuto, la pietanza il frammento di proteina, il cameriere la cellula che presenta, il piatto la molecola HLA. La forma del piatto decide come la pietanza viene presentata, non se in cucina ci sia del cibo."],
    ["PER","Persistenza","L'esposizione che non finisce. È la modalità che trasforma un episodio in una malattia cronica.","L'allarme antincendio suona di continuo. Si può discutere se sia troppo sensibile, e lo si può staccare; ma prima conviene controllare se qualcuno stia continuando ad appiccare il fuoco."]
  ],
  modiNota: "Le prime sei modalità dicono che cosa diventa visibile; la settima dice per quanto tempo. Sei di esse sono fisiologia già descritta nei manuali di immunologia: l'ipotesi AHDI le riunisce e le legge come le vie per cui una struttura diventa visibile.",
  aia: "La risposta contro il materiale esposto produce infiammazione; l'infiammazione danneggia altre cellule; il danno espone altro materiale; il nuovo materiale alimenta la risposta. È l'amplificazione immunitaria autoalimentata, AIA. Spiega perché una malattia, una volta avviata, può proseguire anche quando l'evento che l'ha accesa non è più riconoscibile, senza che in alcun punto serva postulare un errore.",
  aiaPassi: ["Materiale esposto","Risposta e infiammazione","Danno di altre cellule","Nuovo materiale esposto"],
  cause: [
    ["Chimiche","Farmaci, metalli, molecole industriali e additivi che si legano alle proteine e ne modificano la forma."],
    ["Fisiche","Trauma ripetuto, raggi ultravioletti, stress meccanico sulle pareti dei vasi: aprono compartimenti senza modificare nulla."],
    ["Biologiche","Microrganismi, e fra questi soprattutto i virus che persistono nelle cellule, come il virus di Epstein-Barr e gli altri herpesvirus."],
    ["Distress psicologico persistente","Modifica l'assetto ormonale e la permeabilità delle barriere. Non è una fonte di antigene: accompagna la malattia in qualunque gruppo, e per questo lo si cerca in ogni paziente."]
  ],
  causeNota: "Le quattro famiglie hanno in comune la caratteristica che conta: possono persistere.",
  hla: "Le molecole HLA presentano i frammenti delle proteine al sistema immunitario. Sono una condizione necessaria, non una causa: decidono come un frammento viene presentato, non se il frammento c'è. Senza ossigeno una casa non brucia, ma nessuno indica l'ossigeno come causa dell'incendio. Gli assetti HLA-DQ2 e HLA-DQ8 sono presenti in circa un terzo della popolazione, la celiachia riguarda circa una persona su cento: la differenza la fa il glutine.",
  mim: "Il mimetismo molecolare, cioè l'idea che la risposta contro un microrganismo colpisca per somiglianza una struttura dell'organismo, non distingue il malato dal sano: ogni recettore dei linfociti T riconosce per natura un numero enorme di frammenti diversi, e la somiglianza è la condizione ordinaria di tutti. A decidere sono la persistenza della fonte, la modificazione chimica che rende stabile il legame e i segnali di danno che accompagnano l'incontro.",
  asse2: "Esiste un secondo asse, che non contraddice il primo: un difetto genetico identificato della capacità di fermare la risposta, di cui la sindrome IPEX è il modello. Sono malattie rare di causa genetica; anche in esse, una volta cominciato il danno, la via diventa comune.",
  gruppiIntro: "Le malattie si raggruppano secondo la provenienza dell'antigene e la possibilità di toglierlo, cioè secondo la leva terapeutica di cui il medico dispone. La leva decresce dal primo al sesto gruppo.",
  celiachia: "La celiachia mostra che cosa accade quando la struttura riconosciuta è nota e la sua fonte si può togliere. Tolto il glutine, gli anticorpi diventano indosabili, la mucosa si ricostruisce e i sintomi scompaiono: è una restitutio ad integrum, un'assenza di malattia che non è parziale e non è provvisoria. Il celiaco resta il custode del proprio stato di salute, perché se l'antigene ritorna la malattia si rifà. La celiachia non è un'eccezione: è il caso in cui il principio è stato applicato prima di avere un nome.",
  terapia: "Il sistema immunitario non va fermato, ma aiutato a finire il lavoro. La terapia agisce sulla fonte dell'antigene e sulle condizioni in cui viene prodotto: dove la fonte si può togliere, la si toglie; dove non si può, si riduce il carico e si spegne l'amplificazione. Questa impostazione si colloca accanto alla terapia in corso, e la decisione resta del medico che ha in carico il paziente."
},
escl: {
 prem: "Anche queste malattie rientrano nell'ipotesi AHDI. In tutte, qualunque sia ciò che le ha avviate, l'infiammazione danneggia le cellule, il danno espone altro materiale e il nuovo materiale alimenta la risposta: è il circuito dell'amplificazione immunitaria autoalimentata, l'AIA, che fa parte integrante dell'AHDI. Ciò che cambia è il contesto, e con il contesto la possibilità di un intervento risolutivo: dove la causa è genetica o non è stata ancora identificata, non c'è una fonte da togliere. L'intervento terapeutico si estende comunque anche a queste malattie, perché agisce sul circuito che le accomuna a tutte le altre.",
 1: "Anche questa malattia rientra nell'AHDI. Il difetto genetico riguarda il freno della risposta, non l'antigene: il materiale è al suo posto e viene rimosso regolarmente, ma quando la risposta parte non si ferma. Da quel momento il percorso è quello di tutte le malattie immuno-mediate: l'infiammazione danneggia le cellule, il danno espone altro materiale e il circuito dell'amplificazione immunitaria autoalimentata (AIA) si mantiene da sé. Sulla causa genetica la terapia non agisce; agisce sul circuito, che è comune a tutte.",
 2: "Anche questa malattia rientra nell'AHDI. Ciò che la avvia è un meccanismo già conosciuto, diverso dall'esposizione di una struttura dell'organismo. L'infiammazione che ne segue, però, danneggia i tessuti, espone materiale e alimenta il circuito dell'amplificazione immunitaria autoalimentata (AIA). Accanto alla terapia propria del meccanismo d'innesco, l'impostazione AHDI agisce su quel circuito.",
 3: "Anche questa malattia rientra nell'AHDI. La struttura che il sistema immunitario riconosce non è stata ancora identificata, e per questo non c'è ancora una fonte da togliere. Il circuito dell'amplificazione immunitaria autoalimentata (AIA) è presente come in tutte le malattie immuno-mediate, e su quello si interviene. Il giorno in cui l'antigene sarà identificato, la malattia passerà al gruppo della sua fonte, con una terapia più diretta.",
 4: "Episclerite e sclerite rientrano nell'AHDI come manifestazioni di un'altra malattia immuno-mediata. Quando la malattia di fondo viene trovata, la terapia segue il gruppo di quella malattia; finché non viene trovata, si interviene sul circuito dell'amplificazione immunitaria autoalimentata (AIA)."
},
opere: {
 libri: [
  ["I","Oltre il paradigma autoimmune","L'ipotesi AHDI","Oltre il paradigma autoimmune Trovato","it","cover-1.jpg"],
  ["II","L'antigene nascosto","Aterosclerosi, steatoepatite, BPCO, artrosi e l'ipotesi AHDI","L'antigene nascosto Trovato","it","cover-2.jpg"],
  ["III","Perché invecchiamo?","Quando smettiamo di eliminare ciò che si è danneggiato · L'ipotesi AHDI","Perché invecchiamo Trovato AHDI","it","cover-3.jpg"],
  ["IV","Prima che cominci","L'ipotesi AHDI e una proposta terapeutica per l'Artrite Reumatoide","Prima che cominci Trovato AHDI","it","cover-4.jpg"],
  ["V","Nessun errore di riconoscimento","Quarantanove malattie immuno-mediate dimostrano l'ipotesi AHDI","Nessun errore di riconoscimento Trovato","it","cover-5.jpg"],
  ["5","No Recognition Error","Studies in Immunopathology · The AHDI Hypothesis · edizione inglese del quinto volume","No Recognition Error Trovato","en","cover-5en.jpg"]
 ],
 preprint: [
  ["1","Antigenic homeostasis disruption as the primary event in immune-mediated disease","10.5281/zenodo.23086796"],
  ["2","An admission framework for antigen-driven chronic disease","10.5281/zenodo.23207703"],
  ["3","Maps and Clocks in the Ageing Artery, Skin and Brain","10.5281/zenodo.23298999"],
  ["4","Upstream of the immune response: beta-hydroxybutyrate in preclinical rheumatoid arthritis","10.5281/zenodo.23482563"],
  ["5","No Recognition Error: A Matrix of Forty-Nine Immune-Mediated Diseases","10.5281/zenodo.23822867"],
  ["6","When Immune-Mediated Disease Can Resolve: Stratification by Antigen Source and an Umbrella Protocol with Subtraction as a Diagnostic Endpoint","10.5281/zenodo.24426540"],
  ["7","Persistence Without the Persistent: A carbon–phosphorus bond as a candidate residual antigenic disturbance after parasitic infection","10.5281/zenodo.24900770"]
 ]
},
dieta: {
 1: {t:"Dieta senza glutine", r:[["Carboidrati",55],["Proteine",20],["Lipidi",25]], x:"Nel primo gruppo la dieta toglie l'antigene, quando l'antigene è un alimento. Si toglie per intero: una sottrazione parziale non è una sottrazione a metà, è una sottrazione non eseguita. La dieta si consegna con la giornata tipo e le grammature, non con un elenco di cibi permessi e proibiti."},
 2: {t:"Dieta senza glutine e senza caseina", r:[["Carboidrati",55],["Proteine",20],["Lipidi",25]], x:"Nel secondo gruppo l'antigene appartiene all'agente infettivo, e a toglierlo è la terapia dell'infezione. La dieta ha due compiti: non aggravare la situazione infettiva, e prevenire gli eventi molecolari che, finita l'infezione, ostacolerebbero il ritorno all'omeostasi."},
 3: {t:"Chetogenica, poi chetogenica leggera, poi a basso contenuto di carboidrati", fasi:[
     ["Prima fase · un mese","Dieta chetogenica",[["Carboidrati",10],["Proteine",25],["Lipidi",65]],"Chetonemia ogni quindici giorni, valore atteso fra 1 e 2 mmol/l. Beta-idrossibutirrato associato."],
     ["Seconda fase · discesa graduale","Chetogenica leggera",[["Carboidrati",20],["Proteine",25],["Lipidi",55]],"La quota proteica resta la stessa; dieci punti passano dai lipidi ai carboidrati."],
     ["Terza fase · mantenimento","Basso contenuto di carboidrati",[["Carboidrati",40],["Proteine",25],["Lipidi",35]],"Beta-idrossibutirrato a una dose non superiore a 10 grammi al giorno."]],
   x:"Nel terzo gruppo l'antigene è una molecola dell'organismo modificata dal metabolismo del tessuto infiammato, e la dieta agisce sulle condizioni in cui quella modificazione avviene. Il passaggio da una fase all'altra non segue un calendario fisso: si regola sui risultati clinici del singolo paziente."},
 4: {t:"Dieta senza glutine e senza caseina", r:[["Carboidrati",55],["Proteine",20],["Lipidi",25]], x:"Nel quarto gruppo l'antigene è un tessuto reso visibile da un trauma, un intervento o una lesione, e la dieta non può toglierlo. Il suo compito è rimuovere gli errori alimentari che potrebbero aggravare la malattia."},
 5: {t:"Dieta senza glutine e senza caseina", r:[["Carboidrati",55],["Proteine",20],["Lipidi",25]], x:"Nel quinto gruppo l'antigene viene dai detriti delle cellule che muoiono ogni giorno e non vengono eliminati in tempo. La dieta non toglie l'antigene: rimuove gli errori alimentari che potrebbero aggravare la malattia."},
 6: {t:"Dieta senza glutine e senza caseina", r:[["Carboidrati",55],["Proteine",20],["Lipidi",25]], x:"Nel sesto gruppo la dieta mira a rimuovere quanto meglio possibile gli errori alimentari che potrebbero aggravare la malattia, insieme al beta-idrossibutirrato che agisce sull'inflammasoma NLRP3."}
},
dietaNota: "Le diete si personalizzano sul paziente, in sua presenza, a partire dalle sue abitudini e dalla sua anamnesi alimentare. Le giornate tipo per gruppo sono compilate dal dott. Marco Rosario Trovato, biologo nutrizionista.",
mon: {
 principio: "Si misura ciò che dice se la fonte si sta riducendo e se il circuito si sta spegnendo, non soltanto come si sente il paziente: migliorano anche le malattie che proseguono.",
 famiglie: [
   ["Marcatori dell'esposizione","Dicono se la fonte è stata davvero tolta. Dove esistono, sono la misura più diretta."],
   ["Indici dell'infiammazione","Dicono se il processo sta ancora lavorando: emocromo, VES, PCR ad alta sensibilità, complemento."],
   ["Parametri metabolici","Riguardano la reazione su cui si sta agendo; nel terzo gruppo ne fa parte la chetonemia."],
   ["Indici dell'organo colpito","Dicono che cosa accade nella sede della malattia."]],
 piu: "Si annotano anche due misure che non stanno su nessun referto: la frequenza e l'intensità delle riacutizzazioni, e la velocità con cui il danno progredisce dove un danno è in corso.",
 controlli: [
   ["Primo controllo","Verifica che la terapia sia stata eseguita, non che abbia funzionato: aderenza, tollerabilità, e la misura che lo documenta. Non si cambia la terapia; si corregge solo ciò che impedisce di seguirla."],
   ["Secondo controllo","Verifica il movimento. Si ripetono gli indici scelti e si confrontano con quelli di partenza, cercando una direzione e non un valore: una discesa iniziata conta più di una discesa completata."],
   ["Terzo controllo","Verifica l'esito e decide: proseguire, modificare lo schema, oppure riconoscere che il percorso non ha dato ciò che ci si attendeva."]],
 calendario: "La distanza fra i tre controlli dipende dal tessuto e dallo stadio: un epitelio intestinale, una tiroide e una guaina mielinica hanno tempi diversi. I tre momenti si fissano prima di cominciare e si consegnano per iscritto al paziente, perché una terapia che non si misura non si corregge, e una terapia che non si corregge viene abbandonata.",
 ripete: [
   ["Si ripetono a ogni controllo","Emocromo, VES, PCR ad alta sensibilità, complemento nelle malattie che lo consumano, funzionalità epatica e renale, esame delle urine con proteinuria. Contano per l'andamento più che per il singolo valore."],
   ["Si ripetono dopo un intervento","Gli esami della fonte e del terreno: la ricerca dei parassiti dopo il trattamento, gli anticorpi anti-transglutaminasi dopo l'inizio della dieta, la carica virale dove una riattivazione era documentata; glicemia, emoglobina glicata, insulinemia e micronutrienti dopo un intervento metabolico."],
   ["Non si ripetono","ANA, ENA, anticorpi antitiroide, tipizzazione HLA: servono a stabilire una direzione e non cambiano con l'attività della malattia. Ripeterli produce variazioni senza significato."]],
 gruppo: {
   1: ["Il marcatore che conta è quello dell'esposizione","Il primo controllo ricostruisce i pasti con l'anamnesi alimentare, invece di chiedere al paziente se ha seguito la dieta. Dove esiste un anticorpo legato alla fonte, come gli anti-transglutaminasi nella celiachia, è il suo calo a dire che la sottrazione è completa. Il tempo per vedere il risultato dipende dal rinnovo del tessuto: se al controllo programmato nulla si è mosso, non si prolunga l'attesa indefinitamente."],
   2: ["Il marcatore che conta è l'eradicazione","Si documenta che l'agente è stato eliminato: test del respiro, carica virale, sierologie ripetute dove hanno senso. Il tempo è quello della terapia antinfettiva. Se l'agente è eliminato e la malattia continua, si cerca ciò che dell'agente è rimasto nei tessuti."],
   3: ["Il marcatore che conta è la chetonemia","Durante la dieta chetogenica la chetonemia si misura ogni quindici giorni, con un valore atteso fra 1 e 2 mmol/l: è l'esame che dice se la terapia viene davvero eseguita. Il primo risultato clinico si guarda alla fine del primo mese. Si seguono anche glicemia, insulinemia, assetto lipidico e gli indici dell'organo colpito."],
   4: ["Il marcatore che conta è il tempo della riparazione","L'esposizione si chiude con i tempi di riparazione del tessuto, che sono quelli della chirurgia e della guarigione, non quelli di un farmaco. Si seguono gli indici dell'organo colpito e la data dell'evento, che dice se la risposta si sta esaurendo nei tempi attesi."],
   5: ["Il marcatore che conta sono le riacutizzazioni","L'obiettivo è ridurre il carico da smaltire, non eliminarlo. Il risultato si misura sulla frequenza e sull'intensità delle riacutizzazioni più che sulla scomparsa degli indici; si seguono complemento, anti-dsDNA, esame delle urine con proteinuria."],
   6: ["Il marcatore che conta è il danno che non si aggiunge","Si seguono gli indicatori dell'infiammazione di fondo, gli indici del danno d'organo e la frequenza delle riacutizzazioni. Si torna periodicamente sulla fonte: se un giorno la struttura riconosciuta viene identificata, il paziente cambia gruppo e il percorso ricomincia."]
 },
 nulla: [
   ["La fonte è stata tolta solo in parte","È la causa più frequente, soprattutto nel primo gruppo. Si riprende l'anamnesi alimentare con il modello a blocchi invece di chiedere al paziente se ha seguito la dieta."],
   ["C'è una seconda fonte non cercata","Si verificano, una per una, le sostanze o gli agenti possibili. Un paziente può avere due fonti, e toglierne una lascia la malattia dove stava."],
   ["Lo stadio è più avanzato del previsto","Se la fonte è stata davvero tolta e l'attività non si è mossa, il circuito si è chiuso su se stesso: all'impostazione del gruppo si affianca quella che riduce l'amplificazione."],
   ["Il gruppo era sbagliato","Si considera per ultimo. Si rileggono le modalità della malattia e si esplora quella non esplorata: una molecola che sembrava modificata da una sostanza esterna può esserlo da una reazione interna."]]
},
nonprom: "Questa impostazione non sostituisce la terapia in corso: si colloca accanto, e la decisione resta del medico che ha in carico il paziente. Il risultato dipende dal gruppo e dallo stadio: nel primo gruppo, all'inizio, togliere l'antigene porta alla risoluzione; nel sesto gruppo, a danno avanzato, si protegge ciò che funziona ancora."
};
