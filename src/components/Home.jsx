import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [inputValue, setInputValue] = useState('');
    const navigate = useNavigate();
    const submitHandler = ()=>{
        navigate(`/room/${inputValue}`);
    }
  return (
    <div>
        <div>
            <input value={inputValue} onChange={(e)=>setInputValue(e.target.value)} type='text' placeholder='Enter Your Name..'/>
            <button onClick={submitHandler}>Join</button>
        </div>
    </div>
  )
}

export default Home