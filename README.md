# ⚡ DataScout Live Market Dashboard

DataScout, piyasa verilerini (Altın, Dolar, Euro) belirli aralıklarla web'den kazıyan, lokal bir veritabanına işleyen ve bu verileri anlık olarak görselleştiren uçtan uca (end-to-end) bir veri izleme panelidir.

<img src="./readme-assets/dashboard-shot.png" width="800" alt="DataScout Dashboard Screenshot">

---

## 🚀 Proje Mimarisi

Proje, modern yazılım mimarisi prensiplerine uygun olarak üç ana katmandan oluşur:

1. **Back-End Scraper (Python):** `requests` ve `BeautifulSoup4` kütüphaneleriyle doviz.com üzerinden verileri toplar ve SQLite veritabanına kaydeder.
2. **API Katmanı (Python Flask):** Toplanan zaman serisi verilerini JSON formatında ön yüze sunan REST API servisidir.
3. **Front-End Dashboard (React):** Vite ile oluşturulmuş modern UI. Recharts kütüphanesi kullanarak API'den gelen verileri canlı olarak grafikleştirir ve günceller.

### Kullanılan Teknolojiler

* **Veri:** Python 3.12+, Requests, BeautifulSoup4
* **Veritabanı:** SQLite3
* **API Servis:** Flask, Flask-CORS
* **Ön Yüz:** React 18+, Vite, Recharts, Axios

---

## 🛠️ Kurulum ve Çalıştırma

Projenin yerelinizde çalıştırılması için gerekli adımlar:

### Gereksinimler
* Python (3.8 veya üzeri)
* Node.js (16.x veya üzeri)

### 1. Backend Kurulumu ve Çalıştırma

```bash
# Proje klasörüne girin
cd Datascout

# Gerekli Python paketlerini yükleyin
pip install requests beautifulsoup4 flask flask-cors

# Terminal 1: Veri Toplama Botunu Başlat (Veritabanını oluşturur ve besler)
python main.py

# Terminal 2: API Sunucusunu Başlat
python server.py