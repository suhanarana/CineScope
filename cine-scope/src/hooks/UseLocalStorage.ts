   import { useEffect, useState } from "react"

   export function useLocalStorage<T>(key: string, initial: T) {
     const [value, setValue] = useState<T>(() => {
       try {
         const saved = localStorage.getItem(key)
         return saved !== null ? (JSON.parse(saved) as T) : initial
       } catch {
         return initial
       }
     })

     useEffect(() => {
       try {
         localStorage.setItem(key, JSON.stringify(value))
       } catch {
         // storage full or blocked - the app keeps working without persistence
       }
     }, [key, value])

     return [value, setValue] as const
   }
   