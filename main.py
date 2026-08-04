import requests
from bs4 import BeautifulSoup
import sqlite3
import time 
from datetime import datetime
def veritabani_kur():
    conn = sqlite3.connect("datascout.db")
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS piyasa_gecmisi(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gram_altin REAL,
            dolar REAL,
            euro REAL,
            tarih TEXT
        )
    ''')
    conn.commit()
    conn.close()

def fiyati_temizle(fiyat_str):
    if not fiyat_str:
        return 0.0
    fiyat_clean = fiyat_str.replace(".","").replace(",",".").strip()
    return float(fiyat_clean)


def piyasa_veriyi_cek_ve_kaydet():
    url = "https://www.doviz.com/"
    headers={
        "User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    try:
        response = requests.get(url, headers=headers)
        if response.status_code ==200:
            soup = BeautifulSoup(response.content, "html.parser")
            altin_raw = soup.find("span", {"data-socket-key": "gram-altin"})
            dolar_raw = soup.find("span",{"data-socket-key": "USD"})
            euro_raw = soup.find("span",{"data-socket-key":"EUR"})
            if(altin_raw and dolar_raw and euro_raw):
                gram_altin = fiyati_temizle(altin_raw.text)
                dolar = fiyati_temizle(dolar_raw.text)
                euro  = fiyati_temizle(euro_raw.text)
                zaman = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

                conn = sqlite3.connect("datascout.db")
                cursor = conn.cursor()
                cursor.execute('''
                        INSERT INTO piyasa_gecmisi (gram_altin, dolar, euro, tarih ) VALUES (?,?,?,?)
                ''', (gram_altin,dolar,euro,zaman))
                conn.commit()
                conn.close()

                print(f"[{zaman}] Veri Başarıyla Kaydedildi -> Altın: {gram_altin} TL | Dolar: {dolar} TL | Euro: {euro} TL")                
        else:
            print(f"Hata: Bağlantı kurulamadı. Durum Kodu: {response.status_code}")
    except Exception as e:
        print(f"Bir hata oluştu: {e}")

if __name__ == "__main__":
   veritabani_kur()
   print("DATASCOUT BOTU CALISIYOR  (CIKMAK ICIN CTRL + C)")     

   while True: 
       piyasa_veriyi_cek_ve_kaydet()
       time.sleep(10)         