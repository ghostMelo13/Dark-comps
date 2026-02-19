"use client"
import { Shader, Swirl, CursorTrail } from 'shaders/react'


export default function Shader1() {
    return (
        <div className='min-h-screen bg-zinc-800 text-zinc-200 flex justify-center items-center'>

            <div className='border border-cyan-600 w-[60rem] h-[40rem]'>
                <Shader>
                     <Swirl colorA="#0099FF" colorB="#C44569" />
                     <CursorTrail />
                </Shader>
            </div>
        </div>
    )
}