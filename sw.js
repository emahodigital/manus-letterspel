/* Manú's Letterspel · service worker: het spel werkt zonder internet.
   - Bij de eerste keer gaan alle spelbestanden (html, css, js, beeld, stem, lettertypen, de versleutelde pakketten) in de cache.
   - Daarna komt alles uit de cache. Het spel start dus ook in vliegtuigstand.
   - Nieuwe versie: het bouwscript vult VERSIE en BESTANDEN hieronder in.
     De browser ziet dat dit bestand veranderd is. De nieuwe versie haalt eerst de kern op (alles behalve geluid en
     plaatjes) in een eigen cache en neemt het dan over op een rustig moment (js/slot.js en js/bewaar.js zeggen wanneer);
     geluid en plaatjes volgen daarna. Wat niet veranderd is komt uit de cache van de vorige versie, zonder verzoek.
     Pas als de nieuwe cache compleet is gaat de oude weg.
   - De publicatiemap (tools/bouw-publiek.py) geeft per bestand een vingerafdruk mee (MERKEN): er komt dan alleen in de
     cache wat precies klopt met de bouw, en een installatie waarvan de kern niet compleet is neemt het niet over.
   - Vangnet, alleen in de ontwikkelmap (zonder vingerafdrukken): code (html, css, js, json) wordt na het tonen op de
     achtergrond ververst. Vergeet iemand het script, dan is de nieuwe code er bij de volgende keer openen toch.
   Berichten van het spel: 'neem-over', 'vul-aan', 'stop', 'versie' en 'stand' (antwoord over de meegegeven poort). Naar het
   spel: { soort: 'ls-voortgang', versie, fase: 'kern' | 'rest' | 'kern-klaar' | 'klaar' | 'mislukt', bytes, totaal }.
   Alle paden zijn relatief aan de map van dit bestand: het werkt onder /manus-letterspel/ en onder localhost. */
'use strict';

/* --- gegenereerd door tools/maak-cachelijst.py: niet met de hand wijzigen --- */
const VERSIE = '2027-01-02-4812596104';
const GEBOUWD = '2027-01-02T06:26:25Z';
const BESTANDEN = [
  "index.html",
  "css/ouders.css",
  "css/slot.css",
  "css/spel.css",
  "fonts/andika-latin-400-normal.woff2",
  "fonts/andika-latin-700-normal.woff2",
  "fonts/baloo-2-latin-800-normal.woff2",
  "fonts/baloo-2-latin-ext-800-normal.woff2",
  "js/drie-oud.js",
  "js/drie.js",
  "js/slot.js",
  "art/boomhut/mama_sit.png",
  "art/boomhut/papa_run.png",
  "art/boomhut/papa_sit.png",
  "art/decor/cushion.png",
  "art/decor/log.png",
  "art/decor/stump.png",
  "art/decor3d/bos-liggend.jpg",
  "art/decor3d/bos-staand-780.jpg",
  "art/decor3d/bos-staand.jpg",
  "art/decor3d/dag-liggend.jpg",
  "art/decor3d/dag-staand-780.jpg",
  "art/decor3d/dag-staand.jpg",
  "art/decor3d/dorp-liggend.jpg",
  "art/decor3d/dorp-staand-780.jpg",
  "art/decor3d/dorp-staand.jpg",
  "art/decor3d/fort-liggend.jpg",
  "art/decor3d/fort-staand-780.jpg",
  "art/decor3d/fort-staand.jpg",
  "art/decor3d/kaart-herfst.jpg",
  "art/decor3d/kaart-lente.jpg",
  "art/decor3d/kaart-winter.jpg",
  "art/decor3d/kaart-zomer.jpg",
  "art/decor3d/rots-liggend.jpg",
  "art/decor3d/rots-staand-780.jpg",
  "art/decor3d/rots-staand.jpg",
  "art/decor3d/strand-liggend.jpg",
  "art/decor3d/strand-staand-780.jpg",
  "art/decor3d/strand-staand.jpg",
  "art/decor3d/tempel-liggend.jpg",
  "art/decor3d/tempel-staand-780.jpg",
  "art/decor3d/tempel-staand.jpg",
  "art/decor3d/veld-liggend.jpg",
  "art/decor3d/veld-staand-780.jpg",
  "art/decor3d/veld-staand.jpg",
  "art/figuur/kiam_run.png",
  "art/figuur/kiam_sit.png",
  "art/figuur/mama_run.png",
  "art/figuur/manu_run.png",
  "art/figuur/manu_sit.png",
  "art/figuur/nunu_run.png",
  "art/figuur/nunu_sit.png",
  "art/figuur/nunu_sleep.png",
  "art/hd/figuur/kiam_run.png",
  "art/hd/figuur/kiam_sit.png",
  "art/hd/figuur/mama_run.png",
  "art/hd/figuur/mama_sit.png",
  "art/hd/figuur/manu_run.png",
  "art/hd/figuur/manu_sit.png",
  "art/hd/figuur/nunu_run.png",
  "art/hd/figuur/nunu_sit.png",
  "art/hd/figuur/nunu_sleep.png",
  "art/hd/figuur/papa_sit.png",
  "art/hd/sticker/aap.png",
  "art/hd/sticker/acht.png",
  "art/hd/sticker/arm.png",
  "art/hd/sticker/bak.png",
  "art/hd/sticker/bal.png",
  "art/hd/sticker/been.png",
  "art/hd/sticker/beer.png",
  "art/hd/sticker/bek.png",
  "art/hd/sticker/bel.png",
  "art/hd/sticker/berg.png",
  "art/hd/sticker/bij.png",
  "art/hd/sticker/bijl.png",
  "art/hd/sticker/bloem.png",
  "art/hd/sticker/bloempot.png",
  "art/hd/sticker/boek.png",
  "art/hd/sticker/boer.png",
  "art/hd/sticker/bom.png",
  "art/hd/sticker/boog.png",
  "art/hd/sticker/boom.png",
  "art/hd/sticker/boomstam.png",
  "art/hd/sticker/boon.png",
  "art/hd/sticker/boot.png",
  "art/hd/sticker/bos.png",
  "art/hd/sticker/bot.png",
  "art/hd/sticker/brief.png",
  "art/hd/sticker/bril.png",
  "art/hd/sticker/broek.png",
  "art/hd/sticker/brug.png",
  "art/hd/sticker/bus.png",
  "art/hd/sticker/das.png",
  "art/hd/sticker/deur.png",
  "art/hd/sticker/dolfijn.png",
  "art/hd/sticker/dorp.png",
  "art/hd/sticker/draak.png",
  "art/hd/sticker/drie.png",
  "art/hd/sticker/druif.png",
  "art/hd/sticker/duif.png",
  "art/hd/sticker/duim.png",
  "art/hd/sticker/ei.png",
  "art/hd/sticker/elf.png",
  "art/hd/sticker/envelop.png",
  "art/hd/sticker/fee.png",
  "art/hd/sticker/feest.png",
  "art/hd/sticker/fiets.png",
  "art/hd/sticker/film.png",
  "art/hd/sticker/fles.png",
  "art/hd/sticker/flits.png",
  "art/hd/sticker/fluit.png",
  "art/hd/sticker/friet.png",
  "art/hd/sticker/gans.png",
  "art/hd/sticker/gat.png",
  "art/hd/sticker/geit.png",
  "art/hd/sticker/haak.png",
  "art/hd/sticker/haan.png",
  "art/hd/sticker/haas.png",
  "art/hd/sticker/hart.png",
  "art/hd/sticker/heks.png",
  "art/hd/sticker/helm.png",
  "art/hd/sticker/hout.png",
  "art/hd/sticker/huis.png",
  "art/hd/sticker/hut.png",
  "art/hd/sticker/ijs.png",
  "art/hd/sticker/ijsbeer.png",
  "art/hd/sticker/jan.png",
  "art/hd/sticker/jas.png",
  "art/hd/sticker/juf.png",
  "art/hd/sticker/jurk.png",
  "art/hd/sticker/kaars.png",
  "art/hd/sticker/kaas.png",
  "art/hd/sticker/kam.png",
  "art/hd/sticker/kap.png",
  "art/hd/sticker/kasteel.png",
  "art/hd/sticker/kat.png",
  "art/hd/sticker/kers.png",
  "art/hd/sticker/kerstboom.png",
  "art/hd/sticker/kerstman.png",
  "art/hd/sticker/kies.png",
  "art/hd/sticker/kip.png",
  "art/hd/sticker/klok.png",
  "art/hd/sticker/knie.png",
  "art/hd/sticker/koe.png",
  "art/hd/sticker/koek.png",
  "art/hd/sticker/kok.png",
  "art/hd/sticker/kom.png",
  "art/hd/sticker/kompas.png",
  "art/hd/sticker/kool.png",
  "art/hd/sticker/kop.png",
  "art/hd/sticker/kou.png",
  "art/hd/sticker/kraan.png",
  "art/hd/sticker/kreeft.png",
  "art/hd/sticker/krijt.png",
  "art/hd/sticker/kroon.png",
  "art/hd/sticker/kruis.png",
  "art/hd/sticker/laars.png",
  "art/hd/sticker/lam.png",
  "art/hd/sticker/lamp.png",
  "art/hd/sticker/maan.png",
  "art/hd/sticker/magneet.png",
  "art/hd/sticker/man.png",
  "art/hd/sticker/melk.png",
  "art/hd/sticker/mes.png",
  "art/hd/sticker/mier.png",
  "art/hd/sticker/mok.png",
  "art/hd/sticker/mug.png",
  "art/hd/sticker/muis.png",
  "art/hd/sticker/munt.png",
  "art/hd/sticker/mus.png",
  "art/hd/sticker/muur.png",
  "art/hd/sticker/nacht.png",
  "art/hd/sticker/nest.png",
  "art/hd/sticker/net.png",
  "art/hd/sticker/neus.png",
  "art/hd/sticker/noot.png",
  "art/hd/sticker/oog.png",
  "art/hd/sticker/oor.png",
  "art/hd/sticker/pan.png",
  "art/hd/sticker/pauw.png",
  "art/hd/sticker/peer.png",
  "art/hd/sticker/pen.png",
  "art/hd/sticker/pet.png",
  "art/hd/sticker/pijl.png",
  "art/hd/sticker/pin.png",
  "art/hd/sticker/pit.png",
  "art/hd/sticker/plant.png",
  "art/hd/sticker/poes.png",
  "art/hd/sticker/pompoen.png",
  "art/hd/sticker/pop.png",
  "art/hd/sticker/pot.png",
  "art/hd/sticker/prijs.png",
  "art/hd/sticker/raam.png",
  "art/hd/sticker/ram.png",
  "art/hd/sticker/rat.png",
  "art/hd/sticker/reep.png",
  "art/hd/sticker/rijst.png",
  "art/hd/sticker/ring.png",
  "art/hd/sticker/rok.png",
  "art/hd/sticker/roos.png",
  "art/hd/sticker/rots.png",
  "art/hd/sticker/rugzak.png",
  "art/hd/sticker/rups.png",
  "art/hd/sticker/sap.png",
  "art/hd/sticker/slaap.png",
  "art/hd/sticker/slak.png",
  "art/hd/sticker/slang.png",
  "art/hd/sticker/slee.png",
  "art/hd/sticker/slot.png",
  "art/hd/sticker/snoep.png",
  "art/hd/sticker/snor.png",
  "art/hd/sticker/soep.png",
  "art/hd/sticker/sok.png",
  "art/hd/sticker/spin.png",
  "art/hd/sticker/spons.png",
  "art/hd/sticker/spook.png",
  "art/hd/sticker/step.png",
  "art/hd/sticker/ster.png",
  "art/hd/sticker/stier.png",
  "art/hd/sticker/stoel.png",
  "art/hd/sticker/taart.png",
  "art/hd/sticker/tas.png",
  "art/hd/sticker/tent.png",
  "art/hd/sticker/tien.png",
  "art/hd/sticker/tong.png",
  "art/hd/sticker/touw.png",
  "art/hd/sticker/traan.png",
  "art/hd/sticker/trein.png",
  "art/hd/sticker/trol.png",
  "art/hd/sticker/trom.png",
  "art/hd/sticker/trompet.png",
  "art/hd/sticker/twee.png",
  "art/hd/sticker/ui.png",
  "art/hd/sticker/uil.png",
  "art/hd/sticker/vaas.png",
  "art/hd/sticker/vat.png",
  "art/hd/sticker/veer.png",
  "art/hd/sticker/vest.png",
  "art/hd/sticker/vijf.png",
  "art/hd/sticker/vis.png",
  "art/hd/sticker/vlag.png",
  "art/hd/sticker/vlieg.png",
  "art/hd/sticker/vliegtuig.png",
  "art/hd/sticker/voet.png",
  "art/hd/sticker/voetbal.png",
  "art/hd/sticker/vork.png",
  "art/hd/sticker/vos.png",
  "art/hd/sticker/vrouw.png",
  "art/hd/sticker/vulkaan.png",
  "art/hd/sticker/vuur.png",
  "art/hd/sticker/vuurwerk.png",
  "art/hd/sticker/walvis.png",
  "art/hd/sticker/weg.png",
  "art/hd/sticker/wiel.png",
  "art/hd/sticker/wolf.png",
  "art/hd/sticker/wolk.png",
  "art/hd/sticker/worm.png",
  "art/hd/sticker/worst.png",
  "art/hd/sticker/zaag.png",
  "art/hd/sticker/zak.png",
  "art/hd/sticker/zaklamp.png",
  "art/hd/sticker/zee.png",
  "art/hd/sticker/zeilboot.png",
  "art/hd/sticker/zes.png",
  "art/hd/sticker/ziek.png",
  "art/hd/sticker/zon.png",
  "art/hd/sticker/zout.png",
  "art/hd/sticker/zwaan.png",
  "art/hd/wereld/feest-staand-780.jpg",
  "art/hd/wereld/feest-staand.jpg",
  "art/icoon/apple-touch-icon-180.png",
  "art/icoon/icon-192.png",
  "art/icoon/icon-512.png",
  "art/naam/kiam.png",
  "art/naam/mama.png",
  "art/naam/manu.png",
  "art/naam/nunu.png",
  "art/naam/papa.png",
  "art/reserve/appel.png",
  "art/reserve/auto.png",
  "art/reserve/banaan.png",
  "art/reserve/bank.png",
  "art/reserve/been.png",
  "art/reserve/bel.png",
  "art/reserve/bijl.png",
  "art/reserve/bot.png",
  "art/reserve/bril.png",
  "art/reserve/brood.png",
  "art/reserve/citroen.png",
  "art/reserve/duim.png",
  "art/reserve/egel.png",
  "art/reserve/fee.png",
  "art/reserve/fiets.png",
  "art/reserve/haai.png",
  "art/reserve/hoed.png",
  "art/reserve/hout.png",
  "art/reserve/kikker.png",
  "art/reserve/kiwi.png",
  "art/reserve/koek.png",
  "art/reserve/kroon.png",
  "art/reserve/leeuw.png",
  "art/reserve/melk.png",
  "art/reserve/mes.png",
  "art/reserve/mier.png",
  "art/reserve/mug.png",
  "art/reserve/muur.png",
  "art/reserve/oog.png",
  "art/reserve/paddenstoel.png",
  "art/reserve/pan.png",
  "art/reserve/pauw.png",
  "art/reserve/raket.png",
  "art/reserve/rat.png",
  "art/reserve/ring.png",
  "art/reserve/schoen.png",
  "art/reserve/slang.png",
  "art/reserve/sleutel.png",
  "art/reserve/ster.png",
  "art/reserve/taart.png",
  "art/reserve/tak.png",
  "art/reserve/tas.png",
  "art/reserve/tent.png",
  "art/reserve/tijger.png",
  "art/reserve/tong.png",
  "art/reserve/trein.png",
  "art/reserve/veer.png",
  "art/reserve/vlinder.png",
  "art/reserve/vuur.png",
  "art/reserve/weg.png",
  "art/reserve/wiel.png",
  "art/reserve/wolk.png",
  "art/reserve/wortel.png",
  "art/reserve/zaag.png",
  "art/reserve/zebra.png",
  "art/ui/locked.png",
  "art/ui/sparkles.png",
  "art/ui/speaker_high_volume.png",
  "art/ui/star.png",
  "art/woord/aap.png",
  "art/woord/bal.png",
  "art/woord/beer.png",
  "art/woord/bij.png",
  "art/woord/boek.png",
  "art/woord/boom.png",
  "art/woord/boot.png",
  "art/woord/bus.png",
  "art/woord/deur.png",
  "art/woord/duif.png",
  "art/woord/duim.png",
  "art/woord/ei.png",
  "art/woord/geit.png",
  "art/woord/haan.png",
  "art/woord/huis.png",
  "art/woord/hut.png",
  "art/woord/ijs.png",
  "art/woord/jas.png",
  "art/woord/kaas.png",
  "art/woord/kat.png",
  "art/woord/kip.png",
  "art/woord/koe.png",
  "art/woord/maan.png",
  "art/woord/muis.png",
  "art/woord/neus.png",
  "art/woord/oor.png",
  "art/woord/peer.png",
  "art/woord/pen.png",
  "art/woord/pet.png",
  "art/woord/raam.png",
  "art/woord/roos.png",
  "art/woord/sok.png",
  "art/woord/ui.png",
  "art/woord/uil.png",
  "art/woord/vis.png",
  "art/woord/voet.png",
  "art/woord/vos.png",
  "art/woord/zee.png",
  "art/woord/zon.png",
  "audio/blad/1.mp3",
  "audio/blad/2.mp3",
  "audio/blad/3.mp3",
  "audio/blad/4.mp3",
  "audio/blad/5.mp3",
  "audio/blad/6.mp3",
  "audio/blad/7.mp3",
  "audio/blad/8.mp3",
  "audio/fx/akkoord.mp3",
  "audio/fx/avond.mp3",
  "audio/fx/bos1.mp3",
  "audio/fx/bos2.mp3",
  "audio/fx/bos3.mp3",
  "audio/fx/feest.mp3",
  "audio/fx/kern.mp3",
  "audio/fx/manifest.json",
  "audio/fx/tonen.mp3",
  "audio/fx/veld.mp3",
  "audio/fx/wereld.mp3",
  "audio/manifest.json",
  "audio/tijden.json",
  "audio/woord/aap.mp3",
  "audio/woord/acht.mp3",
  "audio/woord/arm.mp3",
  "audio/woord/bak.mp3",
  "audio/woord/bal.mp3",
  "audio/woord/been.mp3",
  "audio/woord/beer.mp3",
  "audio/woord/bek.mp3",
  "audio/woord/bel.mp3",
  "audio/woord/berg.mp3",
  "audio/woord/bij.mp3",
  "audio/woord/bijl.mp3",
  "audio/woord/bloem.mp3",
  "audio/woord/bloempot.mp3",
  "audio/woord/boek.mp3",
  "audio/woord/boer.mp3",
  "audio/woord/bom.mp3",
  "audio/woord/boog.mp3",
  "audio/woord/boom.mp3",
  "audio/woord/boomstam.mp3",
  "audio/woord/boon.mp3",
  "audio/woord/boot.mp3",
  "audio/woord/bos.mp3",
  "audio/woord/bot.mp3",
  "audio/woord/brief.mp3",
  "audio/woord/bril.mp3",
  "audio/woord/broek.mp3",
  "audio/woord/brug.mp3",
  "audio/woord/bus.mp3",
  "audio/woord/das.mp3",
  "audio/woord/deur.mp3",
  "audio/woord/dolfijn.mp3",
  "audio/woord/dorp.mp3",
  "audio/woord/draak.mp3",
  "audio/woord/drie.mp3",
  "audio/woord/druif.mp3",
  "audio/woord/duif.mp3",
  "audio/woord/duim.mp3",
  "audio/woord/ei.mp3",
  "audio/woord/elf.mp3",
  "audio/woord/fee.mp3",
  "audio/woord/feest.mp3",
  "audio/woord/fiets.mp3",
  "audio/woord/film.mp3",
  "audio/woord/fles.mp3",
  "audio/woord/flits.mp3",
  "audio/woord/fluit.mp3",
  "audio/woord/friet.mp3",
  "audio/woord/gans.mp3",
  "audio/woord/gat.mp3",
  "audio/woord/geit.mp3",
  "audio/woord/haak.mp3",
  "audio/woord/haan.mp3",
  "audio/woord/haas.mp3",
  "audio/woord/hart.mp3",
  "audio/woord/heks.mp3",
  "audio/woord/helm.mp3",
  "audio/woord/hout.mp3",
  "audio/woord/huis.mp3",
  "audio/woord/hut.mp3",
  "audio/woord/ijs.mp3",
  "audio/woord/ijsbeer.mp3",
  "audio/woord/jan.mp3",
  "audio/woord/jas.mp3",
  "audio/woord/juf.mp3",
  "audio/woord/jurk.mp3",
  "audio/woord/kaars.mp3",
  "audio/woord/kaas.mp3",
  "audio/woord/kam.mp3",
  "audio/woord/kap.mp3",
  "audio/woord/kasteel.mp3",
  "audio/woord/kat.mp3",
  "audio/woord/kers.mp3",
  "audio/woord/kerstboom.mp3",
  "audio/woord/kerstman.mp3",
  "audio/woord/kiam.mp3",
  "audio/woord/kies.mp3",
  "audio/woord/kip.mp3",
  "audio/woord/klok.mp3",
  "audio/woord/knie.mp3",
  "audio/woord/koe.mp3",
  "audio/woord/koek.mp3",
  "audio/woord/kok.mp3",
  "audio/woord/kom.mp3",
  "audio/woord/kompas.mp3",
  "audio/woord/kool.mp3",
  "audio/woord/kop.mp3",
  "audio/woord/kou.mp3",
  "audio/woord/kraan.mp3",
  "audio/woord/kreeft.mp3",
  "audio/woord/krijt.mp3",
  "audio/woord/kroon.mp3",
  "audio/woord/kruis.mp3",
  "audio/woord/kus.mp3",
  "audio/woord/laars.mp3",
  "audio/woord/lam.mp3",
  "audio/woord/lamp.mp3",
  "audio/woord/maan.mp3",
  "audio/woord/magneet.mp3",
  "audio/woord/mama.mp3",
  "audio/woord/man.mp3",
  "audio/woord/manu.mp3",
  "audio/woord/melk.mp3",
  "audio/woord/mes.mp3",
  "audio/woord/mier.mp3",
  "audio/woord/mok.mp3",
  "audio/woord/mug.mp3",
  "audio/woord/muis.mp3",
  "audio/woord/munt.mp3",
  "audio/woord/mus.mp3",
  "audio/woord/muur.mp3",
  "audio/woord/nacht.mp3",
  "audio/woord/nest.mp3",
  "audio/woord/net.mp3",
  "audio/woord/neus.mp3",
  "audio/woord/noot.mp3",
  "audio/woord/nunu.mp3",
  "audio/woord/oog.mp3",
  "audio/woord/oor.mp3",
  "audio/woord/pan.mp3",
  "audio/woord/papa.mp3",
  "audio/woord/pauw.mp3",
  "audio/woord/peer.mp3",
  "audio/woord/pen.mp3",
  "audio/woord/pet.mp3",
  "audio/woord/pijl.mp3",
  "audio/woord/pin.mp3",
  "audio/woord/pit.mp3",
  "audio/woord/plant.mp3",
  "audio/woord/poes.mp3",
  "audio/woord/pompoen.mp3",
  "audio/woord/pop.mp3",
  "audio/woord/pot.mp3",
  "audio/woord/prijs.mp3",
  "audio/woord/raam.mp3",
  "audio/woord/ram.mp3",
  "audio/woord/rat.mp3",
  "audio/woord/reep.mp3",
  "audio/woord/rijst.mp3",
  "audio/woord/ring.mp3",
  "audio/woord/rok.mp3",
  "audio/woord/roos.mp3",
  "audio/woord/rots.mp3",
  "audio/woord/rugzak.mp3",
  "audio/woord/rups.mp3",
  "audio/woord/sap.mp3",
  "audio/woord/slaap.mp3",
  "audio/woord/slak.mp3",
  "audio/woord/slang.mp3",
  "audio/woord/slee.mp3",
  "audio/woord/slot.mp3",
  "audio/woord/snoep.mp3",
  "audio/woord/snor.mp3",
  "audio/woord/soep.mp3",
  "audio/woord/sok.mp3",
  "audio/woord/spin.mp3",
  "audio/woord/spons.mp3",
  "audio/woord/spook.mp3",
  "audio/woord/step.mp3",
  "audio/woord/ster.mp3",
  "audio/woord/stier.mp3",
  "audio/woord/stoel.mp3",
  "audio/woord/taart.mp3",
  "audio/woord/tas.mp3",
  "audio/woord/tent.mp3",
  "audio/woord/tien.mp3",
  "audio/woord/tong.mp3",
  "audio/woord/touw.mp3",
  "audio/woord/traan.mp3",
  "audio/woord/trein.mp3",
  "audio/woord/trol.mp3",
  "audio/woord/trom.mp3",
  "audio/woord/trompet.mp3",
  "audio/woord/twee.mp3",
  "audio/woord/ui.mp3",
  "audio/woord/uil.mp3",
  "audio/woord/vaas.mp3",
  "audio/woord/vat.mp3",
  "audio/woord/veer.mp3",
  "audio/woord/vest.mp3",
  "audio/woord/vijf.mp3",
  "audio/woord/vis.mp3",
  "audio/woord/vlag.mp3",
  "audio/woord/vlieg.mp3",
  "audio/woord/vliegtuig.mp3",
  "audio/woord/voet.mp3",
  "audio/woord/voetbal.mp3",
  "audio/woord/vork.mp3",
  "audio/woord/vos.mp3",
  "audio/woord/vrouw.mp3",
  "audio/woord/vulkaan.mp3",
  "audio/woord/vuur.mp3",
  "audio/woord/vuurwerk.mp3",
  "audio/woord/walvis.mp3",
  "audio/woord/weg.mp3",
  "audio/woord/wiel.mp3",
  "audio/woord/wolf.mp3",
  "audio/woord/wolk.mp3",
  "audio/woord/worm.mp3",
  "audio/woord/worst.mp3",
  "audio/woord/zaag.mp3",
  "audio/woord/zak.mp3",
  "audio/woord/zaklamp.mp3",
  "audio/woord/zee.mp3",
  "audio/woord/zeilboot.mp3",
  "audio/woord/zes.mp3",
  "audio/woord/ziek.mp3",
  "audio/woord/zon.mp3",
  "audio/woord/zout.mp3",
  "audio/woord/zwaan.mp3",
  "audio/zin/b_lees.mp3",
  "audio/zin/b_nieuw.mp3",
  "audio/zin/boek.mp3",
  "audio/zin/bouw.mp3",
  "audio/zin/d_bouw.mp3",
  "audio/zin/d_kies.mp3",
  "audio/zin/d_maak.mp3",
  "audio/zin/d_uit.mp3",
  "audio/zin/d_welk.mp3",
  "audio/zin/dag.mp3",
  "audio/zin/doel.mp3",
  "audio/zin/e_kiam.mp3",
  "audio/zin/e_loop.mp3",
  "audio/zin/e_welkom.mp3",
  "audio/zin/eerst_deze.mp3",
  "audio/zin/geen_kleur.mp3",
  "audio/zin/hoi.mp3",
  "audio/zin/intro.mp3",
  "audio/zin/je_naam.mp3",
  "audio/zin/k_brief.mp3",
  "audio/zin/k_goed.mp3",
  "audio/zin/k_start.mp3",
  "audio/zin/kiam.mp3",
  "audio/zin/kijk_letter.mp3",
  "audio/zin/komt_spelen.mp3",
  "audio/zin/lab_horen.mp3",
  "audio/zin/lab_start.mp3",
  "audio/zin/lab_uit.mp3",
  "audio/zin/lees_mee.mp3",
  "audio/zin/luister.mp3",
  "audio/zin/mem_bij.mp3",
  "audio/zin/mem_draai.mp3",
  "audio/zin/mem_hoe.mp3",
  "audio/zin/mem_jij.mp3",
  "audio/zin/mem_lees.mp3",
  "audio/zin/mem_vooraan.mp3",
  "audio/zin/mem_wie.mp3",
  "audio/zin/mem_wie2.mp3",
  "audio/zin/mem_woorden.mp3",
  "audio/zin/mem_zelfde.mp3",
  "audio/zin/pak_deze.mp3",
  "audio/zin/plant.mp3",
  "audio/zin/post.mp3",
  "audio/zin/race.mp3",
  "audio/zin/s_deur.mp3",
  "audio/zin/s_hoor.mp3",
  "audio/zin/s_kijk.mp3",
  "audio/zin/s_klank.mp3",
  "audio/zin/s_lees.mp3",
  "audio/zin/s_maak.mp3",
  "audio/zin/s_ruil.mp3",
  "audio/zin/s_slot.mp3",
  "audio/zin/s_snap.mp3",
  "audio/zin/s_zaal.mp3",
  "audio/zin/s_zin.mp3",
  "audio/zin/sp_goed.mp3",
  "audio/zin/sp_hulp.mp3",
  "audio/zin/sp_kist.mp3",
  "audio/zin/sp_pak.mp3",
  "audio/zin/sp_start.mp3",
  "audio/zin/spel_baan.mp3",
  "audio/zin/spel_brievenbus.mp3",
  "audio/zin/spel_bultenbaan.mp3",
  "audio/zin/spel_draak.mp3",
  "audio/zin/spel_fort.mp3",
  "audio/zin/spel_gekkezinnen.mp3",
  "audio/zin/spel_kleed.mp3",
  "audio/zin/spel_klimboom.mp3",
  "audio/zin/spel_klimbos.mp3",
  "audio/zin/spel_labyrint.mp3",
  "audio/zin/spel_leesslang.mp3",
  "audio/zin/spel_legowoord.mp3",
  "audio/zin/spel_lettervangst.mp3",
  "audio/zin/spel_memory.mp3",
  "audio/zin/spel_omdebeurt.mp3",
  "audio/zin/spel_raadsels.mp3",
  "audio/zin/spel_slang.mp3",
  "audio/zin/spel_speelplek.mp3",
  "audio/zin/spel_speur.mp3",
  "audio/zin/spel_tover.mp3",
  "audio/zin/spel_trampoline.mp3",
  "audio/zin/spel_verfletters.mp3",
  "audio/zin/spel_voorleesboek.mp3",
  "audio/zin/spel_vrij.mp3",
  "audio/zin/spel_wacht.mp3",
  "audio/zin/spel_wingsuit.mp3",
  "audio/zin/spel_woordslang.mp3",
  "audio/zin/spel_zwemmen.mp3",
  "audio/zin/stenen.mp3",
  "audio/zin/t_boek.mp3",
  "audio/zin/t_bouw.mp3",
  "audio/zin/t_eigen.mp3",
  "audio/zin/t_gewoon.mp3",
  "audio/zin/t_kies.mp3",
  "audio/zin/t_niets.mp3",
  "audio/zin/u_baan.mp3",
  "audio/zin/u_brievenbus.mp3",
  "audio/zin/u_bultenbaan.mp3",
  "audio/zin/u_draak.mp3",
  "audio/zin/u_draak2.mp3",
  "audio/zin/u_fort.mp3",
  "audio/zin/u_gekkezinnen.mp3",
  "audio/zin/u_kleed.mp3",
  "audio/zin/u_klimboom.mp3",
  "audio/zin/u_klimbos.mp3",
  "audio/zin/u_labyrint.mp3",
  "audio/zin/u_legowoord.mp3",
  "audio/zin/u_memory.mp3",
  "audio/zin/u_omdebeurt.mp3",
  "audio/zin/u_slang.mp3",
  "audio/zin/u_speelplek.mp3",
  "audio/zin/u_speur.mp3",
  "audio/zin/u_tover.mp3",
  "audio/zin/u_trampoline.mp3",
  "audio/zin/u_verfletters.mp3",
  "audio/zin/u_voorleesboek.mp3",
  "audio/zin/u_vriend.mp3",
  "audio/zin/u_wacht.mp3",
  "audio/zin/u_wingsuit.mp3",
  "audio/zin/u_woordslang.mp3",
  "audio/zin/u_zwemmen.mp3",
  "audio/zin/vang.mp3",
  "audio/zin/veeg.mp3",
  "audio/zin/voor_wie.mp3",
  "audio/zin/w_beeld.mp3",
  "audio/zin/w_groot.mp3",
  "audio/zin/w_hoor.mp3",
  "audio/zin/w_intro.mp3",
  "audio/zin/w_kies.mp3",
  "audio/zin/w_klaar.mp3",
  "audio/zin/w_toren.mp3",
  "audio/zin/w_zin.mp3",
  "audio/zin/welk_woord.mp3",
  "audio/zin/welke_klank.mp3",
  "audio/zin/zeg_het.mp3",
  "audio/zin/zwem_bellen.mp3",
  "audio/zin/zwem_horen.mp3",
  "audio/zin/zwem_snel.mp3",
  "audio/zin/zwem_start.mp3",
  "audio/zin/zwem_vis.mp3",
  "audio/zinwoord/aan.mp3",
  "audio/zinwoord/al.mp3",
  "audio/zinwoord/baan.mp3",
  "audio/zinwoord/ben.mp3",
  "audio/zinwoord/bent.mp3",
  "audio/zinwoord/bijt.mp3",
  "audio/zinwoord/blauw.mp3",
  "audio/zinwoord/blauwe.mp3",
  "audio/zinwoord/brug.mp3",
  "audio/zinwoord/daar.mp3",
  "audio/zinwoord/dag.mp3",
  "audio/zinwoord/dans.mp3",
  "audio/zinwoord/dat.mp3",
  "audio/zinwoord/de.mp3",
  "audio/zinwoord/die.mp3",
  "audio/zinwoord/dit.mp3",
  "audio/zinwoord/doe.mp3",
  "audio/zinwoord/doet.mp3",
  "audio/zinwoord/doolhof.mp3",
  "audio/zinwoord/drie.mp3",
  "audio/zinwoord/een.mp3",
  "audio/zinwoord/eet.mp3",
  "audio/zinwoord/en.mp3",
  "audio/zinwoord/er.mp3",
  "audio/zinwoord/fietsen.mp3",
  "audio/zinwoord/ga.mp3",
  "audio/zinwoord/gaan.mp3",
  "audio/zinwoord/gaat.mp3",
  "audio/zinwoord/geel.mp3",
  "audio/zinwoord/geen.mp3",
  "audio/zinwoord/gele.mp3",
  "audio/zinwoord/groen.mp3",
  "audio/zinwoord/groene.mp3",
  "audio/zinwoord/groot.mp3",
  "audio/zinwoord/hap.mp3",
  "audio/zinwoord/heb.mp3",
  "audio/zinwoord/heeft.mp3",
  "audio/zinwoord/heel.mp3",
  "audio/zinwoord/het.mp3",
  "audio/zinwoord/hij.mp3",
  "audio/zinwoord/hoed.mp3",
  "audio/zinwoord/hoi.mp3",
  "audio/zinwoord/hou.mp3",
  "audio/zinwoord/ik.mp3",
  "audio/zinwoord/in.mp3",
  "audio/zinwoord/is.mp3",
  "audio/zinwoord/je.mp3",
  "audio/zinwoord/jij.mp3",
  "audio/zinwoord/jou.mp3",
  "audio/zinwoord/jouw.mp3",
  "audio/zinwoord/kaart.mp3",
  "audio/zinwoord/kan.mp3",
  "audio/zinwoord/kijk.mp3",
  "audio/zinwoord/kist.mp3",
  "audio/zinwoord/klaar.mp3",
  "audio/zinwoord/klein.mp3",
  "audio/zinwoord/komt.mp3",
  "audio/zinwoord/kust.mp3",
  "audio/zinwoord/leuk.mp3",
  "audio/zinwoord/lief.mp3",
  "audio/zinwoord/ligt.mp3",
  "audio/zinwoord/likt.mp3",
  "audio/zinwoord/loop.mp3",
  "audio/zinwoord/loopt.mp3",
  "audio/zinwoord/mag.mp3",
  "audio/zinwoord/mama.mp3",
  "audio/zinwoord/mantel.mp3",
  "audio/zinwoord/mee.mp3",
  "audio/zinwoord/meer.mp3",
  "audio/zinwoord/met.mp3",
  "audio/zinwoord/mijn.mp3",
  "audio/zinwoord/morgen.mp3",
  "audio/zinwoord/muts.mp3",
  "audio/zinwoord/naar.mp3",
  "audio/zinwoord/niet.mp3",
  "audio/zinwoord/nu.mp3",
  "audio/zinwoord/om.mp3",
  "audio/zinwoord/ons.mp3",
  "audio/zinwoord/ook.mp3",
  "audio/zinwoord/op.mp3",
  "audio/zinwoord/paars.mp3",
  "audio/zinwoord/paarse.mp3",
  "audio/zinwoord/pak.mp3",
  "audio/zinwoord/pakt.mp3",
  "audio/zinwoord/papa.mp3",
  "audio/zinwoord/plein.mp3",
  "audio/zinwoord/post.mp3",
  "audio/zinwoord/ren.mp3",
  "audio/zinwoord/rent.mp3",
  "audio/zinwoord/rode.mp3",
  "audio/zinwoord/rol.mp3",
  "audio/zinwoord/rood.mp3",
  "audio/zinwoord/samen.mp3",
  "audio/zinwoord/schat.mp3",
  "audio/zinwoord/slaap.mp3",
  "audio/zinwoord/slaapt.mp3",
  "audio/zinwoord/spelen.mp3",
  "audio/zinwoord/spring.mp3",
  "audio/zinwoord/springt.mp3",
  "audio/zinwoord/staat.mp3",
  "audio/zinwoord/staf.mp3",
  "audio/zinwoord/toren.mp3",
  "audio/zinwoord/twee.mp3",
  "audio/zinwoord/uit.mp3",
  "audio/zinwoord/van.mp3",
  "audio/zinwoord/vandaag.mp3",
  "audio/zinwoord/veel.mp3",
  "audio/zinwoord/verf.mp3",
  "audio/zinwoord/vlieg.mp3",
  "audio/zinwoord/voor.mp3",
  "audio/zinwoord/was.mp3",
  "audio/zinwoord/we.mp3",
  "audio/zinwoord/weer.mp3",
  "audio/zinwoord/wel.mp3",
  "audio/zinwoord/wij.mp3",
  "audio/zinwoord/wil.mp3",
  "audio/zinwoord/wit.mp3",
  "audio/zinwoord/witte.mp3",
  "audio/zinwoord/zien.mp3",
  "audio/zinwoord/ziet.mp3",
  "audio/zinwoord/zij.mp3",
  "audio/zinwoord/zit.mp3",
  "audio/zinwoord/zo.mp3",
  "audio/zinwoord/zoek.mp3",
  "audio/zinwoord/zwart.mp3",
  "audio/zinwoord/zwarte.mp3",
  "audio/zinwoord/zwemmen.mp3",
  "manifest.webmanifest",
  "geheim.bin",
  "stem.bin",
  "code.bin"
];
const MERKEN = ["ee8278d8f7f1f6be","2e9c13d39a61a829","aa8c895123891b78","89b4e7e1c059dab3","dd6bb7266c94cd2f","61c90acb5f966627","3e36c57e37bda5b5","d73eb61f07d8895c","9c1855e6801904ce","2ee141a2a4a11f14","14684c83745c2406","93ac4930d5757c49","7a2eb3a7981a29e5","5d5d4af29f69d374","aaffaa35c11953c5","f1f123b5f0f59b97","d01df1d0ddc6cfe5","be3976a5b9e2671e","92cd7dba093a7ab9","61ac72718d18908b","ddb0ec13a64316dd","cc398b0ff0ec96b0","bcec2de9fd210e4a","5c819739c0459de0","def10b1702bfcfd7","bdbba59e46f5a1df","f18ad5efaf8c5020","b580846eccc0e87f","956b728721a686cc","c7e5aabcb945b656","104c6ae0d7ab5201","6bf6e30bab98e5e7","a99992abf0400261","072a224016cd9e85","4bcd75c6431f050e","231e2866342eeec5","e7a942ee943adf1a","d67632c2bb0b4168","747be2ec17516725","235b09c72416c676","b24c736a3b11a098","72ffa0a8ac77ce57","46d5cae4267467e1","3cf54ba5f7523ea6","fed45bf95629a387","43fa7704f3213ce0","4c14ef7c5afc73bf","e0c287063d76a83b","d6dcd975f9009955","3fbf00033c65be3e","c3359abc99e2c568","33f81497ed105b16","7a20c1dfdf44eef7","b0f4ad935d250010","438e62b22da35bfc","e48c04c1c22b7373","e98439f3bf11aea9","22e322a31a20e1b6","244bcdc7b818f78d","1fcc08a0e1720c1e","25f4bab28d1645aa","1d8211e908d41eba","43dae9a21ee4d792","87c48a8ef1d6e75c","1f8be8ec13200fb2","f4df790c5c045794","1ebf29efc0a7b4da","b50eace33b0e4590","0e4b90a482666378","5fae34f0877bff3a","080b3a17b4e92e7c","b0d23f40f6a2f37a","3aab21b765d61fc5","b5a34efbe74649c1","de8fe83f233a4215","5177a016c12c1031","55b1de62fa351fda","9711c963e5207dd3","7fb839abd3b601c3","0de633662a43c93d","d785e1828dadc792","5a4e890bcbe8667d","447b98d28d5ebddd","502c68f7b0a483a8","8478abfc0be8f1fd","1fb17bea69e95973","02b58d4b1df0666a","522a6bf9752795e4","362f1fb651fc2897","e13bd574bc2dfd04","ad32429b32d3b4f1","5c4a797840449899","648596cdd911a5ce","92ef5e534d9e94ca","1dc02fdbdf6b6925","91a86b2540e2e4f5","2a39c3f18e7cccf2","4806f7586f811e73","38804dfa58c3966f","85a7682077faeebe","01979a3d5a3546ee","d2407b936f0af25c","4625ea3ae0522eb6","86b634200877a875","d3b7541174044bb0","e372e4f7f81b97be","cba0e16183b0d0a9","ff9af7ea7dc39a69","12eedb550a287204","8c6e0a47ec5302b3","1cb06422feb7fece","37f9d1472d5b7076","420c963fb547e9b1","e6b600750c2d848d","39ca364a5425d42d","49a7a3d37829ebfd","122d04e0cda417b2","ca761817e5408421","93ec6d5e8bd98c82","c06eaa3bf5433780","86f636006fa94af0","2cdb9fe013357674","7d444cf1d63a430c","723cc0d300ab3cb5","8db0b82cb90c3cc0","e21c6c080d27fa3f","974b10a673a3daea","2d30bc79470f5e9b","ce4811328dbb0d80","9608361f6da7ca67","c94cd4ccbe21eac9","bab31eaa6057b773","6f45c6052ff35ad5","9bf010f1a7e6baf0","658a3ddd014233b9","8b67b98e7a9585f7","b4d0964813da9f69","b61dc799b4f313e5","382e9fb21951e4c4","aedac943e46a40c1","073496d01c471c99","2891235ee05b1c48","c7fadfe980083760","59f0723dea14a3c9","788f292c9b7d2929","ca6eb7baec522969","097e6059aaafd8ee","0b11058da0afe175","9e45c4cda30e90c0","f298e7e38a4188e7","7e21e608a96287ef","e25ef5a2ae38b8a8","24d2ea31dc6e3b8d","8c1ab152dc3ffea1","deb14c23dfc56f66","64eba577eb0c3024","6f6f7be74ff3139f","740a09bfc33f1181","551c2a3140a79e40","efd5ba4a89ec213b","304528e16059633e","8c2ae165bede9107","7c81105dd2ad09dd","8d554b2157fc2b8e","9c6165cb8a53da19","9bc8518808ea4099","885b0b4e6a30713e","3b8b49a0593261fc","27a064a426b2ff1d","67c0d83d5aa86326","816e6791cc121abd","ff1203141466c3e2","df0a44fbf0b9a74c","d0dea92fa34a6888","8c6200f472482de8","526b258e5f7e62b3","ad887726e2a0ad2d","f8052562c9a2f732","4cc3b95102f4bb0d","5ab07dc2f269a93a","76acc24f713a658e","449a4402bb7d18a9","c961503c97c77a4e","2583427bcd4e2231","cf3faf539591d5e8","b015ece042222b97","18a462395a84833c","3eae890a0ff595a8","85f3b044f555e25e","162d2efa2851d334","42f969aadab43ab4","321db4cfa5a19f04","ce24662c241fdfce","9a95f87acbf2c330","d45cc35696398da0","9e8f9ab0b26a0e27","876932b98f1176a7","29cab1f05118b073","4050cd0b7f999dfc","eb5304d1cb5b3186","f2298a60a7e25344","cc12ebe9972ca60c","581392e3d1559fa7","88248b0130a0201d","ade9d1f2cf47dd73","943729f89522a11f","701d80970db1a050","f40ee67387b79bca","12181fa2859c2c59","11e08d854cfd4c21","26630b86f407d1c1","347d0e11563ae4dc","7d0c71efc0e4a7ea","7d2837d24953b784","248295b9cc3c1d30","b887f5a34bc37a7c","3a2a854ee6770b2f","f875561c0122ca2a","a3de87bd0e79b53e","d209760d6c0e02ec","eb91f4e61f6d7a22","cb93f16bfaca0659","2031b4c414a89a92","67307f9e2979b698","f503a49fda9e2f8a","a18e5a7741ea181f","6786e9f266077a35","28d8e8a72c532b44","8aca39ae363475d4","5af2cd0d9110ae2f","0d0d1b392bb7a576","badc2513f10604ee","8582f3af69a99611","660c66cac5cfb8a1","79c8bc832a904b62","dc3d52df2f087d7b","676b0ba916787bfa","421908f584959be8","dedf89aa13fd523b","d96ac4b978862312","592748ea3bab46b7","ab5a3f543c8f408b","0caa6e52dd6050aa","d3387324741a5796","7e9f53c7c2405757","0825fc15fd10d39c","5ee7fd13b81789ec","135f774656727a97","806514d34d25e843","8bed979d549d3759","fa82732797bda775","86745f320a37f061","30b7750cfa1c27e6","8dad66045294e0d4","20143176ae807040","fadf7cb1ec9b6544","61afeca1f45b3b7c","5442486708dc1e46","ac09cdc9ff587a3c","d54e35d7e923fc8c","3a45436be04b6fe1","7240a52060a59970","2f001c783c8985ba","3baca6833fbc4e62","0a8b6e2a75f5d461","8017ebdd995fbfcf","f546a2fbcd4e3c86","48ff1a2bfcf711bd","573e053b9306bdf1","4c8ada73ae841213","2d1643f65394cfbd","c025142d0c83296d","d676a409158bf1b1","1bab87f4cdac4ed5","775d9c948adb6ad3","0797afaa2bf67079","a04183061619f50c","5dd866aa093bed30","7e37f4ad4d227d28","0fabb870cfe90fb7","b82cd3cc7e56e700","8b1cd45d95963e75","601ec591fe231ab6","e1c9efed838326cb","c154d98003c6de6a","d022601ad86ed6a1","10a5cfe48753130c","648d935809d028ce","b0919ced1b7ae879","6c8a58409a16669e","5c0d9bdeb079fb46","f2589b990e78b8dd","69f1b75015c8cbdf","a60ab98d8fe5ee11","8e8cbb3755a01659","bfe38852c43fcd51","c7926ce26b085369","e9aa7668a2839b86","d3c5f5e2864d3178","817095bb1423468a","1f1cf0d0dd94915f","7ee5292b46edaa06","a44ee699b2073c6b","6c567df5af574862","12966e2665e985b7","9c4507e9ebfd7c81","72637d9098e49181","cd3d240093294db7","6cd6e6d2a80107bb","26b8b6d4430e47ba","4636925a1dfc76a4","1275c4c937385c83","eebc92da46a996d0","33cdf4673e2a909e","3d9ad552f970ebcf","ae59ce2b8dcfaa1a","b935cdf502b69054","5c5d6961fde0fa82","d3067e96989cb432","ec13a2f40d2e8c63","358343b871e0feb9","ebea0cb7d52cd5f1","e7598c10caa41206","4ee5fd92113fec82","44a0b99188849335","2ee52f94c6383daf","d56355132d73df17","59756e5f1241c1fc","08a93c505c0c5fc8","a4d4629711661a80","add5179377b74ccf","61a64f8bb4edb9d5","0048ee247960f872","8c8e9209b8420ac7","e4490c9ff74a3fd7","fd343b44a0fd2de6","b935cdf502b69054","614fe6d45b2af454","bf8597110e987c13","8f108a036c28d253","7769854974b0fe9d","c6b7de9724d8ca47","3c13998c6b866d82","afac9f137599084a","d34d9d19e0d9f275","4c00d6d74d289a4e","67e415990e8286c4","6c8a58409a16669e","efc307f317a1b758","eaefcf17760065c1","c17448ec2b1e094f","0279b073321551b5","426ffe75bd6f841d","085679c473ca9e25","36b2c4951a94dbe7","66966a3b1f27f802","5d3fcbbfb0be45d9","78a069bc06c3e266","38ab704ca4ffc464","0a5b519239098378","8a75bd33bf8ec02a","555abbe0ec9f0ddf","58e87de248815160","1bf8e3a7dce44a91","7e451c9e33e6bd58","c0bca67c099cd419","6826ed43d4c2ec80","24a9794f108eb27d","45a0657c107c9e89","48716cb9e88ecfed","7dfcdcdebd599787","d219342f1f416f2a","20fbca5f711ada7b","1a3bc43212405fb0","b9e2164113966a33","c9bb15d03d4b1e61","0b8a2a8221b40792","2497e02d527fd5e9","74d69309c64b7cef","5bce3cde0e4f733a","22fdcb3952378804","d640282ef2008629","bb03d7d26064bb8c","e46c0219f496125e","0392c65d20fb5bff","9a8070b8c5f71aa6","d9f695eb4d35b2c7","9da9ba69ac78e0c2","4ca9b6d288da04d6","7a7c2ec3a976cf6e","c8cc8665ad4a6932","5537d9679d660a60","cca28544de07a39f","78b96e500b85c871","8702cfbbfd4ebbfb","dccffd7aa66ffd4a","44136fa355b3678a","01f636e7671fcf88","39441aa3415130db","aa04f77bbba378d8","3afa48775e5d90b3","34d9a840463a7a9a","0f886ef0015c4817","28c8f439d8aca562","d18f7e0762ba727f","09befe958c96bafb","879dda2ec596d5e9","18835218b21cf562","50e5ce7d6279ccc1","5f6be01b65a50c1f","2642a03e6c701abf","95223d724327cf25","770699cfea0d91bf","5e30b00a3f900d00","2bbf561889959374","745ac90f5b9306c3","ea4edf5dda076ba2","e6e9c5de35c01666","5c21967f2af8f7c4","0e667c89cc7c45ed","bb91e19280d6a630","a287611e106f253a","e34e7f1a66cfbe28","c713bacb51d568ed","ca754553bd186157","268fd713dab71d4d","1a940fc3137640a1","5257e98bd4418267","1574ee2faed4e628","9b0167b0816d2683","1d34b4bf974525a2","8084920e40be99d1","c1eb364c52fffb9d","885199dcb997349f","8f7a2055670aee8c","1ed3b560738a9ce8","c23fa6cdc0bf34a4","d40da9a52de5fd13","9597fe7df492eef0","a0d9a4260c11710d","61ed47286c71bbcb","4995f372f9c358fe","d8558fd0cd9f2123","8839656d7f82c15c","da4dc67ae85a68b8","8509d20d74eff292","569e146b3b53671b","033ac9cff7b10602","72f52de6d2d3f985","24b3ecf2fe721174","576ebb5da0660d3d","9eb45f43839863fd","062a57f4f19e2031","1aa79d2c0fa3359b","32e58d7c55c0b07d","4662b56ac84a4084","d08cb21555cc0830","af39309c4511489f","3d5f8c7a8b648147","2480f66438c5cc4e","7b3de83b6269f7d7","dabbfdf56e4e9c99","4247dd3f11293b3e","927733bf2c443d9e","acb82e8efc803d11","e47020f94a6034b9","bec165f03f5f5c26","1e8dc6671134f100","9429745c46f26d4c","9e51eef88390eedd","cd69632af6dafd55","5a40775a75850db6","04a4629d1921a24a","2cb03a4ef57641d6","5dc6de0946faa07c","9d2f08319795d985","61216a7c2a4bf415","230330b248a9701d","6a27416bb97c3465","47f05551bb994d3a","e7e9354612f738ba","90ffb96c80cd22cc","fead7381cca6e5fb","0c569267a00b56c0","dcd540f8b4b1d4b2","174d3652bf3a3b60","2edcb064dbaa672c","36feed1a93a344f5","e08caf0942702ef5","6d48fbf87451a584","3b924658ebca7a8b","c709b3bcc6cd37bd","56a7110a932df188","92ddffd8c5c97136","809246d5bb9faf8b","89282cdf79bab8c2","7c92782b4eee1f50","4e90406f02e53259","eb4dd494ff9c68a5","4878a95aba46bd8b","c6b1bbf30ae9cfdb","b46f2ec4a19e82b0","2b1eb02b988e41a5","91a9d29f4c46c98d","4c10754c7c2d6be3","3adbd71c7f7061b2","0aeac211f9c769bf","333ad3cb057727b6","a6fabf664eeb3520","4f13db53863266a4","63797b5fbde2a49e","84175fccb55062d3","457d87c7ab68d221","26d94da67199ad86","ce1e399168b4b928","893efe8cba52ab05","52c7a25193f18576","727d15ca8af15b1b","834dc4a07c4aa434","fd62511248d88327","db3ae1bdf9311d53","cd20bd47e469f994","79a33392ca46dc7b","db489fb6026872f5","43bdfff06a676689","9cec87fd4f72919e","dcfa8a1fc9ef0af9","355e775e675e00af","d8dd12c3a47a267d","07c170206c75868d","d89b0aa99e34ef9a","7bb0c9b532c0d1a4","df5005fe44517a0b","bf7a4909cca53847","fa814116320e0ad4","fbcf284440b963b1","ebd51fda4890fd8f","b0c51fd1b6f9a4e5","878ed06aa38e8d18","70d5924572d3a51f","a530b9d456602b5a","d63742c44dd5e9dc","f756125e8be365e7","17fb7fc8ca0e006e","9238f69682f391d3","421b006fe5a34a55","28e81cb135c6bd67","5d30b09aea83815e","1efd4b7684de960c","b568871af3554bb5","3afe9f5ee78d89f8","da561d3f35c7333e","cc9617275ae90828","7aa5c6112f41146a","d77882db7b2c9b45","49041d7a23929d09","128000a4846d89d3","8aa96baf419418f1","7cb8c93c65ff4615","fb7dbee797e4068a","eba6ef4bfc6550c9","922b89cac61d8274","a0c8826ade73ec43","88804588b2e211d6","4c7e895bd39c767d","46c6f23377d3973a","f42f038c9ff8f927","aa64da9e65d23ee7","abb0ef21aab89484","603e480ab293f94e","3c63e3e89b15bf8d","a53b1f251a34d627","005f24c9927d18af","ffb89ceac874920e","385b144b0496a67a","b16cc5a94282a1af","86b0b903212e3e46","1f495b6e07ffc7e9","ad8ed9b7c278bc5c","7ab3d33554539f2d","550cdd68749372c6","0341b07ff6725b97","5f8fec07bf30e11d","3d17e9c9e662f92f","b2c0f07db98fac43","f0f2ccbd02da5926","6ca5af0ca67cdc07","cc4376ebc7bf0e64","ba37c05fd8be8cb5","3df8ad5ea21a9e78","5cc77e967a0d24e1","24c4be5162c17b5f","158dbb167ca11843","4efd268b22596302","b00670b519971453","e819d222e4da055a","b1d1286dd81714df","1b8c89d036ab1a24","173443472ff26dc7","17d1eaaf3f49d475","0769086cef8b9073","0fbb8ce76d028e27","f406a59c32dadc7d","bd72dac1394f3136","0b20e487722b84ac","0aea0d8f48255de1","787725be80f7436c","a50ed6026f944026","9406db7545cdd653","849678be8dc139ca","d9ae8389f3e5ef96","5135c9f9a2a5b9ac","f0ad29b66e0d2ee5","7f62dee04a21fe18","0ea08f13b33842ce","08a2b285a15f7d65","f5e36b62536fd7d2","e3ebf35cb7f50691","dbc2091cd2b47be2","195911a5d603049e","a50c07b42c4c339f","044d056eacfa03c9","48be0fb5f80ef96c","91eb0b4bb5765b24","6b538d8a3167eab1","a03296c253e2e49d","d0d0d4cc32332d34","3b2c0277d5b10d87","164df506ac30a6cd","ead9361af8651c2d","2c7b861bfa20a332","163418c88926049a","248e0472abb4b211","6dc59392defce2eb","55a573915449540a","7231f24e88e44131","05ffb7e4f8966f77","16861957862084c0","0aeda10d9c8f6d54","c5af148385a11ceb","f724ce31c62baa09","0b42e63e7ea8951d","3dd3b1cf90668895","121577a70a7d9f01","c6828fbee1e6d1ed","ad04b7aa5b9724bf","6eba39e335ceb54a","2b53569b75d420b1","13694105a770f743","42ab00ae3cd6402a","60c4510896b70f66","7eade4964c885719","78c148164d7e36fd","ec5d02f9022c9b10","bba837fd3dacb9cf","2df3f12bf921aaef","a1812f86f0e5ca48","90e34ec58ccc6f6b","dbb5f920ba453079","2494f6b7c8ff715f","f74ed9734b38b759","bb01f5da21853058","f1c0f8f7f6a76eea","24f20d0b727567e5","c9cca503e09dc01e","dcea1bca7a3a21a2","13d286f033e4ed01","74928eadc53b9f45","441c9dca150cca24","b32b4f15ea284676","e459c823d755af0e","c62540e085bf08c6","0b0340bdcaec25e0","42f8823059a4c0c0","bd468ad75eda1a39","60e52963fc3b244a","37d8dc445c43aa04","263bd6b8f720dee5","c4d5fcb05ea661d5","1698724135653692","d8315f17409b366a","2afba351535067b9","8097a94dd98883bf","7425f74feb7079bd","d4b9b13045a25121","efd1a98eb806e296","6229a70237417705","bb10635ad7c29b8b","62cd6a656cfc2f47","a1d5b31072c37b6c","b19ba4e8e28a5aee","16b4d8ff0cc377ea","49566c48fa2ddf0f","065f4babd364192c","cc55e28959ccfbce","2714cbdb45c38e5d","3c9a1d4b36dc6848","828d638b7ba5d37a","60cdc4a48b71a5d0","84750a1252d39b43","3d5e6578d2bdb264","b3abf88f5bee3c11","ccbb089e3e4c5a28","488a3fff0419f298","0a1edd5827a8ee9b","599ca995f6046dc7","20c33c0669eec46d","0caf3334c6c4f44e","421e0461b6f4d767","f37efde8249c9804","ad829b9235ecda74","7da0ba48e6abe2b3","dad679f8b3df6dde","1990070f3f58aa56","da19f7623b967424","8e60a9807ac61a50","978124851b2e172e","435592e54f327a7b","18bb00d7bb71fd3f","3c08987cb9b0e8bc","bbeac746e6e3bb9b","03d0d83d10b07fee","9d9e22b865cf4fce","5fa566d7f66b61a7","00709b0ee307c328","5a597f1f05dc534b","b47c58977eb532f0","53948ff34dc48d86","0a1e33ace8e1d822","b224d32c8b92effe","baee97280fd1d50b","5685726f81039d8d","d8afae18aaba3b0c","c53999f1cd8a7156","b974bba95073f267","0a17391472def323","74fe2f81597be89e","9ff5b4f1d27da9aa","f1e6a8de747485c4","b42fc34c65d5029d","9d28239b01781bf4","0e75b06eb0974ea1","014ea87c2817324b","c475bde064ba6802","90a239a3d3a52e5c","7acda0f6ccb8fc7d","0f9ab7b25d96e55d","b81b8efad07bae52","f57bf6fd1961641b","10aeaf2596f8506f","c6035ff6f6be550d","af6ace3d06ba8b4e","e78ec2609bc86177","c404d74c01d36244","b7f55e533e9d2654","6822d0631413d27f","0387d75bfc90eeec","3e51c548f898357a","c418f9d2c3b3df09","a68f60bbcc0a7bf5","7d63778a9d9b89f7","ac084dcfa54ebac0","6fa04587a11c9cb4","2a083f94481546b2","08e139d8d74dd684","960dc0caeddacda9","6f64f80c0cf0ba70","5287c5cac69acbe4","7a0b490345857592","54d1d8c27382e1ca","423e70ac658d94fc","53c57a10197ee8ec","49e869d3270e2f05","ecf6f24e4b033927","4b1a4c6c9330de4d","d98ac06185808dc3","a66a5d355ff7cd13","7c0695783771c7a6","be2f2d22bf3313fe","6e842f37ad148f0a","4d16eb965a9c92ce","72f1af3862dd2c61","bfff7f06a46d4835","272eb30c4a76ecea","c3a09d77c6dc64f5","e771ab19e8c37720","493df9d000a90dc4","5c64756292826a26","924eb4f4ad767b84","30f22fecac8d4ee3","78dcf86117b03564","ed9cef30174f3f2b","e7af0398623d6a94","e08ffb3b9811ac0a","c445905fff8dd835","37c4959437ea76ae","d2b2c68181a0c30c","48e6a60998a5d0d0","20c80f172f8c015b","b75ce54c89b38abf","92942cbaa62a8458","ac4a5940e501266f","b23e37842b271588","6aaf0fc652857bd2","20fd79496a749c0c","67694724bafa35c1","bf9c237dc5f97763","b75893413cf5f0dd","4946c441a9a42dc2","4cf4f696483c1e9d","0d2972d472c0cc11","9370e24256f96c25","076b23264bccff02","f75f8b33b6d95b3f","e02797996b48498d","f004f8f02c7d6341","3be1b7af237cd349","34ad5244bb3bdce7","89b68fc4b03ec341","a2db1c16ba03ebbc","e6f49e92e4abb8fd","b637723ec4ed3851","0938b33a1d4c06a4","630333f41be3924b","6474908fa329f246","8d6093b458dd6204","dbfebdc6d9bc3cf6","0187d08bb3506b89","e7e9913820f855a1","9841954daa53fa8c","c3bfc1166cf3b9a5","5514f8961443f24e","af4deee1251080cf","5ac0066bd082e96d","d4fefd8ff6ee2dd3","2eecd30b3aacdfc4","40cd2ccd7975ec99","ce10a24833a99345","e8db86f2271a2399","4a2f4d0be014b973","92d159253f32fd0e","6c27b9957e2e997f","7efc4971e8715d37","e9a5e0340b00ed6d","12852a90841f65b7","e7bf70066876a0c9","473fb0fc1051b9ae","08f235c243ef81dd","234b7c58e6e9f03f","b2df9120f1c9dff6","151dc690464c0279","ac55c0b1bd3dc1a6","2b351ca411d9e7f4","f1b4305c1bbd37a8","e84f8499060b4a18","5781e45ec4fa4867","1f018aeb40ae09e7","c094b36ecbd1a79c","d54551b9530c5a12","964159f9cf69952d","e6d003167d9e2197","8acac9a0ee9e3580","4ba005751147d183","78aefb25fb9b1733","5abcb79997c76851","c9a637593c6ff52e","ff4094a4c2b10dfc","fa18a3bf0c77abee","981fa805b289f738","abeda7b1934656d4","283863df1505b7aa","a5916d4c5a6d837e","5941451b865e6060","a21d903c55b74b5a","c3e6de9ab6f9f09c","5a2d3d1e086695e9","6c6471ffd8b92a28","6da2114d88b43d6b"];
const MATEN = [7551,20151,7877,3128,19208,19472,18632,15068,792781,879364,50148,114645,62222,89105,144285,114647,98588,174680,84330,161648,308907,122873,239130,181415,79968,153130,254843,112025,214403,264780,268079,309019,262549,136609,58730,112384,224883,96774,182588,156083,66206,124581,218254,98066,191509,83530,84474,87885,97041,119252,90036,115129,98711,137022,140919,142436,199245,152791,171091,159123,201980,230889,137799,61898,4665,9330,60062,58852,33415,54869,36977,37127,10473,50461,33031,9205,18059,29905,12533,8882,11492,44121,8625,10065,26389,56310,40151,4160,5854,6021,11546,48003,7451,27237,9144,7999,14591,4476,10411,48513,45088,38258,12317,33996,40773,15041,46616,5780,8221,6416,6774,11308,7863,5713,47967,8527,52952,8992,6933,12777,8984,36461,42420,31980,39565,8449,150255,41430,11313,7506,5884,36455,8648,26973,9199,56035,10150,13349,8636,7310,45431,9733,7906,51004,56805,12064,7217,12870,11160,49347,12375,10856,12140,4919,12521,5997,7572,9163,9172,36969,5536,54989,6346,29701,56806,11049,53205,51593,12238,39022,46872,9570,10266,9267,31789,8294,55159,40127,47468,59310,49097,35758,33365,3448,38714,53155,7891,9182,9309,13539,9285,10340,43366,10080,53313,7633,8885,35407,30776,41846,8178,11095,11209,8410,10714,9847,52919,9591,6784,9541,14000,10320,20274,8814,10838,10023,9153,7046,9232,6829,10832,42629,7010,4496,34226,10772,10992,48034,13541,12614,9351,4248,45863,52538,8676,8038,39193,8420,4310,46724,7806,11098,11539,31204,10229,6242,53145,8420,13151,45610,17827,9780,43701,62980,9469,5721,7449,8885,28355,8687,8437,40736,9413,4482,11874,48329,8440,8641,183411,321441,52486,58179,269711,60198,78267,67548,81071,62204,43984,33889,25891,25216,15587,25849,20263,24226,19990,33316,27587,26325,32095,29387,34013,32406,32662,25496,38651,40635,38365,32050,50059,26609,23592,32737,32938,48535,38754,23272,37590,45590,36274,37035,23270,31657,38393,22458,24449,41229,28828,32129,27397,32743,26847,41594,26880,60804,26826,52328,53018,18854,36928,19570,38543,30342,21948,28034,24449,44634,47205,41872,33068,23903,28517,23031,42935,21739,35925,26325,19920,31083,37143,43007,30493,24921,36110,26839,33603,31613,32994,23957,34234,15397,25849,27723,27667,22608,33324,24568,27709,27502,38126,29593,16888,41966,32088,34812,61293,57645,56109,54381,51117,55725,48813,53421,108923,262906,354341,330503,278605,79005,97482,6450,114701,25523,69357,39870,2,4461,4845,4845,4845,5421,5613,5613,4653,5421,6381,5229,5805,5613,6765,5037,5421,5805,6189,6189,7533,6189,6381,5421,5037,5805,5805,5613,6189,5997,5997,5421,6957,5805,6765,5229,6957,6189,5997,4269,5037,5229,6573,5421,5997,5997,6189,6189,5613,6765,5613,6189,5805,5421,6573,5229,5805,5613,5421,5997,4653,5421,6573,5037,5805,5229,5421,6189,5805,4845,3501,6765,4653,5229,6573,6381,5229,4845,3693,5037,4461,3693,3693,4653,4269,6957,4845,3885,4461,5613,6573,5997,5613,6573,4653,6765,5613,5997,5997,6957,4653,5037,5229,6189,5805,5421,5229,5037,6381,5421,5037,5229,5613,5997,5421,6189,6573,5421,5229,4653,4269,4269,4269,4653,4077,4461,5229,4077,3885,5229,4461,5997,4653,4461,6573,5805,5805,5229,6189,6957,5037,4653,6381,6381,6765,6189,5805,6765,6189,5805,6189,6189,5805,5805,5421,5421,5997,7533,6765,5805,5997,6381,6189,5421,5037,4845,4461,4461,4461,5997,5229,5229,4845,6957,4653,4269,4653,6957,5613,5805,6189,6189,5805,5613,5613,7341,5037,6189,6189,5805,6189,7341,5421,7341,7533,5037,5037,6381,6189,5997,6189,6573,5805,7341,5613,7725,5805,5037,5805,5805,6189,22317,9069,18861,15405,20205,20781,16749,20205,22125,8493,18477,8877,24045,27693,6381,21549,6189,43245,12333,20589,21357,30189,7917,10605,9453,26733,29229,17709,6573,7725,10029,9645,8685,4845,9837,11757,10221,9261,12141,11757,6765,7149,9645,12333,24429,20205,24237,12141,21549,8877,9645,19437,22125,12525,23853,23661,15405,20973,12525,26541,6957,7341,7725,8301,6765,7725,10029,6381,6765,6957,6957,8109,7725,7341,7149,10989,9069,7341,8493,7341,6765,8685,7917,8493,8493,7341,6957,5229,14253,19437,11757,25965,11181,10989,17901,20013,23661,25389,24429,23277,25773,20205,20205,22509,21165,27309,15789,25005,33261,37677,15597,26925,31149,17325,18285,15597,12333,21933,20973,17133,32877,9069,8685,9069,25773,23469,30381,36909,22893,12717,19053,23661,8877,10989,7533,22317,25965,23469,18477,14061,4845,4461,5997,6189,5229,5805,5805,6189,6189,5805,5229,6573,4845,4653,4461,4461,4653,4845,7725,4845,4845,4269,4269,3885,5229,5037,5805,5997,5613,5997,6189,5421,5805,6381,4269,4653,5805,5037,4845,5421,4269,3885,5421,3693,4845,4269,4845,5421,5229,5421,5613,4845,4845,5229,4653,5421,4653,5805,5613,5229,5997,5229,4845,5613,5229,4845,6381,4653,5613,4845,5421,5613,5997,5613,4461,4269,3885,5229,5229,3501,5421,5997,4269,5229,4269,5421,5613,5421,5805,6189,5421,5613,5997,6189,6765,6765,6381,6573,6957,6573,6573,5997,4845,4653,5229,6381,5613,6573,5229,5421,5613,4269,5229,4653,5613,4845,4845,5229,5037,4653,5805,4845,6381,4845,5805,5997,5613,846,2097,12059514,916211];
/* --- einde gegenereerd --- */

const VOORVOEGSEL = 'letterspel-';
const CACHE = VOORVOEGSEL + VERSIE;
const BASIS = new URL('./', self.location.href).href;          // de map van het spel, met schuine streep
const CODE = /\.(html|css|js|json|webmanifest)$/;
// De publicatiemap (tools/bouw-publiek.py) geeft bij elk bestand een vingerafdruk mee: dan is deze cache precies die
// bouw. In de ontwikkelmap is de lijst zonder vingerafdrukken en werkt alles zoals voorheen (losser, met het vangnet).
const STRIKT = BESTANDEN.length > 0 && MERKEN.length === BESTANDEN.length;
const URLS = BESTANDEN.map(function (pad) { return new URL(pad, BASIS).href; });
const NUMMER = {}; URLS.forEach(function (url, i) { NUMMER[url] = i; });
const START = BASIS + 'index.html';
const STIL = 30000;                                             // zo lang mag een verzoek niets laten horen

function sleutel(url) {
  // zonder ?test=1 en dergelijke; de map zelf is index.html
  const u = new URL(url); u.search = ''; u.hash = '';
  return u.href === BASIS ? BASIS + 'index.html' : u.href;
}

// Wat er eerst moet zijn voordat een nieuwe versie het over mag nemen: alles behalve geluid en plaatjes (samen zo'n
// 19 van de 25 MB). Die komen daarna op de achtergrond (vulAan). Zo is een nieuwe versie in een paar tellen klaar in
// plaats van na het ophalen van alles, en breekt een telefoon die de app snel weer sluit de installatie niet steeds af.
const LATER = /^(audio|art)\//;
const KERN = [], ALLES = [];
BESTANDEN.forEach(function (pad, i) { ALLES.push(i); if (!LATER.test(pad)) KERN.push(i); });

function slaap(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

// Een versie die is afgelost haalt niets meer op en ruimt niets meer op (in Safari loopt een afgeloste service worker
// nog even door: hij vulde dan zijn eigen cache weer aan terwijl de nieuwe versie die leeghaalde). De nieuwe baas zegt
// het over een eigen lijn; waar de browser het zelf bijhoudt (self.serviceWorker.state) telt dat ook.
// 'stop' van het spel (js/bewaar.js, als het vers wil beginnen): dan doet deze service worker helemaal niets meer.
let afgelost = false, gestopt = false, lijn = null;
try {
  lijn = new BroadcastChannel('letterspel-sw');
  lijn.onmessage = function (e) { if (e.data && e.data.baas && e.data.baas !== VERSIE) afgelost = true; };
} catch (e) { lijn = null; }
function isAfgelost() {
  try { if (self.serviceWorker && self.serviceWorker.state === 'redundant') return true; } catch (e) { /* stil */ }
  return afgelost || gestopt;
}
function anderen() {
  return caches.keys().then(function (namen) {
    return namen.filter(function (n) { return n.indexOf(VOORVOEGSEL) === 0 && n !== CACHE; }).sort().reverse();       // nieuwste eerst
  });
}
// Een cache van een andere versie openen als hij er nog is. caches.open maakt een cache die er niet is opnieuw aan: zo
// bleef er een lege cache van de vorige versie achter als die net was opgeruimd.
async function andere(naam) { return (await caches.has(naam)) ? caches.open(naam) : null; }
// De caches van oudere versies: alle andere, behalve de halve cache van een nieuwere bouw (een nieuwere versie die nog
// aan het installeren is, of waarvan de installatie de vorige keer niet afkwam: die gaat de volgende keer verder waar
// ze ophield). Elk bestand in de cache draagt het moment van zijn bouw (x-gebouwd) en van het ophalen (x-gehaald).
// Zo'n halve cache is hooguit 2 weken oud en is nooit de baas geweest. Een versie die het overneemt zet een teken bij
// haar index.html (x-baas, zie markeerBaas): een cache met dat teken is van een versie die de baas was en nu niet
// meer (ook als de publicatie is teruggezet naar een oudere bouw), en mag dus weg.
async function isNieuwer(naam) {
  if (!GEBOUWD) return false;
  try {
    const c = await andere(naam);
    if (!c) return false;
    const start = await c.match(START);
    if (start && start.headers.get('x-baas')) return false;
    let r = start;
    if (!r) { const k = await c.keys(); r = k.length ? await c.match(k[0]) : null; }
    const g = r ? r.headers.get('x-gebouwd') : null, t = r ? Date.parse(r.headers.get('x-gehaald') || '') : NaN;
    return !!g && g > GEBOUWD && Date.now() - t < 14 * 86400000;
  } catch (e) { return false; }
}
async function markeerBaas() {
  if (!STRIKT) return;
  try {
    const c = await caches.open(CACHE), r = await c.match(START);
    if (!r || r.headers.get('x-baas')) return;
    const kop = {}; r.headers.forEach(function (v, k) { kop[k] = v; }); kop['x-baas'] = '1';
    await c.put(START, new Response(await r.arrayBuffer(), { status: 200, headers: kop }));
  } catch (e) { /* stil */ }
}
async function ouderen() {
  const uit = [], namen = await anderen();
  for (let k = 0; k < namen.length; k++) if (!(await isNieuwer(namen[k]))) uit.push(namen[k]);
  return uit;
}

/* ---------- de pagina laten weten hoe ver het is (het balkje op het laadscherm en in het ouderscherm) ---------- */
let laatstGemeld = 0;
function meld(bericht, nu) {
  const t = Date.now();
  if (!nu && t - laatstGemeld < 200) return;
  laatstGemeld = t;
  bericht.soort = 'ls-voortgang'; bericht.versie = VERSIE;
  try {
    self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then(function (lijst) {
      lijst.forEach(function (c) { try { c.postMessage(bericht); } catch (e) { /* stil */ } });
    }).catch(function () { /* stil */ });
  } catch (e) { /* stil */ }
}
function nieuweStand(fase, indexen) {
  let totaal = 0;
  indexen.forEach(function (i) { totaal += MATEN[i] || 1; });
  return { fase: fase, af: 0, van: indexen.length, bytes: 0, totaal: totaal };
}
function meldStand(st, nu) { if (st) meld({ fase: st.fase, af: st.af, van: st.van, bytes: Math.min(st.bytes, st.totaal), totaal: st.totaal }, nu); }

/* ---------- ophalen ---------- */
async function merkVan(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  let s = '';
  for (let i = 0; i < 8; i++) s += (d[i] < 16 ? '0' : '') + d[i].toString(16);
  return s;
}
// Wat in de cache komt: de nagelopen inhoud, met het merk erbij. Een volgende versie neemt het dan over zonder te rekenen.
function bewaarbaar(buf, soort, merk) {
  return new Response(buf, { status: 200, headers: { 'Content-Type': soort || 'application/octet-stream', 'Content-Length': String(buf.byteLength), 'x-merk': merk, 'x-gebouwd': GEBOUWD, 'x-gehaald': new Date().toISOString() } });
}
// Een verzoek dat niet eeuwig mag blijven hangen: na STIL zonder een enkele byte wordt het afgebroken. De klok begint
// bij elk stuk opnieuw, zodat een groot bestand over een trage verbinding gewoon afkomt. → { buf, soort } of null
async function haalInhoud(url, wijze, bij) {
  let ctl = null, klok = null;
  function breek() { try { if (ctl) ctl.abort(); } catch (e) { /* stil */ } }
  function tik(n) { clearTimeout(klok); klok = setTimeout(breek, STIL); if (bij && n) bij(n); }
  try { ctl = new AbortController(); } catch (e) { ctl = null; }
  try {
    tik(0);
    const opties = { cache: wijze }; if (ctl) opties.signal = ctl.signal;
    const r = await fetch(new Request(url, opties));
    tik(0);
    if (!r.ok || r.redirected) {
      // een geweigerd antwoord (storing, te druk) netjes afsluiten: een antwoord dat niemand leest houdt de verbinding bezet
      try { if (r.body) r.body.cancel(); } catch (e) { /* stil */ }
      return null;
    }
    let buf;
    if (r.body && r.body.getReader) {
      const lezer = r.body.getReader(), stukken = []; let n = 0;
      for (;;) { const s = await lezer.read(); if (s.done) break; stukken.push(s.value); n += s.value.byteLength; tik(s.value.byteLength); }
      const alles = new Uint8Array(n); let op = 0;
      stukken.forEach(function (s) { alles.set(s, op); op += s.byteLength; });
      buf = alles.buffer;
    } else buf = await r.arrayBuffer();
    return { buf: buf, soort: r.headers.get('content-type'), etag: r.headers.get('etag') };
  } finally { clearTimeout(klok); }
}

// Een bestand zoeken in de caches van vorige versies, wat er ook in staat (de terugval zonder internet).
function uitOud(url) {
  return anderen().then(function (namen) {
    let i = 0;
    function volgende() {
      if (i >= namen.length) return null;
      return caches.match(url, { cacheName: namen[i++] }).then(function (hit) { return hit || volgende(); });
    }
    return volgende();
  }).catch(function () { return null; });
}
// Staat dit bestand met precies deze inhoud al in de cache van een andere versie? Dan hoeft het niet opnieuw van het
// internet te komen. Een cache van versie 1.4 en eerder heeft geen merk bij zijn bestanden: daar wordt de inhoud zelf
// nageteld. → een antwoord dat zo in de cache kan, of null
async function uitOudPrecies(url, merk) {
  const namen = await anderen();
  for (let k = 0; k < namen.length; k++) {
    const hit = await caches.match(url, { cacheName: namen[k] });
    if (!hit || !hit.ok) continue;
    const eigen = hit.headers.get('x-merk');
    if (eigen && eigen !== merk) continue;
    const buf = await hit.arrayBuffer();
    if (eigen || await merkVan(buf) === merk) return bewaarbaar(buf, hit.headers.get('content-type'), merk);
  }
  return null;
}
// Een bestand uit de caches van vorige versies halen (het staat nu in deze versie): zo groeit de opslag op de telefoon
// niet tot twee keer het spel, wat op een iPhone de grens kan raken.
function wisOud(url) {
  return ouderen().then(function (namen) {
    return Promise.all(namen.map(function (n) { return andere(n).then(function (c) { return c ? c.delete(url) : false; }); }));
  }).catch(function () { /* stil */ });
}
// Geluid en plaatjes die in meer dan één oude cache staan (een eerdere installatie die niet afkwam) maar één keer bewaren.
function ontdubbel() {
  return anderen().then(function (namen) {
    const gezien = {};
    let keten = Promise.resolve();
    namen.forEach(function (n) {
      keten = keten.then(function () { return andere(n); }).then(function (c) {
        return !c ? null : c.keys().then(function (lijst) {
          return Promise.all(lijst.map(function (r) {
            const pad = r.url.indexOf(BASIS) === 0 ? r.url.slice(BASIS.length) : '';
            if (!LATER.test(pad)) return null;
            if (gezien[r.url]) return c.delete(r);
            gezien[r.url] = 1; return null;
          }));
        });
      });
    });
    return keten;
  }).catch(function () { /* stil */ });
}

// Eén bestand van de lijst in de cache van deze versie zetten. → true als het erin staat
//  1. uit de cache van een vorige versie, als de inhoud precies klopt (geen verzoek);
//  2. anders van het internet, nagelopen tegen de vingerafdruk: een half bestand (verbinding verbroken) of een oud
//     bestand (de server liep nog achter op de nieuwe sw.js) komt er niet in. Het adres krijgt de vingerafdruk mee
//     (?m=...): dat adres hoort bij precies deze inhoud, dus wat de browser er zelf nog van heeft (bijvoorbeeld na een
//     installatie die niet afkwam) mag gebruikt worden. De tweede poging gaat langs elke tussenopslag heen.
const bezig = {};
function haalEen(cache, i, st, zonderOud) {
  const url = URLS[i];
  if (bezig[url]) return bezig[url];
  const werk = (async function () {
    const merk = MERKEN[i];
    if (await cache.match(url)) { if (st) st.bytes += MATEN[i] || 0; return true; }      // intussen al binnen (het spel vroeg erom)
    try {
      const oud = zonderOud ? null : await uitOudPrecies(url, merk);
      if (oud) { await cache.put(url, oud); if (st) st.bytes += MATEN[i] || 0; return true; }
    } catch (e) { /* dan van het internet */ }
    for (let poging = 0; poging < 2; poging++) {
      let binnen = 0;
      try {
        const r = await haalInhoud(poging ? url : url + '?m=' + merk, poging ? 'reload' : 'default', function (n) { binnen += n; if (st) { st.bytes += n; meldStand(st); } });
        if (r && await merkVan(r.buf) === merk) { await cache.put(url, bewaarbaar(r.buf, r.soort, merk)); return true; }
        if (!r) { if (st) st.bytes -= binnen; return false; }      // de server weigert (storing): de volgende ronde opnieuw, niet meteen nog een keer
      } catch (e) { /* verbinding weg of afgebroken */ }
      if (st) st.bytes -= binnen;                                 // telt niet mee: het komt opnieuw
    }
    return false;
  })();
  bezig[url] = werk;
  const klaar = function () { delete bezig[url]; };
  werk.then(klaar, klaar);
  return werk;
}
// Zonder vingerafdrukken (de ontwikkelmap): staat het bestand nog in de cache van een vorige versie, dan vraagt hij de
// server alleen of het veranderd is (If-None-Match); is het gelijk gebleven, dan wordt het overgenomen.
async function haalLos(cache, i) {
  const url = URLS[i];
  try {
    const oud = await uitOud(url), merk = oud && oud.ok && oud.headers ? oud.headers.get('etag') : null;
    if (merk) {
      const r = await fetch(new Request(url, { cache: 'no-store', headers: { 'If-None-Match': merk } }));
      if (r.status === 304) { await cache.put(url, oud); return true; }
      if (r.ok && !r.redirected) { await cache.put(url, r); return true; }
      try { if (r.body) r.body.cancel(); } catch (e) { /* stil */ }
      return false;
    }
    const r = await haalInhoud(url, 'reload', null);
    if (!r) return false;
    const kop = { 'Content-Type': r.soort || 'application/octet-stream' }; if (r.etag) kop.ETag = r.etag;
    await cache.put(url, new Response(r.buf, { status: 200, headers: kop }));
    return true;
  } catch (e) { return false; }
}
// Een lijst bestanden in de cache zetten, 6 tegelijk. Elk bestand apart: wat niet lukt blijft over voor de volgende
// ronde. → het aantal dat niet lukte
async function haalBinnen(cache, indexen, verhuis, st) {
  let k = 0, mis = 0;
  const alleen = !(await anderen()).length;                       // geen cache van een andere versie: niets over te nemen of op te ruimen
  async function baan() {
    while (k < indexen.length) {
      // het spel gaat voor: zolang er een antwoord aan het spel loopt wacht het verhuizen uit een vorige cache even
      // (hooguit 3 tellen). Bij de allereerste keer laden niet: dan komt alles van het net en is er niets te winnen.
      for (let w = 0; verhuis === 'beleefd' && drukte > 0 && w < 120; w++) await slaap(25);
      if (gestopt || (verhuis && isAfgelost())) { mis += indexen.length - k; k = indexen.length; break; }      // een installatie loopt altijd door
      const i = indexen[k++];
      let ok = false;
      try { ok = STRIKT ? await haalEen(cache, i, st, alleen) : await haalLos(cache, i); } catch (e) { ok = false; }
      if (ok && verhuis && !alleen) await wisOud(URLS[i]);
      if (!ok) mis++;
      if (st) { st.af++; meldStand(st); }
    }
  }
  const banen = []; for (let b = 0; b < 6; b++) banen.push(baan());
  await Promise.all(banen);
  return mis;
}
// Welke bestanden van de lijst staan nog niet in deze cache? Altijd op naam nagekeken: een andere versie kan de cache
// intussen hebben weggegooid.
async function ontbreekt(indexen) {
  const cache = await caches.open(CACHE), er = {};
  (await cache.keys()).forEach(function (r) { er[r.url] = 1; });
  return indexen.filter(function (i) { return !er[URLS[i]]; });
}

// De caches van vorige versies weggooien, maar pas als deze versie alles heeft: tot dan zijn ze de bron voor wat niet
// veranderd is en de terugval zonder internet. En nooit terwijl er een nieuwere versie aan het installeren is of
// klaarstaat (die ruimt zelf op zodra zij de baas is), en nooit de cache van een nieuwere bouw (zie ouderen).
async function ruimOp() {
  if (isAfgelost() || (await ontbreekt(ALLES)).length) return false;
  const reg = self.registration;
  if (reg && (reg.installing || reg.waiting)) return false;
  const namen = await ouderen();
  await Promise.all(namen.map(function (n) { return caches.delete(n); }));
  return true;
}
// Wat nog niet binnen is (geluid en plaatjes na een nieuwe versie, of een haperende verbinding) alsnog ophalen. Het spel
// vraagt hierom bij het openen (js/bewaar.js) en de nieuwe versie doet het zelf zodra hij het overneemt. Is alles er al,
// dan gaat er geen enkel verzoek de deur uit.
let vultAan = null;
function vulAan() {
  if (vultAan) return vultAan;
  vultAan = (async function () {
    try {
      let st = null;
      for (let ronde = 0; ronde < 2; ronde++) {                    // een tweede ronde voor wat de eerste keer haperde
        const mist = await ontbreekt(ALLES);
        if (!mist.length) break;
        if (!st) st = nieuweStand('rest', mist);
        await haalBinnen(await caches.open(CACHE), mist, (await anderen()).length ? 'beleefd' : true, st);
      }
      const schoon = await ruimOp();
      if (st || schoon) meld({ fase: 'klaar', compleet: !(await ontbreekt(ALLES)).length }, true);
    } catch (e) { /* stil */ }
    vultAan = null;
  })();
  return vultAan;
}

// Installeren: de kern moet er helemaal zijn, nagelopen. Lukt dat niet (verbinding weg, de app gesloten), dan mislukt
// de installatie en blijft de vorige versie de baas; wat al binnen is blijft in de cache staan en de volgende poging
// (bij het openen, of als het spel om de nieuwste versie vraagt) gaat verder waar deze ophield.
async function installeer() {
  await ontdubbel();
  let st = null;
  const rondes = STRIKT ? 4 : 1;
  for (let ronde = 0; ronde < rondes; ronde++) {
    const mist = await ontbreekt(KERN);
    if (!mist.length) break;
    if (!st) { st = nieuweStand('kern', mist); meldStand(st, true); }
    if (ronde) await slaap(1000 * ronde);
    await haalBinnen(await caches.open(CACHE), mist, false, st);
  }
  const over = await ontbreekt(KERN);
  if (STRIKT && over.length) { meld({ fase: 'mislukt', over: over.length }, true); throw new Error('de kern is niet compleet: ' + over.length + ' bestanden ontbreken'); }
  meld({ fase: 'kern-klaar' }, true);
}
self.addEventListener('install', function (e) { e.waitUntil(installeer()); });

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    // Vóór de pagina's overgaan de kern nog één keer nalopen: versie 1.4 gooide de cache van een nieuwere versie weg
    // terwijl die klaarstond. Zonder internet gaat dit meteen door; de vorige cache is dan de terugval.
    try {
      const mist = await ontbreekt(KERN);
      if (mist.length) await haalBinnen(await caches.open(CACHE), mist, false, null);
    } catch (e2) { /* stil */ }
    afgelost = false;
    await markeerBaas();
    await self.clients.claim();
    try { if (lijn) lijn.postMessage({ baas: VERSIE }); } catch (e3) { /* stil */ }
    vulAan();
  })());
});

// het spel zegt wanneer de nieuwe versie het over mag nemen (op een rustig moment), en vraagt hoe het ervoor staat
self.addEventListener('message', function (e) {
  const naar = e.ports && e.ports[0] ? e.ports[0] : e.source;
  if (e.data === 'neem-over') self.skipWaiting();
  else if (e.data === 'stop') gestopt = true;
  else if (e.data === 'vul-aan') e.waitUntil(vulAan());
  else if (e.data === 'versie') { if (naar) naar.postMessage({ versie: VERSIE, bestanden: BESTANDEN.length, gebouwd: GEBOUWD, strikt: STRIKT }); }
  else if (e.data === 'stand') {
    e.waitUntil(Promise.all([ontbreekt(ALLES), ontbreekt(KERN)]).then(function (m) {
      if (naar) naar.postMessage({ versie: VERSIE, bestanden: BESTANDEN.length, gebouwd: GEBOUWD, strikt: STRIKT, mist: m[0].length, kernMist: m[1].length, vult: !!vultAan });
    }).catch(function () { /* stil */ }));
  }
});

function ververs(cache, url) {
  return fetch(url).then(function (r) { if (r.ok && !r.redirected && r.type === 'basic') return cache.put(url, r); }).catch(function () { /* geen internet: prima */ });
}
function geenInternet(cache, req) {
  if (req.mode === 'navigate') return cache.match(BASIS + 'index.html').then(function (i) { return i || new Response('Geen internet', { status: 503 }); });
  return new Response('', { status: 504, statusText: 'geen internet' });
}
let drukte = 0;                                                   // antwoorden aan het spel die nu lopen
async function antwoord(e, req, url) {
  drukte++;
  try { return await antwoordNu(e, req, url); } finally { drukte--; }
}
async function antwoordNu(e, req, url) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(url);
  if (hit) {
    // het vangnet van de ontwikkelmap: code wordt na het tonen op de achtergrond ververst. In de publicatiemap niet:
    // daar is de cache precies één bouw, en komt nieuwe code alleen als hele nieuwe versie binnen.
    if (!STRIKT && CODE.test(url)) e.waitUntil(ververs(cache, url));
    return hit;
  }
  const i = NUMMER[url];
  // Geluid en plaatjes die nog niet in deze cache staan (vlak na een nieuwe versie komen ze pas daarna): meteen uit de
  // cache van een vorige versie als het daar staat, zonder eerst het net te proberen. Op een trage verbinding kwam de
  // stem anders te laat of niet. Het aanvullen loopt het bestand daarna op de achtergrond na en verhuist het (is het
  // in de nieuwe versie veranderd, dan klinkt het nieuwe vanaf de volgende keer). Alleen als geen enkele cache het
  // heeft gaat het naar het net. Voor code blijft deze cache leidend.
  if (i !== undefined && LATER.test(BESTANDEN[i])) {
    const vorig = await uitOud(url);
    if (vorig) {
      // nalopen en verhuizen kan even wachten: eerst het antwoord
      e.waitUntil(slaap(2500).then(function () { return STRIKT ? haalEen(cache, i, null) : haalLos(cache, i); }).then(null, function () { /* stil */ }));
      return vorig;
    }
  }
  if (STRIKT && i !== undefined) {
    // hoort bij deze versie maar is nog niet binnen (geluid of een plaatje vlak na een nieuwe versie): overnemen uit de
    // vorige cache als de inhoud klopt, anders ophalen en nalopen
    try { if (await haalEen(cache, i, null)) { const nu = await cache.match(url); if (nu) return nu; } } catch (e2) { /* verder */ }
    const oud = await uitOud(url);
    if (oud) return oud;                                           // zonder internet: liever dit bestand van de vorige versie dan niets
    try { return await fetch(req); } catch (e3) { return geenInternet(cache, req); }
  }
  try {
    const r = await fetch(req);
    if (r.ok && !r.redirected && r.type === 'basic') cache.put(url, r.clone());
    return r;
  } catch (e4) {
    // geen internet: misschien staat het nog in de cache van de vorige versie
    const oud = await uitOud(url);
    return oud || geenInternet(cache, req);
  }
}
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (gestopt || req.method !== 'GET' || req.url.indexOf(BASIS) !== 0) return;
  const url = sleutel(req.url);
  if (url === BASIS + 'sw.js') return;
  e.respondWith(antwoord(e, req, url));
});
