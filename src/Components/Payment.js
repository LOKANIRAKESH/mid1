import {useState} from 'react';
function Payment()
{
    const last = Date("10-09-2025");
    const [pay,setPay] = useState("0");
    function handlePay(event)
    {
        setPay(event.target.value);
    }
    const [pay1,setPay1] = useState("0");
    function handlePay1(event)
    {
        setPay1(event.target.value);
    }
    const [t,sett] = useState("");
    function handlegd(event)
    {
        const days =Number( Date(pay1) - Date(last));
        if (days <= 30)
        {
            sett((0.06*pay));
        }
        if(days>=30 && days<=60)
        {
            sett((0.12*pay));
        }
        else{
            sett((0.21*pay));
        }
    }
    return (
        <div>
            <h1>Discount on payment 3 question </h1>
            <input type="number" value={pay} onChange={handlePay}></input>
            <input type="date"  value={pay1} onChange={handlePay1}></input>
            <button onClick={handlegd}>GetDiscount</button>
            <h1>Totsal paymant is {t}</h1>
        </div>
    );
}
export default Payment;