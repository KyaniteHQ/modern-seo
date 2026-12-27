"""The names that the agent walk-through never presses. Reads the pattern without a browser."""

import ast
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WALK = ROOT / "skills/seo-live-checks/scripts/lib/agent-walk.py"


def stop_list():
    for part in ast.parse(WALK.read_text()).body:
        if isinstance(part, ast.Assign) and part.targets[0].id == "COMMITS":
            names = {"re": re}
            exec(compile(ast.Module([part], []), str(WALK), "exec"), names)
            return names["COMMITS"]
    raise AssertionError("no stop list found")


STOPS = {
    "English": "Buy now|Add to cart|Add to your basket|Proceed to payment|Place order|Empty cart"
    "|Reset password|Approve|Refund|Unpublish|Unsubscribe|Close account",
    "Turkish": "Satın Al|SATIN AL|Hemen satın alın|Öde|Ödeme yap|Ödemeye geç|Siparişi tamamla"
    "|SİPARİŞİ TAMAMLA|Sepete ekle|Sepeti onayla|Gönder|Gönderin|Sil|İptal et|Onaylıyorum|Kaldır"
    "|Randevu al|Rezervasyonu tamamla|Kayıt ol|Üye ol|Abone ol",
    "German": "Jetzt kaufen|In den Warenkorb|Zur Kasse|Zur Zahlung|Konto löschen",
    "French": "Ajouter au panier|Passer au paiement|Passer la commande|S'inscrire|Résilier",
    "Spanish and Portuguese": "Añadir al carrito|Realizar pedido|Adicionar ao carrinho|Finalizar compra",
    "Italian": "Aggiungi al carrello|Procedi all'ordine|Acquista",
    "Dutch": "Afrekenen|In winkelwagen|Betalen",
}
PRESSES = (
    "Show more|Show filters|Reset filters|Clear filters|Next|Continue|Menu|View cart|Urban areas"
    "|Devamını oku|Sonraki|Filtreleri temizle|Silindir|Model seç|Weiter|Suivant|Siguiente|Avanti"
)


class StopList(unittest.TestCase):
    def test_names_that_commit_to_something(self):
        for language, names in STOPS.items():
            for name in names.split("|"):
                with self.subTest(language=language, name=name):
                    self.assertRegex(name, stop_list())

    def test_harmless_names(self):
        for name in PRESSES.split("|"):
            with self.subTest(name=name):
                self.assertNotRegex(name, stop_list())


if __name__ == "__main__":
    unittest.main()
