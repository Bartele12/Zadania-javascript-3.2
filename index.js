var nazwaProduktu;
var opisProduktu;
var cenaProduktu;
var kodProduktu;

var dostepnoscProduktu;
var promocjaProduktu;
var nowoscProduktu  ;
var polecanyProdukt;

var liczbaSztukProduktu;
var ocenaProduktu;
var liczbaOpiniiProduktu;


function produkt(){
    var nazwaProduktu= prompt("Podaj nazwe produktu");
    var opisProduktu;
    var cenaProduktu= prompt("Podaj cene produktu");
    var kodProduktu = prompt("Podaj kod produktu");
    var dostepnoscProduktu= prompt("Podaj dostepnosc produktu");
    var promocjaProduktu = prompt("Podaj promocja");
    var nowoscProduktu;
    var polecanyProduktu = null ;
    var liczbaSztukProduktu =prompt("Podaj liczbe sztuk produktu") ;
    var ocenaProduktu=null;
    var liczbaOpiniiProduktu ;
}
function wyswietl(nazwaProduktu){
    console.log('Nazwa: '+nazwaProduktu);
    console.log('Opis: '+opisProduktu);
    console.log('Cena: '+cenaProduktu);
    console.log('Kod: '+kodProduktu);
    console.log('Dostepnosc: '+dostepnoscProduktu);
    console.log('Promocja'+promocjaProduktu);
    console.log('Nowosc'+nowoscProduktu);
    console.log('Polecany'+polecanyProdukt);
    console.log('Liczba sztuk: '+liczbaSztukProduktu);
    console.log('Ocena: '+ocenaProduktu);
    console.log('Liczba opini: '+liczbaOpiniiProduktu);
    console.log("Brak zarzadzania wyborem kategorii");
    console.log('Brak demostracji scenariuszy');
}
produkt();
if(dostepnoscProduktu = true){
    console.log("Nasz produkt jest dostepny");
}
else if(dostepnoscProduktu = false) {
    console.log("Nasz produkt nie dostepny");
}else
{
    console.log("Wpisales nie to co trzebaa");
}

wyswietl();