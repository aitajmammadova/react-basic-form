import { use } from "react"
import { useState } from "react"

function ContactForm(params) {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        message:""
    })
    const handleChange=(e)=>{
        const {name, value}=e.target
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }))
        console.log(e.target)
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(formData)
    }

    return (

        <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', width:'300px', gap:'10px', margin:'20px auto', border:'6px solid green', padding:'10px'}}>
            <input type="text" name="name" placeholder="name" value={formData.name} onChange={handleChange}></input>
            <input type="email" name='email' placeholder="email" value={formData.email} onChange={handleChange}></input>
            <input type="textarea" name="message" placeholder="message" value={formData.message} onChange={handleChange}></input>
            <button type="submit">Submit</button>

        </form>

    )
}
export default ContactForm