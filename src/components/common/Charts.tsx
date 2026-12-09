
import TradingViewChart from "./TradingViewChart"; 

function App() {
  return (
    <div className="App">
      <h1>TradingView Chart</h1>
      <TradingViewChart 
        symbol="NASDAQ:AAPL"
        width="100%"
        height="500"
      />
    </div>
  );
}

export default App;
