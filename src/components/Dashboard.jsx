import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, RefreshCw } from 'lucide-react';
import CoinCard from './CoinCard';

const Dashboard = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [error, setError] = useState(null);

    const fetchCoins = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await axios.get(
                'https://api.coingecko.com/api/v3/coins/markets',
                {
                    params: {
                        vs_currency: 'usd',
                        order: 'market_cap_desc',
                        per_page: 50,
                        page: 1,
                        sparkline: false,
                    },
                }
            );
            setCoins(response.data);
        } catch (err) {
            setError('Se rompió todo. Probá de nuevo más tarde.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoins();
        const interval = setInterval(fetchCoins, 60000); // actualizar cada minuto
        return () => clearInterval(interval);
    }, []);

    const filteredCoins = coins.filter(coin =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">
            <header className="header">
                <h1 className="title">Crypto Tracker</h1>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-50 transform-center-y text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Buscá tu coin..."
                            className="search-bar pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={fetchCoins}
                        className="p-2 rounded-full hover:bg-gray-800 transition-colors"
                        title="Refrescar data"
                    >
                        <RefreshCw size={24} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </header>

            {error && (
                <div className="text-center text-red-500 mb-4">
                    {error}
                </div>
            )}

            {loading && coins.length === 0 ? (
                <div className="loading">Cargando la data...</div>
            ) : (
                <div className="card-grid">
                    {filteredCoins.map(coin => (
                        <CoinCard key={coin.id} coin={coin} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
