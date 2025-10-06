import {useState} from 'react';
function Fee()
{
    const [name,setName] = useState("");
    const [fee,setFee] = useState("");
    function handleName(event)
    {
        setName(event.target.value);
    }
    function handleFee(event)
    {
        setFee(event.target.value);
    }
    const [date,setDate] = useState("");
    function handleDate(event)
    {
        setDate(event.target.value);
    }
    const [cls,setCls] = useState("");
    function handleClass(event)
    {
        setCls(event.target.value);
    }
    const [tf,setTf] = useState("0");
    function handleGetFee(event)
    {
        event.preventDefault();
        const acfee = 0.1 * Number(fee);
        const fee1 = Number(fee);
        if(cls === "0")
        {
            setTf(acfee+fee1+8000);
        }
        else if(cls==='1')
        {
                setTf(acfee+fee1+13000);             
        }
        else{
                setTf(acfee+fee1+20000);
        }
        
    }
    return (
        <div>
            <h1>School Fee Calcilator</h1>
            <form onSubmit={handleGetFee}> 
                <table>
                    <tr>
                        <td>
                            Name
                        </td>
                        <td>
                            <input type="text" value={name} onChange={handleName}></input>
                        </td>
                    </tr>
                    <tr>
                        <td>Fee</td>
                        <td><input type="number" onChange={handleFee}></input></td>
                    </tr>
                    <tr>
                        <td>Date of Payment</td>
                        <td><input type="date" onChange={handleDate}></input></td>
                    </tr>
                    <tr>
                        <td>Standard</td>
                        <td>

                            <label><input type="radio" name="class" value="0" onChange={handleClass}></input>1-3</label>
                            <label><input type="radio" name="class" value="1" onChange={handleClass}></input>4-6</label>
                            <label><input type="radio" name="class" value="2" onChange={handleClass}></input>7-10</label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button type="submit">GetFee</button>
                        </td>
                    </tr>
                </table>
            </form>
            <h1>Total fee is {tf}</h1>
        </div>
    );
}
export default Fee;