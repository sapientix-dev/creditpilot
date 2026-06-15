import { useState } from "react";

import { register } from "../../services/authService";

import { useNavigate } from "react-router-dom";

export default function Register(){

    const[email,setEmail]=useState("");

    const[password,setPassword]=useState("");

    const navigate = useNavigate();

    async function handleSubmit(e){

        e.preventDefault();

        const{error}=await register(email,password);

        if(error){

            alert(error.message);

            return;

        }

        alert("Usuario creado");

        navigate("/");

    }

    return(

        <div
        className="min-h-screen flex items-center justify-center bg-slate-900">

            <form
            onSubmit={handleSubmit}
            className="bg-slate-800 p-8 rounded-xl w-96">

                <h1
                className="text-3xl font-bold mb-6">

                    Registro

                </h1>

                <input

                placeholder="Correo"

                className="w-full p-3 rounded bg-slate-700 mb-4"

                onChange={(e)=>setEmail(e.target.value)}

                />

                <input

                type="password"

                placeholder="Contraseña"

                className="w-full p-3 rounded bg-slate-700 mb-6"

                onChange={(e)=>setPassword(e.target.value)}

                />

                <button

                className="w-full bg-green-600 p-3 rounded">

                    Crear Cuenta

                </button>

            </form>

        </div>

    )

}