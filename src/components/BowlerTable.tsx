import { useEffect, useState } from 'react' // bring in these two react hooks. 

//create interface, essentially outlining shape of Bowler object
interface Bowler {
    bowlerFirstName: string
    bowlerMiddleInit: string
    bowlerLastName: string
    teamName: string
    bowlerAddress: string
    bowlerCity: string
    bowlerState: string
    bowlerZip: string
    bowlerPhoneNumber: string
}

function BowlerTable() {
    const [bowlers, setBowlers] = useState<Bowler[]> ([])
//useEffect so it doesn't constantly ping the api, but loads on render. 
    useEffect(() => {
        fetch('http://localhost:5241/api/bowlers')
            .then((res) => res.json())
            .then((data) => setBowlers(data))
    }, [])


    //return the table populated with the information we get from the json. 
    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Team</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Zip</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {bowlers.map((b, index) => (
                        <tr key={index}> 
                            <td>{b.bowlerFirstName} {b.bowlerMiddleInit} {b.bowlerLastName}</td>
                            <td>{b.teamName}</td>
                            <td>{b.bowlerAddress}</td>
                            <td>{b.bowlerCity}</td>
                            <td>{b.bowlerState}</td>
                            <td>{b.bowlerZip}</td>
                            <td>{b.bowlerPhoneNumber}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default BowlerTable