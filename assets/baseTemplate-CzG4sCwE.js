import{O as e,ks as t,ws as n}from"./index-DmT7Lw5s.js";var r={manuscript:`Notatki`,research:`Źródła`},i=[{name:`Ważne`,color:`#d1366b`},{name:`Do sprawdzenia`,color:`#d08a10`},{name:`Sprawdzone`,color:`#2e8b57`},{name:`Ciekawostka`,color:`#7b5ec6`}],a=[`Nowe`,`Do przeczytania`,`W opracowaniu`,`Opracowane`],o=(e,t,n)=>({key:e,name:t,type:`list`,options:n}),s=(e,t)=>({key:e,name:t,type:`text`}),c=(e,t,n)=>({key:e,name:t,type:`number`,...n?{unit:n}:{}}),l=(e,t,n,r,i)=>({key:e,name:t,type:`formula`,formula:n,decimals:r,...i?{unit:i}:{}}),u=[{id:`gatunek-drewna`,name:`Gatunek drewna`,plural:`Gatunki drewna`,icon:`plant`,color:`#8a5a2b`,fields:[s(`nazwa_lacinska`,`Nazwa łacińska`),s(`rodzina`,`Rodzina`),o(`grupa`,`Grupa`,[`iglaste`,`liściaste pierścieniowonaczyniowe`,`liściaste półpierścieniowonaczyniowe`,`liściaste rozpierzchłonaczyniowe`]),o(`pochodzenie`,`Pochodzenie`,[`krajowe`,`europejskie`,`egzotyczne`]),c(`gestosc`,`Gęstość przy 12% wilgotności`,`kg/m³`),c(`twardosc_janka`,`Twardość Janka`,`N`),c(`twardosc_brinella`,`Twardość Brinella`,`MPa`),c(`skurcz_promieniowy`,`Skurcz promieniowy całkowity`,`%`),c(`skurcz_styczny`,`Skurcz styczny całkowity`,`%`),l(`anizotropia_skurczu`,`Anizotropia skurczu (styczny / promieniowy)`,`skurcz_styczny / skurcz_promieniowy`,2),c(`zginanie`,`Wytrzymałość na zginanie`,`MPa`),l(`wytrzymalosc_wlasciwa`,`Wytrzymałość właściwa na zginanie`,`zginanie / gestosc * 1000`,0,`kN·m/kg`),c(`modul_sprezystosci`,`Moduł sprężystości przy zginaniu`,`GPa`),o(`trwalosc`,`Trwałość wg PN-EN 350`,[`1 — bardzo trwałe`,`2 — trwałe`,`3 — średnio trwałe`,`4 — mało trwałe`,`5 — nietrwałe`]),s(`obrobka`,`Obróbka`),s(`zastosowania`,`Zastosowania`),{key:`zlacza`,name:`Złącza z tym gatunkiem`,type:`rollup`,via:`zlacze-stolarskie/gatunki`,agg:`list`}],template:`## Opis

## Rozpoznawanie

**Barwa, słoje, zapach:**

**Budowa (przekrój poprzeczny):**

## Właściwości

## Obróbka i wykończenie

## Zastosowania

## Źródła

`},{id:`wada-drewna`,name:`Wada drewna`,plural:`Wady drewna`,icon:`history`,color:`#c92a2a`,fields:[o(`rodzaj`,`Rodzaj`,[`sęki`,`pęknięcia`,`wady kształtu pnia`,`wady budowy drewna`,`zabarwienia i zgnilizny`,`chodniki owadzie`,`wady obróbki`,`deformacje`,`inne`]),s(`wplyw`,`Wpływ na wytrzymałość i obróbkę`),s(`norma`,`Norma / klasyfikacja`)],template:`## Opis

## Przyczyny

## Jak rozpoznać

## Jak ograniczyć

## Źródła

`},{id:`zlacze-stolarskie`,name:`Złącze stolarskie`,plural:`Złącza stolarskie`,icon:`item`,color:`#1f9aa5`,fields:[o(`rodzaj`,`Rodzaj`,[`wzdłużne`,`narożnikowe`,`krzyżowe`,`skrzynkowe`,`szerokościowe`,`ramowe`,`inne`]),o(`trudnosc`,`Trudność`,[`łatwe`,`średnie`,`trudne`]),{key:`gatunki`,name:`Gatunki drewna`,type:`relation`,target:`gatunek-drewna`},s(`narzedzia`,`Narzędzia`),s(`zastosowanie`,`Zastosowanie`)],template:`## Opis

## Wykonanie krok po kroku

## Wymiary i proporcje

## Uwagi

## Źródła

`},{id:`wykonczenie`,name:`Wykończenie`,plural:`Wykończenia`,icon:`magic`,color:`#c9a30f`,fields:[o(`rodzaj`,`Rodzaj`,[`olej`,`wosk`,`olejowosk`,`lakier`,`lakierobejca`,`bejca`,`lazura`,`szelak`,`inne`]),s(`schniecie`,`Czas schnięcia`),c(`warstwy`,`Liczba warstw`),s(`odpornosc`,`Odporność (woda, ścieranie, UV)`)],template:`## Opis

## Przygotowanie powierzchni

## Nakładanie

## Pielęgnacja i odnawianie

## Źródła

`}],d=[`Gatunki drewna`,`Właściwości drewna`,`Wady drewna`,`Złącza stolarskie`,`Wykończenia`,`Narzędzia i maszyny`,`Normy`],f=`Baza wiedzy o drewnie. Notatki, karty i źródła zbierają się tutaj, a teksty (blog, książka, kurs) z niej korzystają.

## Jak tu pracować

- **Do przejrzenia** — tu trafia wszystko, co dodajesz w pośpiechu: szybka notatka (Ctrl+Alt+Spacja), przechwycona strona, przeciągnięte pliki. Raz na jakiś czas: Projekt → Przejrzyj skrzynkę.
- **Notatki** — własna wiedza w podfolderach. Karty (gatunek, wada, złącze, wykończenie) mają pola w inspektorze: Projekt → Nowa karta.
- **Źródła** — PDF-y, e-booki, zapisane strony, cytaty. Zakreślenia i „Cytuj” działają jak w Research.
- Tagi z ukośnikiem tworzą drzewo, np. \`#drewno/gatunki/liściaste\` (tag nadrzędny obejmuje podrzędne).
`;function p(o,s){let c=new n(s),l=c.project;l.kind=`base`,l.profile=`prose`,l.targets={manuscript:0,session:0,deadline:null},l.labels=i.map(e=>({...e})),l.statuses=[...a],l.compile={...l.compile,titlePage:!1,separator:``,pageBreaks:!1,indent:!1,docTitles:!0};for(let[e,t]of Object.entries(r))l.items[e]={...l.items[e],title:t,file:t};let p=Object.values(l.items).filter(e=>e.parent===null).map(e=>e.order).sort()[0],m=c.add(null,`folder`,e);if(l.items[m]={...l.items[m],order:t(null,p)},l.inbox=m,o===`wood`){l.cardTypes=u.map(e=>({...e,fields:e.fields.map(e=>({...e}))})),c.add(`manuscript`,`doc`,`O tej bazie`,{body:f});for(let e of d)c.add(`manuscript`,`folder`,e)}return c}export{p as buildBase};