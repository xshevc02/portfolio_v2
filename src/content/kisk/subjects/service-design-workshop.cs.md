---
lang: cs
semester: 1
order: 5
code: ISKM48
title: Service design workshop
checklist:
  - { label: Reflexe, done: true }
  - { label: "Výstup: prototyp aplikace", done: true }
  - { label: "Co dál: co si z workshopu beru do práce nebo dalších projektů", done: true }
  - { label: "Pohled zvenku: jak by k úkolům přistoupil někdo jiný, co bych na kurzu změnila", done: true }
links:
  - label: Domovník, finální verze prototypu
    url: https://claude.ai/artifact/QMVMUiHCyG37gSEWPRX4H9
  - label: Domovník, wireframová verze prototypu (černobílá)
    url: https://claude.ai/artifact/1GzonhhRSgmS9FdkojUFM1
---

**Propojení teorie a praxe.** Líbilo se mi, že nám vyučující nejdřív představili jednotlivé frameworky a vysvětlili, v jakém kontextu se používají. Hned potom jsme si je mohli vyzkoušet na úkolech, většinou na tématech, se kterými jsme už sami počítali.

**Otevřenost vůči nápadům druhých.** Jak jsem zmínila i na obhajobě, myslela jsem si, že jsem otevřená názorům a nápadům ostatních. Zjistila jsem ale, že to platí jen do chvíle, kdy se mi nápad líbí. Když se mi přestane líbit nebo nechápu jeho smysl, přestanu ho skutečně vnímat.

Myslím, že se mi to podařilo překonat. Pomohlo hlavně to, že jsme mohli hodně iterovat a testovat, s vlastními účastníky i přímo na hodinách. Díky tomu šlo ověřit, které nápady mají smysl pro nás, ale ne pro uživatele, a naopak které mi připadaly zbytečné, ale uživatelům nevadily.

**Konkrétní příklad: úvodní obrazovka.** Byla jsem přesvědčená, že úvodní obrazovka má rovnou ukázat seznam hledajících, který člověk po otevření aplikace hned scrolluje. Tak je dnes postavená většina aplikací: hned po spuštění vidíte obsah, který aplikace nabízí. Někdo z týmu ale navrhl pojmout úvodní obrazovku jako rozcestník. Nezahltí vás hned konkrétním obsahem, ale nabídne, kam chcete jít, třeba do kalendáře nebo na inzeráty.

U mobilních aplikací jsem takovou první obrazovku viděla málokdy, takže mě ten nápad dost znepokojoval. Připadal mi jako zbytečné úzké hrdlo, které uživateli přidává kliky navíc. Ostatní v týmu proti němu ale nic neměli. Začala jsem tedy hledat a zjistila, že tento typ úvodní obrazovky se používá v aplikacích s mnoha funkcemi, kam různí uživatelé chodí za různými věcmi, typicky v aplikacích poštovních služeb, jako je Zásilkovna nebo Česká pošta, nebo v bankovních aplikacích.

V týmu zazněl i další argument: rozcestník pomáhá vyhnout se bezmyšlenkovitému scrollování. Když vás aplikace hned po otevření zahltí obsahem, snadno spadnete do nekonečného scrollu. Rozcestník naopak dává prostor zastavit se a rozmyslet si, co od aplikace vlastně chcete. Sociální sítě podle mě využívají přesný opak: chcete jen odpovědět na zprávu, ale po otevření na vás vyskočí feed a jste ve smyčce obsahu. Možná by se to dalo řadit i k dark patterns, tedy manipulativním designovým vzorcům, tím si ale nejsem jistá. Při testování uživatelé s rozcestníkem žádný zmatek neměli.

Jinak to bylo s návrhem umístit do aplikace logo. Na webu má logo smysl jako odkaz zpět na hlavní stránku. V mobilní aplikaci ale podle mě žádnou funkci nemá a místa na obrazovce je málo, takže chci mít většinu prvků klikatelných a užitečných. Požádala jsem kolegu, aby našel příklady, a sám zjistil, že aplikace to dělají jen zřídka, hlavně ty od Mety jako Instagram nebo Facebook. U nápadu ale zůstal a logo jsme nakonec nechali. Rozhodla jsem se, že tahle věc nestojí za spor. Ne o každém detailu se vyplatí přít a je potřeba poznat, kdy si na něčem trvat a kdy to nechat být.

**Týmová spolupráce.** Celkově bylo fajn domlouvat se, kdo má kdy čas na hovor, společně věci probírat a dělit si práci.

**Co pro mě bylo nové.** Nové pro mě byly hlavně samotné frameworky, například matice Impact–Effort pro stanovení priorit: co se vyplatí opravit a co ne, co přináší největší hodnotu, ale oprava je náročná, a podobně.

**Začátek: jak jsem málem vzdala hledání týmu.** Na začátku semestru jsem hledala tým do předmětu, ve kterém jsem skoro nikoho neznala. První přednášku jsem zmeškala, protože jsem předmět ještě neměla zapsaný, a měla jsem pocit, že ostatní už se stihli domluvit. Začala jsem tedy psát lidem ze seznamu zapsaných v Teams, které jsem vůbec neznala. Dva už tým měli a jeden si nebyl jistý, jestli si předmět vůbec nechá.

Po prvním pokusu jsem začala ztrácet chuť. Do předmětu jsem šla s nadšením, ale hned mě napadlo, že když dva lidé tým mají a třetí váhá, mají ho už všichni a já zůstanu sama. Zvažovala jsem, jestli si předmět neodhlásit. Nakonec jsem si dala čas do konce dne a rozhodla se, že napíšu ještě několika lidem, a když to nevyjde, předmět odhlásím. Při druhém pokusu ale nikdo z oslovených tým neměl a domluvili jsme se, že budeme pracovat spolu.

Odnáším si z toho, že první komplikace ještě neznamená, že se něco nepovede. Z několika odpovědí jsem si snadno udělala závěr o všech. Než se rozhodnu něco vzdát, stojí za to zkusit to ještě jednou, protože člověk nikdy neví, jak to dopadne.

**Tým a hledání problému.** V týmu se mi pracovalo moc dobře. Na designu mobilní aplikace jsem předtím zhruba dva roky nepracovala, takže to pro mě byl návrat k něčemu, co jsem trochu odložila. Náročné bylo najít problém, který budeme řešit. Problémů je kolem spousta, ale ne na všechny máme zdroje. Napadlo nás třeba řešit uživatelské rozhraní výdejních boxů. Nebylo ale jasné, jak bychom ho prototypovali a testovali, a vytrhávat ho z kontextu jsme nechtěli.

**Co dál.** Na aplikaci chci dál pracovat v rámci předmětu Art Direction digitálních médií, kde pro ni dokončuji brief a vizuální směr. Obhajoba mě čeká na konci ledna.

**Pohled zvenku.** Jiný tým by se možná na aplikaci díval z pozice člověka, který bydlení hledá. My jsme řešili hlavně scénář toho, kdo inzerát zveřejňuje. Nejvíc času nám zabralo vyplňování inzerátu a profilů: jaké údaje do nich zařadit, jak je formulovat a jak je rozdělit mezi obrazovky. Na hlavní obrazovky, ve kterých se uživatel pohybuje po zveřejnění inzerátu, nám pak zbylo méně času i energie, a to i při testování. Nejvíc je to vidět na úvodní obrazovce. Promysleli jsme aspoň chat a kalendář pro rezervaci prohlídek.

Většina práce by přitom platila i pro druhý scénář. Stránka inzerátu z pohledu toho, kdo si ho prohlíží, chat i rezervace už existují, jen rezervaci by bylo potřeba dotáhnout z pohledu toho, kdo se na prohlídku přihlašuje. Otevřená zůstává otázka, co tomu, kdo bydlení hledá, ukazovat. Původně jsme vycházeli z nápadu na Tinder pro spolubydlení: aplikace stojí hlavně na lidech a parametry bydlení řeší filtry v pozadí. Samotné inzeráty bytů by proto nestačily a bylo by potřeba nějak propojit informace o člověku s informacemi o pokoji.
