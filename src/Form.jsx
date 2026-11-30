import { useState } from "react"

function Form() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [age, setAge] = useState(0)
    const [location, setLocation] = useState("")
    const [error, setError] = useState("")
    const [details, setDetails] = useState(null)

    const handle = async (e) => {
        e.preventDefault();

        if (
            name.trim() === "" ||
            email.trim() === "" ||
            age === 0 ||
            location.trim() === ""
        ) {
            setError("Please fill the form completely");
            setDetails(null);
            return;
        }

        const formData = {
            name,
            email,
            age: Number(age),
            location,
        };

        try {
            const res = await fetch("http://localhost:8080/form/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                throw new Error("Failed to save data");
            }

            const saved = await res.json();
            setDetails(saved);
            setAge(0);
            setEmail("");
            setName("");
            setLocation("");
            setError("");
        } catch (err) {
            setError("Error saving form: " + err.message);
        }
    };



    return (
        <div>
            <h2>Job From </h2>
            <form onSubmit={handle}>
                <label>Name : </label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name"></input>
                <br></br>

                <label>
                    Email : </label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"></input>
                <br></br>

                <label>Age : </label>
                <input placeholder="Age" onChange={(e) => setAge(e.target.value)} value={age}></input>
                <br></br>

                <label>Place : </label>
                <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)}></input>
                <br></br>

                <button type="submit">SUBMIT</button>

            </form>
            {error && (<p>{error}</p>)}
            {details && (<ul>
                <li>Name  : {details.name}</li>
                <li>Age   : {details.age}</li>
                <li>Email : {details.email}</li>
                <li>Place : {details.location}</li>
            </ul>
            )}
        </div>
    )
}
export default Form;