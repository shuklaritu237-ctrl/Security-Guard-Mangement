import { useEffect, useState } from "react";

export const SearchRes = () => {

    const [serResNameRef, SetSerResNameRef] = useState('');
    const [serData, setSerData] = useState(0);

    useEffect( () => {
         setSerData((prev) => prev + 1);
        console.log(serData)
    }, [serResNameRef])
    return (
        <>
            <h5> Residents Name</h5>
            <label htmlFor="ResName">Search Residents Name: </label>
            <input type="text"
                name="ResName"
                value={serResNameRef}
                onChange={(e) => SetSerResNameRef(e.target.value)}
                placeholder="Enter Residents Name"
            />
        </>
    )
}