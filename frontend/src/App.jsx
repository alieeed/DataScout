import { useEffect, useState } from 'react'
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import './App.css'

function App() {
  const [historyData, setHistoryData]= useState([]);
  const [latest, setLatest] = useState(null)
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const historyRes = await axios.get('http://127.0.0.1:5000/api/history');
      const latestRes = await axios.get('http://127.0.0.1:5000/api/latest');

      
      const formattedHistory = historyRes.data.map(item => ({
        ...item,
        gram_altin: parseFloat(item.gram_altin),
        dolar: parseFloat(item.dolar),
        euro: parseFloat(item.euro)
      }));

      setHistoryData(formattedHistory);
      setLatest(latestRes.data);
      setLoading(false);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
    }
  };
  useEffect(()=>{
    fetchData();
    const interval  = setInterval(fetchData, 10000);
    return ()=> clearInterval(interval);
  },[]);
  if(loading){
    return <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>Yükleniyor...</div>;
  }
  return(
    <div style={{ backgroundColor: '#1e1e2f', color: '#fff', minHeight: '100vh', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#00d2d3' }}>⚡ DataScout Live Market Dashboard</h1>

      {/* Son Fiyat Kartları */}
      <div style={{ display: 'flex', justifyContent: 'space-around', margin: '30px 0', flexWrap: 'wrap', gap: '20px' }}>
        <div style={cardStyle}>
          <h3>Gram Altın</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#feca57' }}>{latest?.gram_altin} TL</p>
        </div>
        <div style={cardStyle}>
          <h3>Dolar (USD)</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9ff3' }}>{latest?.dolar} TL</p>
        </div>
        <div style={cardStyle}>
          <h3>Euro (EUR)</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#54a0ff' }}>{latest?.euro} TL</p>
        </div>
      </div>

      {/* Zaman Serisi Grafiği */}
      <div style={{ backgroundColor: '#2f3640', padding: '20px', borderRadius: '10px', marginTop: '20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '18px' }}>Piyasa Değişim Grafiği (Son Veriler)</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={historyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#485460" />
            <XAxis dataKey="tarih" stroke="#dcdde1" tickFormatter={(time) => time ? time.split(' ')[1] : ''} />
            <YAxis stroke="#dcdde1" domain={['auto', 'auto']} />
            <Tooltip contentStyle={{ backgroundColor: '#1e1e2f', borderColor: '#485460' }} />
            <Legend />
            <Line type="monotone" dataKey="gram_altin" stroke="#feca57" name="Gram Altın (TL)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="dolar" stroke="#ff9ff3" name="Dolar (TL)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="euro" stroke="#54a0ff" name="Euro (TL)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
const cardStyle = {
  backgroundColor: '#2f3640',
  padding: '20px 40px',
  borderRadius: '10px',
  minWidth: '200px',
  textAlign: 'center',
  boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
};

export default App
