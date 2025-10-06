import {useState} from 'react';
function Dis()
{
    const [bill,sb] = useState("0");
    function hbill(event)
    {
        sb(event.target.value);
    }
    const [d,setD] = useState(0);
    function handleDis(event)
    {
        const bb = Number(bill);
        if (bb>1 && bb<4000)
        {
            setD(bb + ((0.05) * bb));
        }
        else if(bb > 4000 && bb < 6000)
        {
            setD(bb + ((0.12) * bb));
        }
        else if(bb > 6000 && bb < 40000)
            {
                setD(bb + ((0.17) * bb));
            }
            else 
                {
                    setD(bb + ((0.21) * bb));
                }
    }
    return (
        <div>
            <label>Total Bill <input type ="number" onChange={hbill} value={bill}></input></label>
            <button type="button" onClick = {handleDis}>Get Discount</button>
            <h1>Discount is {d}</h1>
        </div>
    );
}
export default Dis;