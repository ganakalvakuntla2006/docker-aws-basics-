import React from 'react'
import "./app.css"
import {Editor} from "@monaco-editor/react"

function app() {
  return (
    <main className="h-screen w-full bg-gray-950 flex gap-4 p-4">
        <aside className='h-full w-1/4 bg-amber-50 rounded-lg'></aside>
        <section className='w-3/4 h-full bg-neutral-800 rounded-lg overflow-hidden'>
            <Editor
             height="100%"
             defaultLanguage='javascript'
             defaultValue='hi , sulli cheeku'
             theme='vs-dark'

            >

            </Editor>

        </section>

    </main>
  )
}

export default app
