
import { useState } from "react";

function App(){
  const { ethereum } = window;

  let [account, setAccount] = useState("");
  let [contractData, setContractData] = useState("");

   const connectMetamask = async () =>{
    if(window.ethereum !== 'undefined'){
      const accounts = await ethereum.request({method: "eth_requestAccounts"});
      account = accounts[0];
      setAccount(account)
    }
  }

  const connectContract = async () =>{
    return;  
  }

  const getData = async () =>{
    return;
  }

  return(
    <div>
      <button onClick={connectMetamask}>connect Metamask</button>
      <p id="areaMetamask">{account}</p>
      
      <button onClick={connectContract}>connect Contract</button>
      <p id="areaMetamask">{account}</p>
      
      <button onClick={getData}>connectMetamask</button>
      <p>{contractData}</p>
    </div>
  )
}

export default App;